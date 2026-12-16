import { AppError } from "../utils/AppError.js";
import {
  deleteJobById,
  findAllJobs,
  findJobById,
  insertJob,
  updateJobById,
} from "../models/jobModel.js";

function parseJobId(value) {
  const id = Number(value);
  if (!Number.isSafeInteger(id) || id < 1) {
    throw new AppError("Job ID must be a positive integer", 400);
  }
  return id;
}

function validateJob(body = {}) {
  const { title, company } = body;
  if (typeof title !== "string" || !title.trim()) {
    throw new AppError("Job title is required", 400);
  }
  if (typeof company !== "string" || !company.trim()) {
    throw new AppError("Company is required", 400);
  }
  if (title.trim().length > 120 || company.trim().length > 120) {
    throw new AppError("Title and company must be 120 characters or fewer", 400);
  }

  const textField = (key, fallback, maxLength) => {
    const value = body[key] ?? fallback;
    if (typeof value !== "string" || value.trim().length > maxLength) {
      throw new AppError(`${key} must be a string of ${maxLength} characters or fewer`, 400);
    }
    return value.trim() || fallback;
  };

  let skills = body.skills ?? [];
  if (typeof skills === "string") {
    skills = skills.split(",").map((skill) => skill.trim()).filter(Boolean);
  }
  if (
    !Array.isArray(skills) ||
    skills.length > 20 ||
    skills.some((skill) => typeof skill !== "string" || skill.trim().length > 40)
  ) {
    throw new AppError("Skills must be a list of up to 20 short text values", 400);
  }

  return {
    code: company.trim().slice(0, 2).toUpperCase(),
    title: title.trim(),
    company: company.trim(),
    location: textField("location", "Kathmandu", 120),
    type: textField("type", "Onsite", 40),
    salary: textField("salary", "Negotiable", 120),
    skills: skills.map((skill) => skill.trim()).filter(Boolean),
  };
}

function assertCanManageJob(user, job) {
  if (user.role !== "admin" && String(job.created_by) !== String(user.id)) {
    throw new AppError("You can only manage jobs created by your account", 403);
  }
}

export async function getJobs(req, res) {
  if (req.query.location !== undefined && typeof req.query.location !== "string") {
    throw new AppError("Location filter must be a single text value", 400);
  }
  res.json(await findAllJobs(req.query.location));
}

export async function getJobById(req, res) {
  const job = await findJobById(parseJobId(req.params.id));
  if (!job) throw new AppError("Job not found", 404);
  res.json(job);
}

export async function createJob(req, res) {
  const job = await insertJob(validateJob(req.body), req.user.id);
  res.status(201).json(job);
}

export async function updateJob(req, res) {
  const id = parseJobId(req.params.id);
  const existing = await findJobById(id);
  if (!existing) throw new AppError("Job not found", 404);
  assertCanManageJob(req.user, existing);

  const updated = await updateJobById(id, validateJob(req.body));
  res.json(updated);
}

export async function deleteJob(req, res) {
  const id = parseJobId(req.params.id);
  const existing = await findJobById(id);
  if (!existing) throw new AppError("Job not found", 404);
  assertCanManageJob(req.user, existing);

  const removed = await deleteJobById(id);
  res.json({ message: "Job deleted", job: removed });
}
