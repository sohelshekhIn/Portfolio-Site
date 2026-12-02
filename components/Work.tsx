"use client";
import {
  OpacityAnimatedElement,
  PositionAnimatedText,
  SlideInText,
} from "./AnimateClientComps/HomeText";
import { motion, useAnimation, useInView } from "framer-motion";
import { useEffect, useRef } from "react";

interface WorkExperience {
  title: string;
  company: string;
  startDate: string;
  endDate: string;
  description: string[];
}

const experiences: WorkExperience[] = [
  {
    title: "Software Developer Co-op",
    company: "Ontario Public Service",
    startDate: "Sep 2026",
    endDate: "Present",
    description: [
      "Returned for a second software development co-op, building enhancements to an enterprise application that supports province-wide agency oversight and review.",
      "Own features across multiple review workflows in ASP.NET Core, C#, and Razor, turning business requirements into maintainable application functionality.",
      "Create interactive prototypes to validate proposed functionality with stakeholders before development.",
      "Incorporate AODA and WCAG 2.1 accessibility considerations into development, including an internal VS Code prototype that helps .NET developers catch accessibility issues earlier. It is a working prototype, not a released product.",
      "Support User Acceptance Testing, defect resolution, and iterative improvements.",
    ],
  },
  {
    title: "VP of Tech",
    company: "Hack Canada",
    startDate: "Sep 2025",
    endDate: "Present",
    description: [
      "Guide architecture across full-stack applications, backend services, and cloud infrastructure.",
      "Oversee Proteus and Daedalus, the organizer and participant platforms for applications, registration, QR check-in, communications, and event operations.",
      "Lead infrastructure modernization, database architecture, API design, authentication, and third-party integrations.",
      "Coordinate engineering priorities, development practices, and deployment workflows across the technology team.",
      "Support hackathon operations that have drawn over 800 applications and about 400 in-person participants.",
    ],
  },
  {
    title: "Vice President",
    company: "AWS Student Builder Group, Sheridan College",
    startDate: "Jan 2026",
    endDate: "Present",
    description: [
      "Help lead Sheridan's AWS Student Builder Group, now 700+ members, with a six-person executive team.",
      "Delivered 7+ hands-on workshops across 20+ AWS services, reaching 300+ students.",
      "Helped organize AWS Student Community Day, connecting students with cloud practitioners.",
    ],
  },
  {
    title: "Software Developer Co-op",
    company: "Ontario Public Service",
    startDate: "Jan 2026",
    endDate: "May 2026",
    description: [
      "Contributed to quality assurance for enterprise applications supporting Ontario government operations.",
      "Performed functional, regression, and User Acceptance Testing against business requirements.",
      "Investigated defects, documented reproducible findings, and worked with developers to validate fixes.",
      "Supported accessibility, reliability, and delivery inside a structured enterprise development process.",
    ],
  },
  {
    title: "Software Developer Co-op",
    company: "Knovatek Inc.",
    startDate: "May 2025",
    endDate: "Aug 2025",
    description: [
      "Built Shopify and Square POS integrations that automate reconciliation and cut repetitive manual data entry.",
      "Developed backend API workflows for data synchronization and third-party service integration.",
      "Created React dashboards for integration activity and operational visibility, plus SendGrid notification workflows.",
      "Contributed to unit, integration, and API testing, and resolved 15+ critical application defects.",
    ],
  },
  {
    title: "Cloud Automation Engineer",
    company: "Automation Platform",
    startDate: "Sep 2024",
    endDate: "Nov 2025",
    description: [
      "Built and ran a distributed automation platform for high-volume, time-sensitive workflows on AWS.",
      "Event-driven processing with Redis Pub/Sub, about 200 concurrent workers, PostgreSQL, and real-time WebSockets, handling millions of database operations.",
      "Cut end-to-end execution from 2–2.5 seconds to about 0.8–1.2 seconds.",
      "Kept availability above 99.9% with health checks, retries, circuit breakers, and duplicate-execution guards.",
    ],
  },
  {
    title: "Backend Executive",
    company: "UofTHacks — University of Toronto",
    startDate: "May 2025",
    endDate: "Sep 2025",
    description: [
      "Migrated backend functionality from JavaScript to TypeScript to improve type safety and maintainability.",
      "Designed and optimized RESTful API endpoints, reducing response times by up to 40%.",
      "Integrated OpenAPI documentation, streamlining developer onboarding and reducing integration errors by 30%.",
      "Contributed to participant and admin dashboards, including analytics, reporting, and notifications.",
      "Supported JWT authentication and role-based access controls.",
    ],
  },
  {
    title: "Backend Developer",
    company: "Zeuty",
    startDate: "May 2024",
    endDate: "Jan 2025",
    description: [
      "Developed backend services for a platform supporting over 4,000 users, using Node.js, Express.js, and TypeScript.",
      "Contributed to normalized PostgreSQL schema design and optimized SQL queries, improving retrieval performance by about 30%.",
      "Built 80+ reusable backend utilities and refactored shared logic to cut duplication and improve maintainability.",
      "Documented APIs with OpenAPI to make integration and collaboration easier.",
    ],
  },
  {
    title: "Full-Stack Executive",
    company: "Hackathons Canada",
    startDate: "Jul 2024",
    endDate: "Mar 2025",
    description: [
      "Developed responsive participant dashboards and application interfaces.",
      "Implemented backend functionality for administrative tools, event analytics, and participant management.",
      "Contributed to database optimization and secure API integrations.",
      "Supported registration, team formation, scheduling, and live hackathon operations.",
    ],
  },
];

const Work = () => {
  return (
    <div id="work" className="py-16 bg-lightWhite text-secondary">
      <div className="w-[90vw] max-w-3xl p-2 md:p-10 mx-auto">
        <h1 className="text-6xl font-moda">
          <PositionAnimatedText onScroll={true}>
            Experience
          </PositionAnimatedText>
        </h1>
        <div className="py-3 mt-12 relative">
          {experiences.map((exp, index) => (
            <WorkItem
              key={index}
              {...exp}
              isLast={index === experiences.length - 1}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

const TimelineLine = () => {
  const ref = useRef(null);
  const controls = useAnimation();
  const isInView = useInView(ref, {
    once: true,
    margin: "0px 0px -150px 0px",
  });

  useEffect(() => {
    if (isInView) {
      controls.start("visible");
    }
  }, [isInView, controls]);

  return (
    <motion.div
      ref={ref}
      className="absolute left-0 top-0 w-0.5 h-full bg-gray-300"
      initial={{ opacity: 0 }}
      animate={controls}
      variants={{
        visible: {
          opacity: 1,
          transition: {
            delay: 0.3,
            duration: 0.5,
          },
        },
      }}
    />
  );
};

const WorkItem = ({
  title,
  company,
  startDate,
  endDate,
  description,
  isLast,
}: WorkExperience & { isLast: boolean }) => {
  const isPresent = endDate.toLowerCase().includes("present");

  return (
    <div className={`relative pl-8 md:pl-12 ${!isLast ? "pb-12" : ""}`}>
      {!isLast && <TimelineLine />}

      <div className="absolute left-0 top-1 transform -translate-x-1/2 z-10">
        <OpacityAnimatedElement delay={0.2}>
          <div
            className={`w-4 h-4 rounded-full border-4 border-lightWhite transition-all duration-300 ${
              isPresent
                ? "bg-primary animate-pulse"
                : "bg-primary hover:scale-125"
            }`}
          />
        </OpacityAnimatedElement>
      </div>

      <div className="mb-3">
        <SlideInText onScroll={true} delay={0.1}>
          <span className="inline-flex items-center gap-2 text-primary font-bold text-sm md:text-base">
            <span>{startDate}</span>
            <span className="text-gray-400">—</span>
            <span className={isPresent ? "relative" : ""}>
              {endDate}
              {isPresent && (
                <span className="ml-2 px-2 py-0.5 bg-primary/10 text-primary rounded-full text-xs font-semibold">
                  Current
                </span>
              )}
            </span>
          </span>
        </SlideInText>
      </div>

      <h1 className="font-poppins text-secondary text-2xl md:text-3xl font-bold mb-1">
        <SlideInText onScroll={true} delay={0.2}>
          {title}
        </SlideInText>
      </h1>

      <h2 className="text-primary text-lg md:text-xl font-semibold mb-3">
        <SlideInText onScroll={true} delay={0.3}>
          {company}
        </SlideInText>
      </h2>

      <div className="space-y-3">
        {description.map((item, index) => (
          <div key={index} className="flex gap-3 items-start">
            <SlideInText onScroll={true} delay={0.4 + index * 0.1}>
              <div className="flex gap-3 items-start">
                <span className="text-primary mt-1.5 text-lg leading-none flex-shrink-0">
                  •
                </span>
                <p className="text-gray-600 text-sm md:text-base leading-relaxed">
                  {item}
                </p>
              </div>
            </SlideInText>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Work;
