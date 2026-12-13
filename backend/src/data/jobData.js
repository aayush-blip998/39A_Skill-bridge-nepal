export const jobs = [
  {
    id: 1,
    code: "LT",
    title: "Junior Python Developer",
    company: "Leapfrog Technology",
    location: "Lalitpur",
    type: "Hybrid",
    salary: "NPR 45,000 - 65,000 / mo",
    skills: ["Python", "Django", "PostgreSQL", "Docker"],
    posted: "Posted 2d ago",
  },
  {
    id: 2,
    code: "F1",
    title: "Associate Full Stack Engineer",
    company: "F1Soft International",
    location: "Kathmandu",
    type: "Onsite",
    salary: "NPR 50,000 - 70,000 / mo",
    skills: ["React", "Node.js", "REST APIs", "Redis"],
    posted: "Posted 3d ago",
  },
  {
    id: 3,
    code: "CV",
    title: "Backend Trainee (Python/Go)",
    company: "Cotiviti Nepal",
    location: "Hattisar, Kathmandu",
    type: "Hybrid",
    salary: "NPR 35,000 - 45,000 / mo",
    skills: ["Python", "Git", "SQL", "CI/CD"],
    posted: "Posted 4d ago",
  },
  {
    id: 4,
    code: "CG",
    title: "Junior Software Engineer",
    company: "Cedar Gate Technologies",
    location: "Kathmandu",
    type: "Hybrid",
    salary: "NPR 48,000 - 65,000 / mo",
    skills: ["Python", "FastAPI", "Linux", "Kubernetes"],
    posted: "Posted 5d ago",
  },
  {
    id: 5,
    code: "LP",
    title: "Database & API Trainee",
    company: "LogPoint Nepal",
    location: "Jawalakhel, Lalitpur",
    type: "Onsite",
    salary: "NPR 40,000 - 55,000 / mo",
    skills: ["PostgreSQL", "Python", "Docker", "REST API"],
    posted: "Posted 6d ago",
  },
];

let nextId = 6;

export function generateId() {
  return nextId++;
}
