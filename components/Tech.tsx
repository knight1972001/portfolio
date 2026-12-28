"use client";

import SceneBoundary from "@/components/SceneBoundary";
import { SectionWrapper } from "@/hoc/page";
import BallCanvas from "./canvas/BallTech";

const specialties = [
  ["Backend engineering", "Java, Spring Boot, Python, Node.js, REST APIs"],
  [
    "Application security",
    "OAuth 2.0, JWT, OpenID Connect, secure coding, vulnerability remediation",
  ],
  [
    "Cloud & DevSecOps",
    "AWS, Azure, Docker, Kubernetes, GitHub Actions, Jenkins",
  ],
  ["Data & messaging", "PostgreSQL, MongoDB, Azure SQL, Kafka"],
  ["Frontend engineering", "React, Next.js, TypeScript, JavaScript"],
  ["AI & machine learning", "Local LLM inference, TensorFlow, OpenCV"],
];

const Tech = ({ data }: { data: { data: { icon: string }[] } }) => (
  <div className="mt-20">
    <p className="text-sm uppercase tracking-wider text-secondary sm:text-lg">
      Engineering focus
    </p>
    <h2 className="text-[30px] font-black text-[#d3d3d3] xs:text-[40px] sm:text-[50px] md:text-[60px]">
      Technologies
    </h2>
    <p className="mt-4 max-w-3xl text-[17px] leading-[30px] text-[#d3d3d3]">
      I build backend services and distributed systems. My security work spans
      API authentication, code review, and CI/CD pipelines. I’m also exploring
      how to secure AI applications and review AI-generated code for
      vulnerabilities.
    </p>
    <dl className="my-10 grid gap-x-12 sm:grid-cols-2">
      {specialties.map(([name, skills]) => (
        <div key={name} className="border-t border-white/15 py-5">
          <dt className="text-lg font-semibold text-white">{name}</dt>
          <dd className="mt-1 leading-7 text-secondary">{skills}</dd>
        </div>
      ))}
    </dl>
    {data.data.length > 0 && (
      <div className="flex flex-wrap justify-center gap-10">
        <SceneBoundary>
          <BallCanvas data={data.data} />
        </SceneBoundary>
      </div>
    )}
  </div>
);

export default SectionWrapper(Tech, "");
