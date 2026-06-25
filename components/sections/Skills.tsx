import Marquee from "@/components/Marquee";
const skillGroups = [
  {
    title: "FRONTEND",
    skills: [
      "React",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
    ],
  },
  {
    title: "BACKEND",
    skills: [
      "Node.js",
      "Express",
      "FastAPI",
      "REST APIs",
      "PostgreSQL",
    ],
  },
  {
    title: "AI / ML",
    skills: [
      "Python",
      "TensorFlow",
      "PyTorch",
      "Scikit-Learn",
      "Computer Vision",
    ],
  },
];
export default function Skills() {
  return (
    <section
      id="skills"
      className="
      min-h-screen
      border-t
      border-[#113247]
      "
    >
      <div className="max-w-7xl mx-auto px-10 py-24">

        <p className="text-cyan-400 tracking-[0.3em] mb-6">
          03 / TECH STACK
        </p>

        <h2 className="text-7xl font-black">
          TECH
        </h2>

        <h2
          className="
          text-7xl
          font-black
          mb-20
          bg-gradient-to-r
          from-cyan-400
          via-blue-500
          to-purple-500
          bg-clip-text
          text-transparent
          "
        >
          STACK
        </h2>

        <Marquee />

        {/* Moving Tech Bar */}

        <div
          className="
          border-y
          border-[#113247]
          py-8
          overflow-hidden
          mb-20
          "
        >

        </div>

        {/* Skill Groups */}

        <div className="grid lg:grid-cols-3 gap-12">

          {skillGroups.map((group) => (
            <div
              key={group.title}
              className="
              border
              border-[#113247]
              p-8
              "
            >
              <h3
                className="
                text-cyan-400
                tracking-[0.25em]
                mb-8
                "
              >
                {group.title}
              </h3>

              <div className="space-y-5">
                {group.skills.map((skill) => (
                  <div
                    key={skill}
                    className="
                    flex
                    justify-between
                    border-b
                    border-[#113247]
                    pb-3
                    "
                  >
                    <span>{skill}</span>

                    <span className="text-cyan-400">
                      +
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}