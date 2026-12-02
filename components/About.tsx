import {
  AnimateSkillList,
  PositionAnimatedText,
} from "./AnimateClientComps/HomeText";

const About = () => {
  const SkillList = [
    "TypeScript",
    "JavaScript",
    "Python",
    "C#",
    "Java",
    "SQL",
    "React",
    "Next.js",
    "Angular",
    "Tailwind CSS",
    "HTML",
    "CSS",
    "Node.js",
    "Express.js",
    "Hono",
    ".NET",
    "Flask",
    "FastAPI",
    "PostgreSQL",
    "Redis",
    "MySQL",
    "MongoDB",
    "Drizzle",
    "Supabase",
    "AWS",
    "Docker",
    "Linux",
    "Nginx",
    "Git",
    "GitHub Actions",
    "Playwright",
    "Jest",
    "Postman",
    "Azure DevOps",
    "Cloudflare",
    "Three.js",
  ];
  return (
    <div className="w-full bg-lightWhite py-16" id="info">
      <div className="w-[90vw] max-w-3xl p-2 md:p-10 mx-auto">
        <h1 className="text-secondary font-moda text-6xl py-3">
          <PositionAnimatedText onScroll={true}>Skills</PositionAnimatedText>
        </h1>
        <div className=" py-3">
          <AnimateSkillList list={SkillList} />
        </div>
      </div>
    </div>
  );
};

export default About;
