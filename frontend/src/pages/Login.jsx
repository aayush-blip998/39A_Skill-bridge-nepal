import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import Alert from "../components/ui/Alert";
import { useAuth } from "../hooks/useAuth";
import { validateLogin } from "../utils/validators";

export default function Login() {
  const { login } = useAuth();
  const location = useLocation();

  const [form, setForm] = useState({ email: "", password: "" });
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setServerError("");
    const nextErrors = validateLogin(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    setSubmitting(true);
    try {
      await login({ email: form.email.trim(), password: form.password });
    } catch (error) {
      setServerError(error.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center bg-slate-50 px-4 py-10">
      <div className="grid w-full max-w-5xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm md:grid-cols-2">
        {/* Left panel matching Figure 4 */}
        <div className="flex flex-col justify-between bg-slate-50/70 p-8 sm:p-10 border-b md:border-b-0 md:border-r border-slate-200">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-800 text-xs font-bold text-white">
              SB
            </div>
            <div className="leading-tight">
              <div className="text-sm font-bold text-slate-900">SkillBridge</div>
              <div className="text-[10px] font-semibold tracking-wider text-sky-600 uppercase">
                NEPAL
              </div>
            </div>
          </div>

          <div className="my-10 flex flex-col items-center text-center">
            <div className="flex h-44 w-full max-w-xs flex-col items-center justify-center rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50 via-white to-sky-50 p-6 shadow-xs">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-800 text-lg font-bold text-white shadow">
                SB
              </div>
              <p className="mt-4 text-sm font-semibold text-slate-800">
                Career Readiness &amp; Job Matching
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Centralized portal for job seekers &amp; tech employers in Nepal
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>Nepal&apos;s Premier Tech Career Platform</span>
            <span className="font-medium text-slate-600">TU • KU • PU</span>
          </div>
        </div>

        {/* Right login form matching Figure 4 */}
        <div className="p-8 sm:p-12 flex flex-col justify-center">
          <h1 className="text-2xl font-bold text-slate-900">
            SkillBridge Login Portal
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Access your career readiness dashboard and job applications.
          </p>

          <form onSubmit={handleSubmit} noValidate className="mt-6 flex flex-col gap-4">
            {location.state?.registered && (
              <Alert type="success">Account created. You can log in now.</Alert>
            )}
            <Alert>{serverError}</Alert>

            <div>
              <label
                htmlFor="email"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                Work / Student Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="student@skillbridge.edu.np"
                autoComplete="email"
                value={form.email}
                onChange={handleChange}
                className={`min-h-11 w-full rounded-lg border bg-white px-3 text-sm text-slate-900 outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-100 ${
                  errors.email ? "border-red-500" : "border-slate-300"
                }`}
              />
              {errors.email && (
                <p className="mt-1 text-xs text-red-600">{errors.email}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="password"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  placeholder="••••••••"
                  value={form.password}
                  onChange={handleChange}
                  className={`min-h-11 w-full rounded-lg border bg-white px-3 pr-16 text-sm text-slate-900 outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-100 ${
                    errors.password ? "border-red-500" : "border-slate-300"
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-3 top-3 text-xs font-medium text-slate-500 hover:text-slate-700"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
              {errors.password && (
                <p className="mt-1 text-xs text-red-600">{errors.password}</p>
              )}
            </div>

            <label className="flex items-center gap-2 text-xs text-slate-600 cursor-pointer">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 accent-blue-800"
              />
              Remember me
            </label>

            <button
              type="submit"
              disabled={submitting}
              className="mt-1 min-h-11 w-full rounded-lg bg-blue-800 px-5 text-sm font-semibold text-white transition hover:bg-blue-900 disabled:opacity-60"
            >
              {submitting ? "Logging in..." : "Login"}
            </button>
          </form>

          <p className="mt-6 text-center text-xs text-slate-600">
            Don&apos;t have an account?{" "}
            <Link to="/register" className="font-semibold text-blue-700 hover:underline">
              Create an account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
