import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Activity, Eye, EyeOff } from "lucide-react";
import { useAuth } from "../context/AuthContext";
export function Login() {
  const { login } = useAuth(),
    nav = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" }),
    [error, setError] = useState(""),
    [busy, setBusy] = useState(false),
    [show, setShow] = useState(false);
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      await login(form);
      nav("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Could not log in. Try again.");
    } finally {
      setBusy(false);
    }
  };
  return (
    <AuthFrame
      title="Welcome back"
      sub="Log in to manage your healthcare appointments"
    >
      <form onSubmit={submit} className="form-stack">
        <Field label="Email address">
          <input
            name="email"
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={change}
            placeholder="you@example.com"
            required
          />
        </Field>
        <Field label="Password">
          <div className="password-wrap">
            <input
              name="password"
              type={show ? "text" : "password"}
              autoComplete="current-password"
              value={form.password}
              onChange={change}
              placeholder="Enter your password"
              required
            />
            <button type="button" onClick={() => setShow(!show)}>
              {show ? <EyeOff size={17} /> : <Eye size={17} />}
            </button>
          </div>
        </Field>
        {error && <p className="error-text">{error}</p>}
        <button className="button button-full" disabled={busy}>
          {busy ? "Logging in…" : "Log in"}
        </button>
      </form>
      <p className="auth-switch">
        New to CarePoint? <Link to="/register">Create an account</Link>
      </p>
    </AuthFrame>
  );
}
export function Register() {
  const { register } = useAuth(),
    nav = useNavigate();
  const [form, setForm] = useState({
      name: "",
      email: "",
      password: "",
      role: "patient",
      specialty: "",
      consultationFee: "500",
    }),
    [error, setError] = useState(""),
    [busy, setBusy] = useState(false);
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      await register(form);
      nav("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Could not create account.");
    } finally {
      setBusy(false);
    }
  };
  return (
    <AuthFrame
      title="Create your account"
      sub="A healthier routine starts with one small step"
    >
      <form onSubmit={submit} className="form-stack">
        <Field label="I am joining as">
          <select name="role" value={form.role} onChange={change}>
            <option value="patient">Patient</option>
            <option value="doctor">Doctor / Healthcare professional</option>
          </select>
        </Field>
        <Field label="Full name">
          <input
            name="name"
            value={form.name}
            onChange={change}
            placeholder="Your full name"
            required
            maxLength="80"
          />
        </Field>
        <Field label="Email address">
          <input
            name="email"
            type="email"
            value={form.email}
            onChange={change}
            placeholder="you@example.com"
            required
          />
        </Field>
        {form.role === "doctor" && (
          <>
            <Field label="Specialty">
              <input
                name="specialty"
                value={form.specialty}
                onChange={change}
                placeholder="e.g. Dermatologist"
                required
              />
            </Field>
            <Field label="Consultation fee (₹)">
              <input
                name="consultationFee"
                type="number"
                min="0"
                value={form.consultationFee}
                onChange={change}
              />
            </Field>
          </>
        )}
        <Field label="Password">
          <input
            name="password"
            type="password"
            minLength="8"
            value={form.password}
            onChange={change}
            placeholder="At least 8 characters"
            required
          />
        </Field>
        {error && <p className="error-text">{error}</p>}
        <button className="button button-full" disabled={busy}>
          {busy ? "Creating account…" : "Create account"}
        </button>
      </form>
      <p className="auth-switch">
        Already have an account? <Link to="/login">Log in</Link>
      </p>
    </AuthFrame>
  );
}
function Field({ label, children }) {
  return (
    <label className="field">
      <span>{label}</span>
      {children}
    </label>
  );
}
function AuthFrame({ title, sub, children }) {
  return (
    <div className="auth-page">
      <div className="auth-aside">
        <div className="auth-aside-content">
          <span className="brand-icon">
            <Activity />
          </span>
          <div className="section-kicker">CAREPOINT</div>
          <h2>Better care begins with being connected.</h2>
          <p>
            Your health journey, thoughtfully organized in one simple place.
          </p>
        </div>
      </div>
      <div className="auth-main">
        <div className="auth-card">
          <div className="auth-heading">
            <div className="section-kicker">LET'S GET STARTED</div>
            <h1>{title}</h1>
            <p>{sub}</p>
          </div>
          {children}
        </div>
      </div>
    </div>
  );
}
