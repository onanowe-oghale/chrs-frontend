import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import FormInput from "../components/Form/FormInput.jsx";
import { authService } from "../services/authService.js";
import { useAuth } from "../hooks/useAuth.js";

export default function LoginPage() {
  const [form, setForm] = useState({ phoneNumber: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const submit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError("");
    try {
      const result = await authService.login(form.phoneNumber, form.password);
      login(result.user, result.token);
      navigate(
        location.state?.from?.pathname ||
          (result.user.role === "admin" ? "/admin" : "/dashboard"),
        { replace: true },
      );
    } catch (reason) {
      setError(reason.response?.data?.error || reason.message);
    } finally {
      setLoading(false);
    }
  };
  return (
    <main className="auth-page">
      <section className="auth-card">
        <div className="brand">
          <span className="brand-mark">+</span>
          <span>CHRS</span>
        </div>
        <h1>Welcome back</h1>
        <p className="muted">
          Sign in to report and monitor community health events.
        </p>
        {error && <div className="alert error">{error}</div>}
        <form onSubmit={submit}>
          <FormInput
            label="Phone number"
            name="phoneNumber"
            type="tel"
            value={form.phoneNumber}
            onChange={(e) => setForm({ ...form, phoneNumber: e.target.value })}
            placeholder="+234 800 000 0000"
            required
          />
          <FormInput
            label="Password"
            name="password"
            type="password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            required
          />
          <button className="btn btn-block" disabled={loading}>
            {loading ? "Signing in..." : "Sign in"}
          </button>
        </form>
        <p className="center muted">
          New health worker?{" "}
          <Link className="link" to="/signup">
            Create an account
          </Link>
        </p>
        <p className="muted center">
          <small>
            Demo: any credentials. A phone ending in 0000 opens admin.
          </small>
        </p>
      </section>
    </main>
  );
}
