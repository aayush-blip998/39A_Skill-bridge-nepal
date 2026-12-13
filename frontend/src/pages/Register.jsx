import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Alert from "../components/ui/Alert";
import { useAuth } from "../hooks/useAuth";
import { validateRegister } from "../utils/validators";

function getPasswordStrength(password) {
  if (!password) return { label: "", color: "bg-slate-200", width: "w-0" };
  let score = 0;
  if (password.length >= 8) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;

  if (score <= 1) return { label: "Weak", color: "bg-rose-500", width: "w-1/4" };
  if (score === 2) return { label: "Fair", color: "bg-amber-500", width: "w-2/4" };
  if (score === 3) return { label: "Good", color: "bg-emerald-500", width: "w-3/4" };
  return { label: "Strong", color: "bg-emerald-600", width: "w-full" };
}

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [role, setRole] = useState("job_seeker");
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [showPass, setShowPass] = useState(false);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const strength = useMemo(() => getPasswordStrength(form.password), [form.password]);
  const passwordsMatch =
    form.password.length > 0 && form.password === form.confirmPassword;

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setServerError("");
    const nextErrors = validateRegister(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    try {
      await register({
        name: form.name.trim(),
        email: form.email.trim(),
        password: form.password,
        role,
      });
      navigate("/login", { state: { registered: true } });
    } catch (error) {
      setServerError(error.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <div className="grid overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm lg:grid-cols-12">
        {/* Left dark-blue showcase panel matching Figure 5 */}
        <div className="lg:col-span-5 bg-gradient-to-b from-blue-950 via-blue-900 to-slate-900 p-8 text-white flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-xs font-bold text-blue-900">
                SB
              </div>
              <div className="leading-tight">
                <div className="text-sm font-bold">SkillBridge</div>
                <div className="text-[10px] tracking-widest text-blue-300 uppercase">
                  Nepal
                </div>
              </div>
            </div>

            <div className="mt-6 inline-block rounded-full border border-blue-700/70 bg-blue-800/40 px-3 py-1 text-xs text-blue-200">
              Trusted by 120+ Tech Companies across Kathmandu &amp; Lalitpur
            </div>

            <h1 className="mt-5 text-3xl font-bold leading-tight">
              Bridge the gap between your skills and{" "}
              <span className="text-sky-300">your dream job.</span>
            </h1>

            <p className="mt-3 text-sm text-blue-100/80 leading-relaxed">
              Connect your academic projects and verified skills to high-growth tech roles in Nepal.
            </p>

            <div className="mt-7 space-y-3">
              {[
                {
                  title: "Skill Match Score",
                  desc: "Real-time compatibility tailored to Kathmandu & Lalitpur hiring benchmarks.",
                },
                {
                  title: "Skill Gap Analyzer",
                  desc: "Roadmap highlighting missing proficiencies and recommended skills.",
                },
                {
                  title: "Project-Based Profile",
                  desc: "Showcase coursework and verified technical proficiencies.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-blue-800/60 bg-blue-900/40 p-3.5"
                >
                  <div className="text-sm font-semibold">{item.title}</div>
                  <div className="mt-0.5 text-xs text-blue-200/80">{item.desc}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 border-t border-blue-800/70 pt-4 text-xs text-blue-200/80">
            Joined by graduates from Tribhuvan University, Kathmandu University &amp; Pokhara University
          </div>
        </div>

        {/* Right form matching Figure 5 */}
        <div className="lg:col-span-7 p-8 sm:p-10">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 font-medium text-emerald-700">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
              Enrollment Active
            </span>
            <span>Nepal Standard Time (UTC+5:45)</span>
          </div>

          <h2 className="mt-3 text-2xl font-bold text-slate-900">
            Create your SkillBridge Account
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Start your skill-first career journey today across Nepal&apos;s premier tech ecosystem.
          </p>

          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
            <Alert>{serverError}</Alert>

            {/* Account Type */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-2">
                Select Account Type
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setRole("job_seeker")}
                  className={`rounded-xl border p-3.5 text-left transition ${
                    role === "job_seeker"
                      ? "border-blue-700 bg-blue-50/70 ring-1 ring-blue-700"
                      : "border-slate-200 hover:bg-slate-50"
                  }`}
                >
                  <div className="text-sm font-semibold text-slate-900">
                    Job Seeker / Student
                  </div>
                  <p className="mt-1 text-xs text-slate-500">
                    Discover matching entry-level &amp; mid-tier roles.
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => setRole("employer")}
                  className={`rounded-xl border p-3.5 text-left transition ${
                    role === "employer"
                      ? "border-blue-700 bg-blue-50/70 ring-1 ring-blue-700"
                      : "border-slate-200 hover:bg-slate-50"
                  }`}
                >
                  <div className="text-sm font-semibold text-slate-900">
                    Employer / Recruiter
                  </div>
                  <p className="mt-1 text-xs text-slate-500">
                    Hire pre-vetted engineers with verified proficiencies.
                  </p>
                </button>
              </div>
            </div>

            <div>
              <label htmlFor="name" className="block text-xs font-semibold text-slate-700 mb-1">
                Full Name *
              </label>
              <input
                id="name"
                name="name"
                placeholder="e.g. Aayush Mainali"
                autoComplete="name"
                value={form.name}
                onChange={handleChange}
                className={`min-h-11 w-full rounded-lg border px-3 text-sm outline-none focus:border-blue-700 ${
                  errors.name ? "border-red-500" : "border-slate-300"
                }`}
              />
              {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name}</p>}
            </div>

            <div>
              <label htmlFor="email" className="block text-xs font-semibold text-slate-700 mb-1">
                Email Address *
              </label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="aayush@example.com"
                autoComplete="email"
                value={form.email}
                onChange={handleChange}
                className={`min-h-11 w-full rounded-lg border px-3 text-sm outline-none focus:border-blue-700 ${
                  errors.email ? "border-red-500" : "border-slate-300"
                }`}
              />
              {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="password" className="block text-xs font-semibold text-slate-700 mb-1">
                  Password *
                </label>
                <div className="relative">
                  <input
                    id="password"
                    name="password"
                    type={showPass ? "text" : "password"}
                    autoComplete="new-password"
                    placeholder="Minimum 8 characters"
                    value={form.password}
                    onChange={handleChange}
                    className={`min-h-11 w-full rounded-lg border px-3 pr-14 text-sm outline-none focus:border-blue-700 ${
                      errors.password ? "border-red-500" : "border-slate-300"
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass((s) => !s)}
                    className="absolute right-3 top-3 text-xs font-medium text-slate-500"
                  >
                    {showPass ? "Hide" : "Show"}
                  </button>
                </div>
                {form.password && (
                  <div className="mt-1.5">
                    <div className="h-1.5 w-full rounded-full bg-slate-200 overflow-hidden">
                      <div className={`h-full transition-all ${strength.color} ${strength.width}`} />
                    </div>
                    <div className="mt-0.5 text-[11px] text-slate-500">
                      Strength: <span className="font-semibold text-slate-700">{strength.label}</span>
                    </div>
                  </div>
                )}
                {errors.password && (
                  <p className="mt-1 text-xs text-red-600">{errors.password}</p>
                )}
              </div>

              <div>
                <label htmlFor="confirmPassword" className="block text-xs font-semibold text-slate-700 mb-1">
                  Confirm Password *
                </label>
                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type={showPass ? "text" : "password"}
                  autoComplete="new-password"
                  placeholder="Re-enter password"
                  value={form.confirmPassword}
                  onChange={handleChange}
                  className={`min-h-11 w-full rounded-lg border px-3 text-sm outline-none focus:border-blue-700 ${
                    errors.confirmPassword ? "border-red-500" : "border-slate-300"
                  }`}
                />
                {form.confirmPassword && !errors.confirmPassword && (
                  <p className={`mt-1 text-[11px] font-medium ${passwordsMatch ? "text-emerald-600" : "text-rose-600"}`}>
                    {passwordsMatch ? "Passwords match" : "Passwords do not match"}
                  </p>
                )}
                {errors.confirmPassword && (
                  <p className="mt-1 text-xs text-red-600">{errors.confirmPassword}</p>
                )}
              </div>
            </div>

            <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-600">
              Password must be minimum 8 characters (recommended: include numbers &amp; symbols).
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="min-h-11 w-full rounded-lg bg-blue-800 px-5 text-sm font-semibold text-white transition hover:bg-blue-900 disabled:opacity-60"
            >
              {submitting ? "Creating Account..." : "Create Account →"}
            </button>
          </form>

          <p className="mt-5 text-center text-xs text-slate-600">
            Already have an account?{" "}
            <Link to="/login" className="font-semibold text-blue-700 hover:underline">
              Log in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
