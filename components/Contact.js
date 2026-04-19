"use client";

import { motion } from "framer-motion";

export default function Contact() {
  return (
    <motion.section
      id="contact"
      className="mt-20 text-center"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
    >
      <h2 className="text-3xl font-bold">Contact</h2>

      <p className="text-gray-400 mt-4">
        Feel free to reach out for collaborations or opportunities.
      </p>

      <button className="mt-4 border px-5 py-2 rounded-lg hover:bg-white hover:text-black transition">
        Email Me
      </button>
    </motion.section>
  );
}