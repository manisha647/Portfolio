import Image from "next/image";

export default function About() {
  return (
    <section
      id="about"
      className="
      min-h-screen
      flex
      items-center
      border-t
      border-[#113247]
      "
    >
      <div
        className="
        max-w-7xl
        mx-auto
        px-10
        py-24
        w-full
        "
      >
        {/* Heading */}

        <p className="text-cyan-400 tracking-[0.3em] mb-6">
          01 / ABOUT
        </p>

        <h2 className="text-7xl font-black leading-none">
          THE
        </h2>

        <h2
          className="
          text-7xl
          font-black
          mb-16
          bg-gradient-to-r
          from-cyan-400
          via-blue-500
          to-purple-500
          bg-clip-text
          text-transparent
          "
        >
          Developer
        </h2>

        <div
          className="
          grid
          lg:grid-cols-[0.9fr_1.1fr]
          gap-12
          items-start
          "
        >
          {/* Image */}

          <div
            className="
              relative
              overflow-hidden
              rounded-2xl
              border
              border-[#113247]
              bg-[#081622]
            "
          >
          <Image
          src="/about-image.png"
          alt="Manisha Kumari"
          width={700}
          height={500}
          className="
            rounded-2xl
            border
            border-[#113247]
            object-cover
            w-full
            h-auto
          "
        />
        <div
  className="
    absolute
    inset-0
    bg-gradient-to-t
    from-[#071521]/80
    via-transparent
    to-transparent
  "
/>

<div
  className="
    absolute
    bottom-4
    left-4
    text-xs
    tracking-[0.25em]
    text-cyan-400
  "
>
  MANISHA_PROFILE
</div>

          </div>

          {/* Content */}

          <div className="max-w-[700px]">

            <p className="text-xl leading-10 text-gray-200">
I'm Manisha Kumari, a Computer Science student at IGDTUW with a strong passion for Artificial Intelligence, Machine Learning, and Full Stack Development. I enjoy transforming ideas into impactful products that solve real-world problems.
My journey includes building AI-powered systems, participating in national hackathons, and exploring cutting-edge technologies ranging from Deep Learning to scalable web applications.            </p>

            <p className="mt-8 text-gray-400 text-lg leading-9">
            I'm Passionate about problem-solving and eager to collaborate on projects.
            Looking for opportunities to apply my skills in a real-world setting.
            </p>

            {/* Stats */}

            <div
            className="
            mt-16
            grid
            grid-cols-4
            border-t
            border-[#113247]
            pt-8
            "
          >
          <div className="border-l border-[#113247] pl-6">
            <h3 className="text-5xl font-black text-cyan-400">
              5+
            </h3>

            <p className="tracking-[0.2em] text-sm mt-2">
              HACKATHON FINALS
            </p>
          </div>

          <div className="border-l border-[#113247] pl-6">
            <h3 className="text-5xl font-black text-cyan-400">
              10+
            </h3>

            <p className="tracking-[0.2em] text-sm mt-2">
              PROJECTS
            </p>
          </div>

          <div className="border-l border-[#113247] pl-6">
            <h3 className="text-5xl font-black text-cyan-400">
              15+
            </h3>

            <p className="tracking-[0.2em] text-sm mt-2">
              TOOLS USED
            </p>
          </div>

          <div className="border-l border-[#113247] pl-6">
            <h3 className="text-5xl font-black text-cyan-400">
              2+
            </h3>

            <p className="tracking-[0.2em] text-sm mt-2">
              YEARS CODING
            </p>
          </div>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
}