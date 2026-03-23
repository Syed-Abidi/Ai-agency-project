import React from "react";
import assets from "../../assets/assets";
import { motion } from "motion/react";
const Footer = ({ theme }) => {
  return (
    // Added 'text-gray-900' for light and 'dark:text-white' for dark mode inheritance
    <div className="bg-slate-50 dark:bg-gray-900 pt-10 sm:pt-10 mt-20 sm:mt-40 px-4 sm:px-10 lg:px-24 xl:px-40 text-gray-900 dark:text-white">
      {/* footer top */}
      <div className="flex justify-between lg:items-center max-lg:flex-col gap-10">
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <img
            src={theme === "dark" ? assets.logo_dark : assets.logo}
            className="w-32 sm:w-44"
            alt="Logo"
          />

          <p className="max-w-md mt-5 text-gray-600 dark:text-gray-400">
            From strategy to execution, we craft digital solutions that move
            your business forward.
          </p>

          {/* FIX FOR LINKS: Explicitly set text colors */}
          <ul className="flex flex-wrap gap-5 mt-8 text-sm font-medium text-gray-800 dark:text-gray-200">
            <li>
              <a className="hover:text-primary transition-colors" href="#hero">
                Home
              </a>
            </li>
            <li>
              <a
                className="hover:text-primary transition-colors"
                href="#services"
              >
                Services
              </a>
            </li>
            <li>
              <a
                className="hover:text-primary transition-colors"
                href="#our-work"
              >
                Our Work
              </a>
            </li>
            <li>
              <a
                className="hover:text-primary transition-colors"
                href="#contact-us"
              >
                Contact Us
              </a>
            </li>
          </ul>
        </motion.div>
      </div>

      <div className="border-t border-gray-200 dark:border-gray-800 mt-12 py-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
        <p>© 2026 Your Agency Name. All rights reserved.</p>
      </div>
    </div>
  );
};

export default Footer;
