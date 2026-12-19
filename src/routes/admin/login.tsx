import { createFileRoute, Link, redirect, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, Eye, EyeOff, Lock, ShieldCheck } from "lucide-react";
import { useState, type FormEvent } from "react";
import ugIcon from "@/assets/ug-icon.png";
import { adminLoginFn, getAdminSessionFn } from "@/lib/admin-fns";
import "@/styles-admin.css";

export const Route = createFileRoute("/admin/login")({
  head: () => ({
    meta: [
      { title: "Admin Login | Ultimate Graphics" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  loader: async () => {
    try {
      const session = await getAdminSessionFn();
      if (session.valid) {
        throw redirect({ to: "/admin" });
      }
    } catch (err) {
      if (err && typeof err === "object" && "to" in err) throw err;
    }
    return null;
  },
  component: AdminLoginPage,
});

function AdminLoginPage() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("admin");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const res = await adminLoginFn({ data: { username, password } });
      if (!res.ok) {
        setError(res.error);
        setSubmitting(false);
        return;
      }
      await navigate({ to: "/admin" });
    } catch {
      setError("Unable to verify credentials. Please try again.");
      setSubmitting(false);
    }
  };

  return (
    <main className="admin-login-shell">
      <div className="admin-login-card">
        <div className="admin-login-header">
          <div className="admin-login-brand">
            <span className="brand-icon-box">
              <img src={ugIcon} alt="Ultimate Graphics" width={22} height={22} />
            </span>
            <div>
              <strong>ULTIMATE GRAPHICS®</strong>
              <span>ADMIN PORTAL</span>
            </div>
          </div>
          <span className="admin-security-badge">
            <ShieldCheck size={14} /> SECURE SESSION
          </span>
        </div>

        <h1>Sign in to manage your website</h1>
        <p>
          Access your leads inbox, edit all page copy, update service &amp; project cards, and
          publish Journal articles.
        </p>

        <form className="admin-login-form" onSubmit={onSubmit}>
          <label>
            USERNAME
            <input
              required
              autoComplete="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="admin"
            />
          </label>

          <label>
            PASSWORD
            <div className="admin-password-wrap">
              <input
                required
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter admin password"
              />
              <button
                type="button"
                className="admin-eye-btn"
                aria-label={showPassword ? "Hide password" : "Show password"}
                onClick={() => setShowPassword((v) => !v)}
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </label>

          {error ? <div className="admin-error-box">{error}</div> : null}

          <button type="submit" className="admin-submit-btn" disabled={submitting}>
            <Lock size={15} /> {submitting ? "Verifying..." : "Sign in to Admin"}
          </button>
        </form>

        <div className="admin-login-footer">
          <Link to="/" className="underlined-link">
            <ArrowLeft size={14} /> Back to website
          </Link>
          <span>HMAC-SHA256 HttpOnly Session</span>
        </div>
      </div>
    </main>
  );
}
