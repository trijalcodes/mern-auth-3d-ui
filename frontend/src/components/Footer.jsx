import React from "react";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";

export default function Footer() {
  return (
    <motion.footer 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="fixed bottom-4 left-1/2 -translate-x-1/2 px-6 py-3 
                 bg-white/10 backdrop-blur-xl rounded-xl border border-white/20 
                 text-white flex items-center gap-4 shadow-lg z-50"
    >
      <span className="text-sm font-medium opacity-90">
        Developed by <span className="font-semibold">Trijal Shukla</span>
      </span>

      <div className="flex items-center gap-3 text-lg">

        <a
          href="https://github.com/trijalcodes"
          target="_blank"
          className="hover:text-indigo-300 transition"
        >
          <FaGithub />
        </a>

        <a
          href="https://www.linkedin.com/in/trijalshukla"
          target="_blank"
          className="hover:text-indigo-300 transition"
        >
          <FaLinkedin />
        </a>

        <a
          href="https://instagram.com/trijxl"
          target="_blank"
          className="hover:text-pink-400 transition"
        >
          <FaInstagram />
        </a>

      </div>
    </motion.footer>
  );
}
