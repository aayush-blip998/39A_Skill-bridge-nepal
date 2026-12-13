import Container from "../layout/Container";
import Button from "../ui/Button";
import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section
      id="top"
      className="bg-gradient-to-b from-blue-950 via-blue-900 to-slate-900 text-white"
    >
      <Container className="py-16 text-center sm:py-24">
        <p className="inline-block rounded-full border border-blue-700/70 bg-blue-800/50 px-3.5 py-1 text-xs font-semibold text-sky-200">
          SkillBridge Nepal • Job Search &amp; Recruitment Management Platform
        </p>
        <h1 className="mt-5 text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
          Bridge the gap between your skills and{" "}
          <span className="text-sky-300">your dream job.</span>
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-blue-100/85">
          Find suitable job opportunities across Nepal, manage applications, and
          connect job seekers and employers from one centralized portal.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Button as={Link} to="/register" variant="light" className="sm:min-w-44">
            Get started
          </Button>
          <Button
            as="a"
            href="#features"
            variant="outline"
            className="border-blue-400 text-white hover:bg-blue-800/60"
          >
            See features
          </Button>
        </div>
      </Container>
    </section>
  );
}
