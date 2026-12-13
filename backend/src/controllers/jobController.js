import { jobs, generateId } from "../data/jobData.js";

export function getJobs(req, res) {
  const { location } = req.query;

  if (location) {
    const filtered = jobs.filter((j) =>
      j.location.toLowerCase().includes(location.toLowerCase())
    );
    return res.json(filtered);
  }
  res.json(jobs);
}

export function getJobById(req, res) {
  const id = Number(req.params.id);
  const job = jobs.find((j) => j.id === id);

  if (!job) {
    return res.status(404).json({ message: "Job not found" });
  }

  res.json(job);
}

export function createJob(req, res) {
  const { title, company, location, salary } = req.body;
  if (!title || !company) {
    return res.status(400).json({ message: "Title and company are required" });
  }
  const newJob = {
    id: generateId(),
    title,
    company,
    location: location || "Kathmandu",
    salary: salary || "Negotiable",
  };
  jobs.push(newJob);
  res.status(201).json(newJob);
}

export function updateJob(req, res) {
  const id = Number(req.params.id);
  const { title, company, location, salary } = req.body;

  const job = jobs.find((j) => j.id === id);
  if (!job) {
    return res.status(404).json({ message: "Job not found" });
  }

  if (!title || !company) {
    return res.status(400).json({ message: "Invalid entries" });
  }

  job.title = title;
  job.company = company;
  job.location = location || job.location;
  job.salary = salary || job.salary;

  res.json(job);
}

export function deleteJob(req, res) {
  const id = Number(req.params.id);
  const index = jobs.findIndex((j) => j.id === id);

  if (index === -1) {
    return res.status(404).json({ message: "Job not found" });
  }
  const removed = jobs.splice(index, 1)[0];
  res.json({ message: "Job deleted", job: removed });
}
