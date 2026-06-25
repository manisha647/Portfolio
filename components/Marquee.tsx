"use client";

import {
  Code2,
  Database,
  Brain,
  Cpu,
  GitBranch,
  Cloud,
  Shield,
  FileCode2,
  Boxes,
} from "lucide-react";

const skills = [
  { icon: Code2, name: "React" },
  { icon: Boxes, name: "Next.js" },
  { icon: FileCode2, name: "TypeScript" },
  { icon: Database, name: "SQL" },
  { icon: Brain, name: "Machine Learning" },
  { icon: Cpu, name: "Python" },
  { icon: Database, name: "Data Science" },
  { icon: FileCode2, name: "TailwindCSS" },
  { icon: GitBranch, name: "Git" },
  { icon: Cloud, name: "AWS" },
  { icon: Shield, name: "Cyber Security" },
  { icon: Code2, name: "Express.js" },
];

export default function Marquee() {
  return (
    <div className="overflow-hidden border-y border-[#113247] py-8 bg-[#081522]">
      <div className="flex marquee whitespace-nowrap">
        {[...skills, ...skills].map((item, index) => {
          const Icon = item.icon;

          return (
            <div
              key={index}
              className="flex items-center px-12 shrink-0"
            >
              <Icon
                size={18}
                className="text-[#6b7d8e] mr-3"
              />

              <span
                className="
                text-[#6b7d8e]
                uppercase
                tracking-[0.18em]
                text-sm
                "
              >
                {item.name}
              </span>

              <div className="ml-12 h-6 w-px bg-[#113247]" />
            </div>
          );
        })}
      </div>
    </div>
  );
}