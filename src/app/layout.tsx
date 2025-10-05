import type { ReactNode } from "react";
import "./globals.css";
import Navbar from "../components/navbar";
import Footer from "../components/footer";

export const metadata = {
  title: "CodeAlchemy | Developer Inspiration Hub",
  description: "A magical space for developers to find inspiration and code spells ✨",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-gradient-to-b from-[#0a0a0f] to-[#111122] text-gray-100">
        <Navbar />
        <main className="flex-1 container mx-auto px-6 py-10">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
