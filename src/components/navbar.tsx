"use client";
import Link from "next/link";
import { motion } from "framer-motion";

export default function Navbar() {
  return (
    <motion.nav
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="flex justify-between items-center px-8 py-5 bg-[#111122]/70 backdrop-blur-md sticky top-0 z-50 border-b border-violet-800"
    >
      <h1 className="text-2xl font-bold text-violet-400 tracking-wide">
        ✨ CodeAlchemy
      </h1>
      <div className="space-x-6">
        <Link href="/" className="hover:text-violet-400 transition">
          Home
        </Link>
        <Link href="/quotes" className="hover:text-violet-400 transition">
          Quotes
        </Link>
        <Link href="/spells" className="hover:text-violet-400 transition">
          Spells
        </Link>
        <Link href="/about" className="hover:text-violet-400 transition">
          About
        </Link>
      </div>
    </motion.nav>
  );
}
