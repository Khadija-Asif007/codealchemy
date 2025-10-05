"use client";
import { motion } from "framer-motion";
import Image from "next/image";

export default function HomePage() {
  return (
    <section className="text-center space-y-6">
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-5xl font-bold text-violet-400"
      >
        Welcome to CodeAlchemy ✨
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.8 }}
        className="text-gray-300 max-w-2xl mx-auto"
      >
        Discover coding wisdom, magical quotes, and powerful “spells” —  
        code snippets to boost your creativity.
      </motion.p>

      <motion.div
        initial={{ scale: 0.8 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.7, duration: 0.6 }}
        className="flex justify-center mt-8"
      >
        <Image
          src="/hero.jpg"
          alt="Magical code workspace"
          width={600}
          height={400}
          className="rounded-2xl shadow-lg shadow-violet-900/40"
        />
      </motion.div>
    </section>
  );
}
