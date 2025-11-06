import React from "react";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

const Footer = () => {
  return (
    <footer
      className="bg-gray-900 text-gray-300 py-10 px-6 md:px-28"
      id="contact"
    >
      <div className=" grid grid-cols-1 md:grid-cols-2 gap-8 items-center text-center md:text-left">
        {/* Brand / Name */}
        <div>
          <h2 className="text-2xl font-bold text-yellow-400 mb-2">
            Fazal Sultan
          </h2>
          <p className="text-[18px] text-gray-400 dark:text-white">
            Frontend Developer crafting interactive and seamless digital
            experiences using React, Next.js, and Firebase.
          </p>
        </div>

        {/* Social Links */}
        <div className="flex justify-center md:justify-end gap-6 text-xl">
          <a
            href="https://github.com/FazalSultan"
            target="_blank"
            rel="noreferrer"
            className="hover:text-yellow-400 transition-colors"
          >
            <FaGithub />
          </a>
          <a
            href="https://linkedin.com/in/fazal-sultan"
            target="_blank"
            rel="noreferrer"
            className="hover:text-yellow-400 transition-colors"
          >
            <FaLinkedin />
          </a>
          <a
            href="mailto:fazalsultan001@gmail.com"
            className="hover:text-yellow-400 transition-colors"
          >
            <FaEnvelope />
          </a>
        </div>
      </div>

      {/* Bottom Line */}
      <div className="border-t border-gray-700 mt-10 pt-6 text-center text-[18px] text-gray-400 dark:text-white">
        © {new Date().getFullYear()} Fazal Sultan. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
