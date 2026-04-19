"use client";

import { motion } from "framer-motion";

export default function Projects() {
  return (
    <motion.section
      id="projects"
      className="mt-20 text-center"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
    >
      <h2 className="text-3xl font-bold">Projects</h2>

      <div className="flex justify-center gap-6 mt-8 flex-wrap">

        {/* CARD 1 */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="
            backdrop-blur-lg 
            bg-white/5 
            border border-white/10 
            p-6 
            rounded-2xl 
            w-64 
            shadow-lg
            hover:border-white/30 
            transition
          "
        >
          <h3 className="text-xl font-semibold">Nimbus AI</h3>
          <p className="text-gray-400 mt-2 text-sm">
            Personal AI assistant with voice commands.
          </p>
        </motion.div>

        {/* CARD 2 */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="
            backdrop-blur-lg 
            bg-white/5 
            border border-white/10 
            p-6 
            rounded-2xl 
            w-64 
            shadow-lg
            hover:border-white/30 
            transition
          "
        >
          <h3 className="text-xl font-semibold">Arduino Radar</h3>
          <p className="text-gray-400 mt-2 text-sm">
            Ultrasonic radar system with LCD display.
          </p>
        </motion.div>

      </div>
    </motion.section>
  );
}