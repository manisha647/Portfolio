"use client";

import { X, Send } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import emailjs from "@emailjs/browser";

interface Props {
  open: boolean;
  onClose: () => void;
}

export default function ContactModal({
  open,
  onClose,
}: Props) {
  const [loading, setLoading] = useState(false);
const [success, setSuccess] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const sendEmail = async () => {
    if (
      !form.name ||
      !form.email ||
      !form.message
    ) {
      return;
    }

    try {
      setLoading(true);

      await emailjs.send(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
        {
          from_name: form.name,
          from_email: form.email,
          message: form.message,
        },
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!
      );


setSuccess(true);

setForm({
  name: "",
  email: "",
  message: "",
});

setTimeout(() => {
  setSuccess(false);
  onClose();
}, 2200);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Background */}

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="
            fixed
            inset-0
            bg-black/70
            backdrop-blur-md
            z-50
            "
          />

          {/* Modal */}

          <motion.div
            initial={{
  opacity:0,
  scale:0.92,
  y:40,
}}
animate={{
  opacity:1,
  scale:1,
  y:0,
}}
exit={{
  opacity:0,
  scale:0.92,
  y:40,
}}
            transition={{
              duration: 0.3,
            }}
            className="
            fixed
            left-1/2
            top-1/2
            -translate-x-1/2
            -translate-y-1/2
            z-50

            w-[90%]
            max-w-4xl

            rounded-2xl
            border
            border-[#113247]

            bg-[#071521]
            shadow-[0_0_60px_rgba(0,255,255,0.08)]

            p-10
            "
          >

            {/* Header */}

            <div className="flex justify-between items-center mb-12">

              <div className="flex items-center gap-3">

                <div className="w-3 h-3 rounded-full bg-cyan-400" />

                <span className="tracking-[0.25em] text-gray-400">
                  TERMINAL.CONTACT
                </span>

              </div>

              <button onClick={onClose}>
                <X className="text-gray-400" />
              </button>

            </div>

            {/* Name */}

            <div className="mb-10">

              <p className="tracking-[0.2em] text-gray-400 mb-5">
                &gt; YOUR NAME
              </p>

              <input
                value={form.name}
                onChange={(e) =>
                  setForm({
                    ...form,
                    name: e.target.value,
                  })
                }
                placeholder="Enter your name"
className="
w-full
bg-transparent
border-b
border-[#113247]
py-4
text-3xl
text-white
outline-none
transition-all
duration-300
focus:border-cyan-400
placeholder:text-gray-600
"
              />

            </div>

            {/* Email */}

            <div className="mb-10">

              <p className="tracking-[0.2em] text-gray-400 mb-5">
                &gt; YOUR EMAIL
              </p>

              <input
                value={form.email}
                onChange={(e) =>
                  setForm({
                    ...form,
                    email: e.target.value,
                  })
                }
                placeholder="Enter your email"
className="
w-full
bg-transparent
border-b
border-[#113247]
py-4
text-3xl
text-white
outline-none
transition-all
duration-300
focus:border-cyan-400
placeholder:text-gray-600
"
              />

            </div>

            {/* Message */}

            <div>

              <p className="tracking-[0.2em] text-gray-400 mb-5">
                &gt; PROJECT DETAILS
              </p>

              <textarea
                rows={4}
                value={form.message}
                onChange={(e) =>
                  setForm({
                    ...form,
                    message: e.target.value,
                  })
                }
                placeholder="Tell me about your project"
className="
w-full
bg-transparent
border-b
border-[#113247]
py-4
text-3xl
text-white
outline-none
transition-all
duration-300
focus:border-cyan-400
placeholder:text-gray-600
"
              />

            </div>
{success && (
  <motion.div
    initial={{ opacity: 0, y: 15 }}
    animate={{ opacity: 1, y: 0 }}
    className="
    mb-8
    rounded-xl
    border
    border-cyan-400
    bg-cyan-400/10
    p-6
    "
  >
    <h3 className="text-2xl font-bold text-cyan-400">
      ✓ MESSAGE DISPATCHED
    </h3>

    <p className="mt-2 text-gray-300">
      Thank you for reaching out.
      I'll get back to you soon.
    </p>
  </motion.div>
)}
            {/* Button */}

            <button
              onClick={sendEmail}
              disabled={loading}
className="
mt-12
px-10
py-5
rounded-full
bg-cyan-400
text-black
font-semibold
tracking-[0.2em]
flex
items-center
gap-3
transition-all
duration-300
hover:scale-105
hover:shadow-[0_0_30px_rgba(34,211,238,0.35)]
disabled:opacity-60
disabled:cursor-not-allowed
"
            >
              {loading
                ? "SENDING..."
                : "DISPATCH MESSAGE"}

              <Send size={18} />

            </button>

          </motion.div>

        </>
      )}
    </AnimatePresence>
  );
}