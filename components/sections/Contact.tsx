"use client";

import { useState } from "react";
import ContactModal from "@/components/ContactModal";

export default function Contact() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <section
        id="contact"
        className="
          min-h-screen
          border-t
          border-[#113247]
          flex
          items-center
          relative
          overflow-hidden
        "
      >
        {/* Background Glow */}
        <div
          className="
            absolute
            w-[500px]
            h-[500px]
            rounded-full
            bg-cyan-500/10
            blur-[120px]
            -top-40
            -right-32
            pointer-events-none
          "
        />

        <div className="max-w-7xl mx-auto px-10 w-full relative z-10">
          <p className="text-cyan-400 tracking-[0.3em] mb-6">
            06 / CONTACT
          </p>

          <h2 className="text-7xl md:text-9xl font-black leading-none">
            LET'S
          </h2>

          <h2
            className="
              text-7xl
              md:text-9xl
              font-black
              bg-gradient-to-r
              from-cyan-400
              via-blue-500
              to-purple-500
              bg-clip-text
              text-transparent
            "
          >
            CONNECT
          </h2>

          <p
            className="
              mt-12
              max-w-3xl
              text-xl
              leading-10
              text-gray-400
            "
          >
            Have an exciting idea, AI project, startup opportunity,
            or freelance collaboration in mind?
            <br />
            I'd love to hear about it.
            Let's build something impactful together.
          </p>

          <button
            onClick={() => setOpen(true)}
            className="
              mt-14
              inline-flex
              items-center
              gap-3
              rounded-full
              border
              border-cyan-400
              px-8
              py-4
              text-cyan-400
              tracking-[0.15em]
              transition-all
              duration-300
              hover:bg-cyan-400
              hover:text-black
              hover:shadow-[0_0_30px_rgba(34,211,238,0.35)]
            "
          >
            GET IN TOUCH →
          </button>
        </div>
      </section>

      {/* Contact Popup */}
      <ContactModal
        open={open}
        onClose={() => setOpen(false)}
      />
    </>
  );
}