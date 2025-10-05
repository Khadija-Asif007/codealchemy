"use client";
import { motion } from "framer-motion";

const quotes = [
  "Code is like humor. When you have to explain it, it’s bad.",
  "Programs must be written for people to read, and only incidentally for machines to execute.",
  "Talk is cheap. Show me the code.",
  "First, solve the problem. Then, write the code.",
];

export default function QuotesPage() {
  return (
    <div>
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-3xl font-semibold text-violet-400 mb-6 text-center"
      >
        Developer Quotes 💭
      </motion.h2>

      <div className="grid md:grid-cols-2 gap-6">
        {quotes.map((quote, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.2 }}
            className="p-5 bg-[#1a1a2e] rounded-xl border border-violet-800 shadow-md"
          >
            <p className="text-gray-200 italic">“{quote}”</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
