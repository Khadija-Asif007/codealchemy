"use client";
import { motion } from "framer-motion";

export default function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="text-center py-6 border-t border-violet-800 bg-[#0d0d17]"
    >
      <p className="text-gray-400 text-sm">
        © {new Date().getFullYear()} CodeAlchemy. Crafted with ✨ by Developers.
      </p>
    </motion.footer>
  );
}
