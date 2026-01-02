import useForm from "../hooks/useForm";
import "../styles/login.css";

export default function Login() {
  const { values, errors, handle, validate } =
    useForm({ email: "", password: "" });

  const submit = (e) => {
    e.preventDefault();
    if (validate()) {
      alert("Login successful 🎉");
    }
  };

  return (
    <form className="login-box" onSubmit={submit}>
      <h2>Login</h2>

      <div className="login-field">
        <label>Email</label>
        <input
          name="email"
          placeholder="Enter email"
          value={values.email}
          onChange={handle}
        />
        {errors.email && (
          <span className="login-error">{errors.email}</span>
        )}
      </div>

      <div className="login-field">
        <label>Password</label>
        <input
          type="password"
          name="password"
          placeholder="Enter password"
          value={values.password}
          onChange={handle}
        />
        {errors.password && (
          <span className="login-error">{errors.password}</span>
        )}
      </div>

      <button className="login-btn">Login</button>

      <p className="login-note">
        Don’t have an account? <a href="/signup">Create one</a>
      </p>
    </form>
  );
}



