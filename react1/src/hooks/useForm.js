import { useState } from "react";

export default function useForm(initial) {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState({});

  const handle = e =>
    setValues({ ...values, [e.target.name]: e.target.value });

  const validate = () => {
    let e = {};
    if (!values.email) e.email = "Email required";
    if (!values.password || values.password.length < 6)
      e.password = "Min 6 characters";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  return { values, errors, handle, validate };
}


