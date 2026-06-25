"use client";
import Image from "next/image";
import { TypeAnimation } from "react-type-animation";
import {
  FaGithub,
  FaLinkedinIn,
  FaInstagram,
} from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import { ChevronDown } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="home"
      className="
      min-h-screen
      flex
      items-center
      pt-20
      "
    >
      <div
        className="
        max-w-7xl
        mx-auto
        w-full
        px-10
        grid
        lg:grid-cols-2
        gap-16
        items-center
        "
      >
        {/* Left */}

        <div>

          <p className="text-3xl mb-4 text-gray-200">
            Hello, It's Me
          </p>

          <h1 className="text-7xl lg:text-8xl font-black">
            Manisha Kumari
          </h1>

<div className="mt-4 flex items-center flex-wrap gap-3">

  <span className="text-3xl md:text-4xl text-white">
    And I'm a
  </span>

  <TypeAnimation
  sequence={[
    "Web Developer",
    2000,
    "ML Engineer",
    2000,
  ]}
  wrapper="span"
  speed={50}
  repeat={Infinity}
  className="
    text-3xl
    md:text-4xl
    font-bold
    bg-gradient-to-r
    from-cyan-400
    via-blue-400
    to-purple-500
    bg-clip-text
    text-transparent
  "
/>

</div>

          <p
            className="
            mt-8
            max-w-xl
            text-gray-400
            text-lg
            leading-8
            "
          >
          I'm a developer with extensive experience for over 2 years.
          <br/>
          My expertise is in AI/ML, full-stack web development, Python programming,
          and data science — building applications that are both powerful and elegant.
          </p>

          {/* Socials */}

          <div className="flex gap-5 mt-10">

            <a
              href="https://github.com/manisha647"
              className="
              w-14 h-14
              rounded-full
              border
              border-cyan-400
              flex
              items-center
              justify-center
              hover:bg-cyan-400
              hover:text-black
              transition
              "
            >
              <FaGithub />
            </a>

            <a
              href="https://www.linkedin.com/in/manisha0108"
              className="
              w-14 h-14
              rounded-full
              border
              border-cyan-400
              flex
              items-center
              justify-center
              hover:bg-cyan-400
              hover:text-black
              transition
              "
            >
              <FaLinkedinIn />
            </a>

            <a
              href="https://www.instagram.com/manishaa_0108?igsh=MW11b3I1NjF1bWxzZg=="
              className="
              w-14 h-14
              rounded-full
              border
              border-cyan-400
              flex
              items-center
              justify-center
              hover:bg-cyan-400
              hover:text-black
              transition
              "
            >
              <FaInstagram />
            </a>

              <a
            href="https://leetcode.com/u/Manisha_kumari0108/"
            target="_blank"
            rel="noopener noreferrer"
            className="
              w-14 h-14
              rounded-full
              border border-cyan-400
              flex items-center justify-center
              hover:bg-cyan-400
              hover:text-black
              transition-all duration-300
            "
  >
    <SiLeetcode />
  </a>

          </div>

          {/* Button */}

          <a
            href="#about"
            className="
            inline-flex
            mt-10
            px-8
            py-4
            rounded-full
            border
            border-cyan-400
            text-cyan-400
            hover:bg-cyan-400
            hover:text-black
            transition-all
            duration-300
            "
          >
            More About Me
          </a>

        </div>

        {/* Right */}

        <div className="flex justify-center">

          <div
            className="
            p-[4px]
            rounded-full
            bg-gradient-to-r
            from-cyan-400
            via-blue-500
            to-purple-500
            shadow-[0_0_80px_rgba(0,229,255,0.35)]
            "
          >
            <Image
              src="/profile.jpeg"
              alt="Profile"
              width={500}
              height={500}
              className="rounded-full"
            />
          </div>

        </div>
      </div>
      <a
  href="#about"
  className="
  absolute
  bottom-8
  left-1/2
  -translate-x-1/2
  flex
  flex-col
  items-center
  text-cyan-400
  "
>
  <span
    className="
    text-xs
    tracking-[0.35em]
    mb-2
    text-gray-400
    "
  >
    SCROLL
  </span>

  <ChevronDown
    size={22}
    className="animate-bounce"
  />
</a>
    </section>
  );
}