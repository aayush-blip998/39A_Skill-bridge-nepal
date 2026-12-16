import { useEffect, useState } from "react";
import Container from "../components/layout/Container";
import Alert from "../components/ui/Alert";
import { useAuth } from "../hooks/useAuth";
import { api } from "../api/client";

export default function Dashboard() {
  const { user } = useAuth();
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showJobForm, setShowJobForm] = useState(false);
  const [editingJob, setEditingJob] = useState(null);
  const [jobFormError, setJobFormError] = useState("");
  const [jobSubmitting, setJobSubmitting] = useState(false);
  const [busyJobId, setBusyJobId] = useState(null);
  const [jobForm, setJobForm] = useState({
    title: "",
    company: "",
    location: "Kathmandu",
    type: "Onsite",
    salary: "Negotiable",
    skills: "",
  });

  useEffect(() => {
    api("/jobs")
      .then((data) => setJobs(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const firstName = (user?.name || "User").split(" ")[0];
  const traineeCount = jobs.filter(
    (j) =>
      j.title.toLowerCase().includes("trainee") ||
      j.title.toLowerCase().includes("junior")
  ).length;
  const canManageJobs = ["employer", "admin"].includes(user?.role);

  function canManageJob(job) {
    return user?.role === "admin" || String(job.created_by) === String(user?.id);
  }

  function closeJobForm() {
    setShowJobForm(false);
    setEditingJob(null);
    setJobFormError("");
    setJobForm({
      title: "",
      company: "",
      location: "Kathmandu",
      type: "Onsite",
      salary: "Negotiable",
      skills: "",
    });
  }

  function startEditing(job) {
    setEditingJob(job);
    setJobForm({
      title: job.title,
      company: job.company,
      location: job.location || "Kathmandu",
      type: job.type || "Onsite",
      salary: job.salary || "Negotiable",
      skills: Array.isArray(job.skills) ? job.skills.join(", ") : "",
    });
    setJobFormError("");
    setShowJobForm(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function handleJobSubmit(event) {
    event.preventDefault();
    setJobFormError("");
    if (!jobForm.title.trim() || !jobForm.company.trim()) {
      setJobFormError("Job title and company are required.");
      return;
    }

    setJobSubmitting(true);
    const payload = {
      ...jobForm,
      title: jobForm.title.trim(),
      company: jobForm.company.trim(),
      skills: jobForm.skills.split(",").map((skill) => skill.trim()).filter(Boolean),
    };
    try {
      const savedJob = await api(editingJob ? `/jobs/${editingJob.id}` : "/jobs", {
        method: editingJob ? "PUT" : "POST",
        body: payload,
      });
      setJobs((current) => editingJob
        ? current.map((job) => job.id === savedJob.id ? savedJob : job)
        : [savedJob, ...current]);
      closeJobForm();
    } catch (requestError) {
      setJobFormError(requestError.message);
    } finally {
      setJobSubmitting(false);
    }
  }

  async function handleDeleteJob(job) {
    if (!window.confirm(`Delete “${job.title}” at ${job.company}?`)) return;
    setBusyJobId(job.id);
    setError("");
    try {
      await api(`/jobs/${job.id}`, { method: "DELETE" });
      setJobs((current) => current.filter((item) => item.id !== job.id));
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setBusyJobId(null);
    }
  }

  return (
    <div className="bg-slate-50 min-h-[calc(100vh-8rem)]">
      <Container className="py-6 sm:py-8 space-y-6">
        {/* Welcome Banner (Figure 6) */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                Actively Seeking Internships &amp; Junior Roles • Kathmandu Valley
              </div>
              <h1 className="mt-3 text-2xl font-bold text-slate-900 sm:text-3xl">
                Welcome back, {firstName}
              </h1>
              <p className="mt-1 text-sm text-slate-600">
                Role: <span className="font-semibold">{user.role}</span> • Member since{" "}
                {new Date(user.created_at).toLocaleDateString()}
              </p>
            </div>
            <a
              href="#recommended-jobs"
              className="inline-flex items-center justify-center rounded-lg bg-blue-800 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-900 self-start"
            >
              Browse Jobs
            </a>
          </div>
        </section>

        {canManageJobs && (
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-bold text-slate-900">Employer job management</h2>
                <p className="mt-1 text-xs text-slate-500">
                  Create listings and manage only the jobs owned by your account.
                </p>
              </div>
              {!showJobForm && (
                <button
                  type="button"
                  onClick={() => { setEditingJob(null); setJobFormError(""); setShowJobForm(true); }}
                  className="rounded-lg bg-blue-800 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-900"
                >
                  Post a job
                </button>
              )}
            </div>

            {showJobForm && (
              <form onSubmit={handleJobSubmit} className="mt-5 grid gap-3 sm:grid-cols-2">
                <Alert>{jobFormError}</Alert>
                {[
                  ["title", "Job title"],
                  ["company", "Company"],
                  ["location", "Location"],
                  ["type", "Work mode (e.g. Hybrid)"],
                  ["salary", "Salary range"],
                  ["skills", "Skills (comma separated)"],
                ].map(([name, label]) => (
                  <label key={name} className="text-xs font-semibold text-slate-700">
                    {label}
                    <input
                      name={name}
                      value={jobForm[name]}
                      maxLength={name === "title" || name === "company" ? 120 : 160}
                      onChange={(event) => setJobForm((current) => ({ ...current, [name]: event.target.value }))}
                      className="mt-1 min-h-10 w-full rounded-lg border border-slate-300 px-3 text-sm font-normal outline-none focus:border-blue-700"
                    />
                  </label>
                ))}
                <div className="flex gap-2 sm:col-span-2">
                  <button
                    type="submit"
                    disabled={jobSubmitting}
                    className="rounded-lg bg-blue-800 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-900 disabled:opacity-60"
                  >
                    {jobSubmitting ? "Saving…" : editingJob ? "Save changes" : "Create listing"}
                  </button>
                  <button
                    type="button"
                    onClick={closeJobForm}
                    className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}
          </section>
        )}

        {/* 3 KPI Stat Cards (Figure 6) */}
        <section className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
            <div className="text-xs font-semibold text-slate-500">
              Available Jobs
            </div>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-3xl font-bold text-slate-900">
                {jobs.length}
              </span>
              <span className="text-xs font-medium text-emerald-700">
                from protected API
              </span>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
            <div className="text-xs font-semibold text-slate-500">
              Junior &amp; Trainee Roles
            </div>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-3xl font-bold text-slate-900">
                {traineeCount}
              </span>
              <span className="text-xs font-medium text-blue-700">
                fresher friendly
              </span>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
            <div className="text-xs font-semibold text-slate-500">
              Account Status
            </div>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-2xl font-bold text-slate-900">Active</span>
              <span className="text-xs font-medium text-slate-500">
                {user.email}
              </span>
            </div>
          </div>
        </section>

        <Alert>{error}</Alert>
        {loading && <p className="text-sm text-slate-600">Loading jobs...</p>}

        {/* Recommended Jobs + Profile Completeness Card (Figure 6) */}
        <section id="recommended-jobs" className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Recommended Jobs for You
                </h2>
                <p className="text-xs text-slate-500">
                  This list comes from your protected `/api/jobs` route
                </p>
              </div>
              <span className="text-xs font-semibold text-blue-700">
                {jobs.length} Roles
              </span>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {jobs.map((job) => (
                <div
                  key={job.id}
                  className="flex flex-col justify-between rounded-xl border border-slate-200 p-4 hover:border-blue-300 transition"
                >
                  <div>
                    <div className="flex items-start gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-blue-100 bg-blue-50 text-xs font-bold text-blue-800">
                        {job.code || job.company.slice(0, 2).toUpperCase()}
                      </div>
                      <div>
                        <p className="text-sm font-bold text-slate-900">
                          {job.title}
                        </p>
                        <p className="text-xs text-slate-500">{job.company}</p>
                      </div>
                    </div>

                    <div className="mt-3 text-xs text-slate-600">
                      <span>{job.location}</span>
                      {job.type && <span> • {job.type}</span>}
                    </div>
                    <div className="mt-1 text-xs font-semibold text-slate-800">
                      {job.salary}
                    </div>

                    {Array.isArray(job.skills) && job.skills.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {job.skills.map((sk) => (
                          <span
                            key={sk}
                            className="rounded-md border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[11px] font-medium text-emerald-700"
                          >
                            {sk}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
                    <span className="text-[11px] text-slate-400">
                      {job.posted || "Active"}
                    </span>
                    {canManageJobs && canManageJob(job) ? (
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => startEditing(job)}
                          className="rounded-lg border border-blue-200 px-2.5 py-1 text-xs font-semibold text-blue-800 hover:bg-blue-50"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          disabled={busyJobId === job.id}
                          onClick={() => handleDeleteJob(job)}
                          className="rounded-lg border border-rose-200 px-2.5 py-1 text-xs font-semibold text-rose-700 hover:bg-rose-50 disabled:opacity-60"
                        >
                          {busyJobId === job.id ? "Deleting…" : "Delete"}
                        </button>
                      </div>
                    ) : (
                      <span className="rounded-lg bg-blue-800 px-3 py-1 text-xs font-semibold text-white">
                        Open Role
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Sidebar Card (Figure 6) */}
          <div className="lg:col-span-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold text-slate-900">
                  Account Readiness
                </h2>
                <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-bold text-blue-700">
                  Verified
                </span>
              </div>

              <div className="mt-4 flex items-center gap-4">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border-4 border-blue-700 text-sm font-bold text-blue-800">
                  100%
                </div>
                <div className="text-xs text-slate-600">
                  <div className="font-bold text-slate-900">
                    Authenticated Session
                  </div>
                  <p className="mt-0.5">
                    Connected to PostgreSQL `skillbridge_nepal` (`users` table).
                  </p>
                </div>
              </div>

              <div className="mt-5 space-y-2.5 text-xs">
                <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-3 text-emerald-800 font-medium">
                  ✓ Account Registered in PostgreSQL
                </div>
                <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-3 text-emerald-800 font-medium">
                  ✓ JWT HTTP-Only Cookie Active
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-slate-600">
                  • Future modules: Profile Builder, Saved Jobs &amp; Applications
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Jobs Overview Table (Figure 6 bottom table) */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <h2 className="text-lg font-bold text-slate-900">
            Job Directory Overview
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            Active tech openings fetched from the backend API
          </p>

          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-xs font-semibold uppercase tracking-wide text-slate-400">
                  <th className="pb-3">Job Title &amp; Company</th>
                  <th className="pb-3">Location</th>
                  <th className="pb-3">Salary</th>
                  <th className="pb-3">Mode</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {jobs.map((job) => (
                  <tr key={job.id} className="hover:bg-slate-50/70">
                    <td className="py-3">
                      <div className="font-semibold text-slate-900">
                        {job.title}
                      </div>
                      <div className="text-xs text-slate-500">{job.company}</div>
                    </td>
                    <td className="py-3 text-xs text-slate-600">{job.location}</td>
                    <td className="py-3 text-xs font-medium text-slate-800">
                      {job.salary}
                    </td>
                    <td className="py-3">
                      <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-700 border border-emerald-200">
                        {job.type || "Active"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </Container>
    </div>
  );
}
