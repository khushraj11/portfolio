"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <motion.section
      id="about"
      className="mt-20 text-center"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
    >
      <h2 className="text-3xl font-bold">About Me</h2>

      <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
        I am Gitika Gagri, a passionate developer who enjoys building modern web applications and solving real-world problems.
      </p>
    </motion.section>
  );
}