"use client";
import { motion } from "framer-motion";

const spells = [
  { name: "Focus Spell", code: "console.log('Stay focused and keep coding!');" },
  { name: "Debug Charm", code: "console.log('Expecto Debugtronum! 🪄');" },
  { name: "Inspiration Brew", code: "setInterval(() => console.log('Create ✨'), 3000);" },
];

export default function SpellsPage() {
  return (
    <section>
      <motion.h2
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="text-3xl font-semibold text-violet-400 mb-6 text-center"
      >
        Code Spells 🧙‍♂️
      </motion.h2>

      <div className="grid md:grid-cols-3 gap-6">
        {spells.map((spell, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.2 }}
            className="p-5 bg-[#1a1a2e] rounded-xl border border-violet-700 shadow-lg"
          >
            <h3 className="text-xl text-violet-300 mb-3">{spell.name}</h3>
            <pre className="text-sm bg-black/40 p-3 rounded text-gray-200 overflow-x-auto">
              {spell.code}
            </pre>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
