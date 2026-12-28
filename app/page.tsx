"use client";
import SceneBoundary from "@/components/SceneBoundary";
import {
  getAllExperience,
  getAllIdeas,
  getAllProject,
  getAllTech,
} from "@/actions/actionsDB";
import Loading from "@/components/Loading";
import SocialMedia from "@/components/SocialMedia";
import {
  About,
  Contact,
  Experience,
  Ideas,
  Hero,
  Navbar,
  Project,
  StarsCanvas,
  Tech,
} from "@/components/page";
import { useEffect, useState } from "react";

const HomePage = () => {
  const [sections, setSections] = useState<any[][] | null>(null);

  useEffect(() => {
    let active = true;
    Promise.allSettled([
      getAllExperience(),
      getAllTech(),
      getAllProject(),
      getAllIdeas(),
    ]).then((results) => {
      if (!active) return;
      setSections(
        results.map((result) => {
          if (result.status === "rejected") {
            console.error("Error fetching portfolio data", result.reason);
            return [];
          }
          return Array.isArray(result.value) ? result.value : [];
        }),
      );
    });
    return () => {
      active = false;
    };
  }, []);

  if (!sections) return <Loading />;
  const [experienceData, techData, projectData, ideaData] = sections;

  return (
    <div>
      <div className="background relative z-0">
        <div className="background bg-cover bg-center bg-no-repeat">
          <Navbar />
          <Hero />
        </div>
        <About />
        {experienceData.length > 0 && <Experience data={experienceData} />}
        {techData.length > 0 && <Tech data={techData} />}
        {projectData.length > 0 && <Project data={projectData} />}
        {ideaData.length > 0 && <Ideas data={ideaData} />}
        <div className="relative z-0">
          <Contact />
          <SceneBoundary>
            <StarsCanvas />
          </SceneBoundary>
        </div>
        <SocialMedia />
      </div>
    </div>
  );
};

export default HomePage;
