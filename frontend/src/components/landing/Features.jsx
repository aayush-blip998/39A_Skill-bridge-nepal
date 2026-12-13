import Container from "../layout/Container";
import FeatureCard from "./FeatureCards";

const features = [
  {
    title: "Job discovery",
    description: "Browse relevant tech jobs and internships across Nepal.",
  },
  {
    title: "Job seeker profiles",
    description: "Keep skills, education, and experience organized in one place.",
  },
  {
    title: "Secure login",
    description: "Hashed passwords and protected cookies keep accounts safe.",
  },
  {
    title: "Roles",
    description: "Job seekers, employers, and admins see only what they need.",
  },
];

export default function Features() {
  return (
    <section id="features" className="scroll-mt-16 py-16 sm:py-20">
      <Container>
        <h2 className="text-center text-3xl font-bold text-slate-900 sm:text-4xl">
          Everything your career search needs
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-slate-600">
          One centralized platform for job seekers and employers, built cleanly for every screen.
        </p>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <FeatureCard
              key={feature.title}
              number={index + 1}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
