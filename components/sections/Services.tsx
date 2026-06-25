"use client";

import { motion } from "framer-motion";
import {
  Globe,
  Brain,
  Database,
  Code2,
  Cpu,
  Shield,
} from "lucide-react";

const services = [
  {
    icon: Globe,
    title: "FULL STACK DEVELOPMENT",
    desc: "Modern web applications using React, Next.js, Node.js and scalable backend architectures.",
    tech: "NEXT.JS • REACT • NODE",
  },
  {
    icon: Brain,
    title: "AI / ML SOLUTIONS",
    desc: "Machine Learning, Deep Learning, NLP and Computer Vision solutions for real-world problems.",
    tech: "SCIKIT-LEARN • TENSORFLOW • PYTORCH",
  },
  {
    icon: Database,
    title: "DATA SCIENCE",
    desc: "Data analytics, feature engineering, predictive modeling and intelligent dashboards.",
    tech: "PANDAS • SEABORN • MATPLOTLIB",
  },
  {
    icon: Code2,
    title: "BACKEND DEVELOPMENT",
    desc: "REST APIs, FastAPI services, authentication systems and database integrations.",
    tech: "FASTAPI • EXPRESS • SQL",
  },
  {
    icon: Cpu,
    title: "AI ENGINEERING",
    desc: "Building AI products, RAG systems, intelligent agents and production ML pipelines.",
    tech: "LLMs • AGENTS • RAG",
  },
  {
    icon: Shield,
    title: "SYSTEM DESIGN",
    desc: "Scalable architectures, cloud deployment and performance optimization.",
    tech: "AWS • DOCKER • CLOUD",
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="
      min-h-screen
      border-t
      border-[#113247]
      "
    >
      <div className="max-w-7xl mx-auto px-10 py-24">

        <p className="text-cyan-400 tracking-[0.3em] mb-6">
          04 / SERVICES
        </p>

        <h2 className="text-7xl font-black leading-none">
          WHAT I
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
          BUILD
        </h2>

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-[1px] bg-[#113247]">

        {services.map((service, index) => {
          const Icon = service.icon;

          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.55,
                delay: index * 0.12,
                ease: "easeOut",
              }}
              className="
              group
              relative
              overflow-hidden
              border
              border-[#113247]
              bg-[#081522]
              p-10
              min-h-[330px]
              transition-all
              duration-500
              hover:-translate-y-2
              hover:bg-[#0d2233]
              hover:border-cyan-400/60
              "
            >
              {/* Animated Top Border */}

              <div
                className="
                absolute
                left-0
                top-0
                h-[2px]
                w-0
                bg-gradient-to-r
                from-cyan-400
                via-blue-500
                to-fuchsia-500
                transition-all
                duration-500
                group-hover:w-full
                "
              />

              {/* Glow */}

              <div
                className="
                absolute
                inset-0
                opacity-0
                transition-opacity
                duration-500
                group-hover:opacity-100
                bg-cyan-400/5
                pointer-events-none
                "
              />

              {/* Icon */}

              <Icon
                size={30}
                className="
                relative
                z-10
                text-gray-500
                group-hover:text-cyan-400
                transition-colors
                duration-300
                "
              />

              {/* Heading */}

              <h3
                className="
                relative
                z-10
                mt-8
                text-lg
                tracking-[0.15em]
                text-white
                transition-colors
                duration-300
                group-hover:text-cyan-400
                "
              >
                {service.title}
              </h3>

              {/* Description */}

              <p
                className="
                relative
                z-10
                mt-6
                text-gray-400
                leading-8
                "
              >
                {service.desc}
              </p>

              {/* Tech */}

          <p
            className="
            relative
            z-10
            mt-8
            text-[11px]
            tracking-[0.18em]
            text-cyan-400
            "
          >
            {service.tech}
          </p>
            </motion.div>
          );
        })}
        </div>
      </div>
    </section>
  );
}