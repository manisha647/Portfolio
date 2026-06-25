import { ExternalLink } from "lucide-react";

const projects = [
  {
    number: "01",
    title: "PROJECT AEGIS",
    category: "AI • SPACE WEATHER",
    description:
      "Multi-Agent AI system for CME prediction using Aditya-L1 VELC, SWIS and MAG payload data.",
    tech: ["Next.js", "FastAPI", "PyTorch", "Transformers"],
    github: "https://github.com/Yoshita09/Project-Aegis",
  },
  {
    number: "02",
    title: "JALDHATU",
    category: "AI • ENVIRONMENT",
    description:
      "Groundwater heavy metal contamination prediction system using PCA and Random Forest.",
    tech: ["Python", "Random Forest", "PCA"],
    github: "https://github.com/manisha647/Heavy_Metals",
  },
  {
    number: "03",
    title: "NAGRIK AI",
    category: "AI • GOVERNANCE",
    description:
      "AI-powered civic complaint platform using Vision Language Models.",
    tech: ["React", "Node.js", "FastAPI"],
    github: "https://github.com/Yoshita09/Nagrik",
  },
  {
    number: "04",
    title: "SIGNSPEAK AI",
    category: "COMPUTER VISION",
    description:
      "Real-time sign language recognition with audio and display output.",
    tech: ["TensorFlow", "OpenCV", "Flask"],
    github: "https://github.com/manisha647/Sign_Language",
  },
  {
    number: "05",
    title: "INBOXIQ",
    category: "PRODUCTIVITY AI",
    description:
      "AI email reply generator with tone control and context awareness.",
    tech: ["Next.js", "Gemini", "Tailwind"],
    live: "https://inbox-iq-one.vercel.app/",
    github: "https://github.com/manisha647/InboxIQ",
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="min-h-screen border-t border-[#113247]"
    >
      <div className="max-w-7xl mx-auto px-10 py-24">

        <p className="text-cyan-400 tracking-[0.3em] mb-6">
          05 / ARCHIVE
        </p>

        <h2 className="text-7xl font-black">
          FEATURED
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
          PROJECTS
        </h2>

        <div>

          {projects.map((project) => (
            <div
              key={project.number}
              className="
              border-t
              border-[#113247]
              py-12
              group
              transition-all
              duration-300
              hover:bg-[#0d2233]
              "
            >
              <div
                className="
                grid
                lg:grid-cols-[70px_2fr_2fr_1.3fr_auto]
                gap-10
                items-start
                "
              >
                {/* Number */}

                <div>
                  <p className="text-cyan-400 text-2xl font-medium">
                    {project.number}
                  </p>
                </div>

                {/* Title */}

                <div>
                  <h3
                    className="
                    text-3xl
                    font-bold
                    transition-colors
                    duration-300
                    group-hover:text-cyan-400
                    "
                  >
                    {project.title}
                  </h3>

                  <p className="text-cyan-400 mt-3">
                    {project.category}
                  </p>
                </div>

                {/* Description */}

                <div>
                  <p className="text-gray-400 leading-8">
                    {project.description}
                  </p>
                </div>

                {/* Tech */}

                <div className="flex flex-wrap gap-2">
                  {project.tech.map((item) => (
                    <span
                      key={item}
                      className="
                      px-3
                      py-1
                      text-xs
                      border
                      border-[#113247]
                      transition-all
                      duration-300
                      group-hover:border-cyan-400
                      "
                    >
                      {item}
                    </span>
                  ))}
                </div>

                {/* Live / Code */}

                <div className="flex flex-col gap-5 items-end">

                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="
                    flex
                    items-center
                    gap-2
                    text-xs
                    tracking-[0.25em]
                    text-gray-400
                    hover:text-cyan-400
                    transition-colors
                    "
                  >
                    LIVE
                    <ExternalLink size={14} />
                  </a>

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="
                    flex
                    items-center
                    gap-2
                    text-xs
                    tracking-[0.25em]
                    text-gray-400
                    hover:text-cyan-400
                    transition-colors
                    "
                  >
                    CODE
                    <ExternalLink size={14} />
                  </a>

                </div>

              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}