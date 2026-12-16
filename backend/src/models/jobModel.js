import pool from "../config/db.js";
import { jobs as seedJobs } from "../data/jobData.js";

export async function createJobsTable() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS jobs (
      id SERIAL PRIMARY KEY,
      code VARCHAR(10),
      title VARCHAR(120) NOT NULL,
      company VARCHAR(120) NOT NULL,
      location VARCHAR(120) NOT NULL DEFAULT 'Kathmandu',
      type VARCHAR(40) NOT NULL DEFAULT 'Onsite',
      salary VARCHAR(120) NOT NULL DEFAULT 'Negotiable',
      skills TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
      posted VARCHAR(80) NOT NULL DEFAULT 'Just posted',
      created_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
      created_at TIMESTAMP NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMP NOT NULL DEFAULT NOW()
    )
  `);
}

export async function seedJobsIfEmpty() {
  const { rowCount } = await pool.query("SELECT 1 FROM jobs LIMIT 1");
  if (rowCount > 0) return;

  for (const job of seedJobs) {
    await pool.query(
      `INSERT INTO jobs (code, title, company, location, type, salary, skills, posted)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8)`,
      [job.code, job.title, job.company, job.location, job.type, job.salary, job.skills, job.posted]
    );
  }
}

export async function findAllJobs(location) {
  const result = location
    ? await pool.query(
        `SELECT * FROM jobs WHERE location ILIKE $1 ORDER BY created_at DESC, id DESC`,
        [`%${location}%`]
      )
    : await pool.query("SELECT * FROM jobs ORDER BY created_at DESC, id DESC");
  return result.rows;
}

export async function findJobById(id) {
  const result = await pool.query("SELECT * FROM jobs WHERE id = $1", [id]);
  return result.rows[0];
}

export async function insertJob(job, userId) {
  const result = await pool.query(
    `INSERT INTO jobs (code, title, company, location, type, salary, skills, posted, created_by)
     VALUES ($1, $2, $3, $4, $5, $6, $7, 'Just posted', $8)
     RETURNING *`,
    [job.code, job.title, job.company, job.location, job.type, job.salary, job.skills, userId]
  );
  return result.rows[0];
}

export async function updateJobById(id, job) {
  const result = await pool.query(
    `UPDATE jobs
     SET code = $1, title = $2, company = $3, location = $4, type = $5,
         salary = $6, skills = $7, updated_at = NOW()
     WHERE id = $8
     RETURNING *`,
    [job.code, job.title, job.company, job.location, job.type, job.salary, job.skills, id]
  );
  return result.rows[0];
}

export async function deleteJobById(id) {
  const result = await pool.query("DELETE FROM jobs WHERE id = $1 RETURNING *", [id]);
  return result.rows[0];
}
