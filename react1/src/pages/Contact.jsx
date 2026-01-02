import { useReducer } from "react";
import { formReducer } from "../reducers/formReducer";
import "../styles/contact.css";

const initialState = { name: "", email: "", message: "" };

export default function Contact() {
  const [form, dispatch] = useReducer(formReducer, initialState);
  const errors = {};

  // validation
  if (!form.name) errors.name = "Name required";
  if (!/\S+@\S+\.\S+/.test(form.email))
    errors.email = "Valid email required";

  const handleSubmit = (e) => {
    e.preventDefault();
    if (Object.keys(errors).length === 0) {
      alert("Form submitted 🎉");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="contact-box">
      <h2 className="contact-title">Contact Us</h2>

      <div className="contact-grid">

        <div className="contact-field">
          <input
            placeholder="Name"
            value={form.name}
            onChange={(e) =>
              dispatch({
                type: "SET_FIELD",
                field: "name",
                value: e.target.value,
              })
            }
          />
          {errors.name && (
            <small className="contact-error">{errors.name}</small>
          )}
        </div>

        <div className="contact-field">
          <input
            placeholder="Email"
            value={form.email}
            onChange={(e) =>
              dispatch({
                type: "SET_FIELD",
                field: "email",
                value: e.target.value,
              })
            }
          />
          {errors.email && (
            <small className="contact-error">{errors.email}</small>
          )}
        </div>

        <div className="contact-field">
          <textarea
            placeholder="Message"
            value={form.message}
            onChange={(e) =>
              dispatch({
                type: "SET_FIELD",
                field: "message",
                value: e.target.value,
              })
            }
          />
        </div>

        <button className="contact-btn">Submit</button>
      </div>
    </form>
  );
}

