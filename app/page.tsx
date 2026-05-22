// app/page.tsx
"use client";
import { Gavel, FileText, CheckSquare, User } from "lucide-react";
import FloatingCard from "@/components/FloatingCard";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-[#F7F8FD] overflow-hidden flex items-center justify-center py-12">
      {/* Blurred shapes behind */}
      <div className="absolute left-0 top-10 w-[450px] h-[200px] rounded-full bg-blue-200 opacity-40 blur-2xl" />
      <div className="absolute right-0 top-40 w-[350px] h-[170px] rounded-full bg-blue-100 opacity-30 blur-2xl" />

      {/* Content container */}
      <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-6xl items-center">
        {/* Left: Text */}
        <section className="space-y-4">
          <h1 className="text-4xl md:text-5xl font-sans font-normal text-gray-700 leading-tight">
            A single platform to <br />
            <span className="font-bold text-legal-dark">manage</span> every part
            of your <br />{" "}
            <span className="text-legal-orange font-bold">legal work</span>
          </h1>
          <p className="text-blue-900/70 text-base max-w-md">
            Track matters, coordinate schedules, manage clients, centralize
            documents, and handle communication – all in one system.
          </p>
        </section>

        {/* Right: Floating Pills */}
        <section className="relative h-[380px]">
          {/* Animate the cards with framer-motion for bonus */}
          <motion.div
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.5 }}
            className="absolute top-58 left-28 rotate-[15deg]"
          >
            <FloatingCard
              color="blue"
              icon={<FileText size={28} />}
              label="Billing"
              // className="w-[180px]"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.55 }}
            className="absolute left-[-180px] top-[390px] -rotate-[10deg]"
          >
            <FloatingCard
              color="orange"
              icon={<Gavel size={28} />}
              label="Matters"
              className="w-[190px]"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.55 }}
            className="absolute right-7 top-[441px] rotate-[-10deg]"
          >
            <FloatingCard
              color="dark"
              icon={<FileText size={28} />}
              label="Documents"
              className="w-[200px]"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 60, x: 10 }}
            animate={{ opacity: 1, y: 0, x: 0 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="absolute left-1 top-[445px] -rotate-[0deg]"
          >
            <FloatingCard
              color="dark"
              icon={<CheckSquare size={28} />}
              label="Tasks"
              className="w-[180px]"
            />
          </motion.div>
          {/* John Doe Portal Card (unique, light, avatar, more text): */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.75, duration: 0.55 }}
            className="absolute left-[100px] top-[325px] -rotate-[-4deg] w-[304px]"
          >
            <FloatingCard color="light" icon={<User size={28} />}>
              <div className="flex items-center gap-2">
                <img
                  src="https://randomuser.me/api/portraits/men/22.jpg"
                  alt=""
                  className="w-8 h-8 rounded-full border"
                />
                <div>
                  <span className="block font-bold">John Doe - Portal</span>
                  <span className="block text-xs text-gray-500">
                    "Hey! Could you please review a document?"
                  </span>
                </div>
              </div>
            </FloatingCard>
          </motion.div>
        </section>
      </div>
      {/* Mobile: Stack or hide floater pills for clarity */}
      <style jsx>{`
        @media (max-width: 768px) {
          section.relative {
            min-height: 180px !important;
          }
          section.relative > div {
            position: static !important;
            margin-bottom: 1.5rem !important;
          }
        }
      `}</style>
    </main>
  );
}
