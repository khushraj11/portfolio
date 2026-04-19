"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { FaGithub, FaLinkedin } from "react-icons/fa";

export default function Hero() {
  return (
    <section className="text-center pt-40 mb-20">

      {/* Image with glow */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex justify-center mb-6 relative"
      >
        {/* Glow */}
        <div className="absolute w-40 h-40 bg-purple-500 blur-[80px] opacity-30 rounded-full"></div>

        <Image
          src="/images/gitika.jpeg"
          alt="Gitika"
          width={140}
          height={140}
          className="rounded-full border-4 border-white/20 shadow-xl hover:scale-105 transition duration-300"
        />
      </motion.div>

      {/* Name */}
      <h1 className="text-5xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 text-transparent bg-clip-text">
        Gitika Gagri
      </h1>

      {/* Subtitle */}
      <p className="text-gray-400 mt-4">
        Full Stack Developer | Creative Thinker
      </p>

      {/* Buttons */}
      <div className="mt-6 flex justify-center gap-4">

        {/* ✅ WORKING BUTTON */}
        <a
          href="#projects"
          className="bg-white text-black px-6 py-2 rounded-lg font-medium hover:scale-105 hover:shadow-lg transition"
        >
          View Work
        </a>

        <a
          href="#contact"
          className="border border-white/30 px-6 py-2 rounded-lg hover:bg-white hover:text-black transition"
        >
          Contact
        </a>

      </div>

      {/* Social Icons */}
      <div className="flex justify-center gap-6 mt-6 text-2xl text-gray-400">
        <a href="#" className="hover:text-white hover:scale-125 transition">
          <FaGithub />
        </a>

        <a href="#" className="hover:text-white hover:scale-125 transition">
          <FaLinkedin />
        </a>
      </div>

    </section>
  );
}