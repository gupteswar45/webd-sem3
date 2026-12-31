import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "candidate" });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (form.name.trim().length < 2) e.name = "Name must be at least 2 characters.";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = "Enter a valid email address.";
    if (form.password.length < 6) e.password = "Password must be at least 6 characters.";
    return e;
  };

  const handleChange = (ev) => setForm({ ...form, [ev.target.name]: ev.target.value });

  const handleSubmit = (ev) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) return;
    const error = register(form);
    if (error) return setErrors({ form: error });
    navigate("/login");
  };

  return (
    <form className="form card" onSubmit={handleSubmit} noValidate>
      <h2>Register</h2>
      {errors.form && <p className="error">{errors.form}</p>}
      <label>Full name
        <input name="name" value={form.name} onChange={handleChange} />
      </label>
      {errors.name && <p className="error">{errors.name}</p>}
      <label>Email
        <input name="email" type="email" value={form.email} onChange={handleChange} />
      </label>
      {errors.email && <p className="error">{errors.email}</p>}
      <label>Password
        <input name="password" type="password" value={form.password} onChange={handleChange} />
      </label>
      {errors.password && <p className="error">{errors.password}</p>}
      <label>I am a
        <select name="role" value={form.role} onChange={handleChange}>
          <option value="candidate">Candidate</option>
          <option value="recruiter">Recruiter</option>
        </select>
      </label>
      <button className="btn" type="submit">Create account</button>
      <p className="muted">Already registered? <Link to="/login">Login</Link></p>
    </form>
  );
}
