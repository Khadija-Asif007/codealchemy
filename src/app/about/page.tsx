"use client";
import { motion } from "framer-motion";

export default function AboutPage() {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="max-w-3xl mx-auto text-center space-y-5"
    >
      <h2 className="text-3xl font-semibold text-violet-400">About CodeAlchemy</h2>
      <p className="text-gray-300">
        CodeAlchemy is a creative space for developers who see code as art.
        Here, logic meets imagination, and every snippet is a spell waiting to
        be cast.
      </p>
      <p className="text-gray-400">
        Built using <strong>Next.js</strong>, <strong>TailwindCSS</strong>, and
        <strong> Framer Motion</strong> — blending technology and creativity into one.
      </p>
    </motion.section>
  );
}
