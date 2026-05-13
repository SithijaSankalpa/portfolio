import { assets, infoList, toolsData } from "@/assets/assets";
import Image from "next/image";
import React from "react";
import { motion } from "motion/react";

const About = ({ isDarkMode }) => {
  return (
    <motion.div
      id="about"
      className="w-full px-[12%] py-16 scroll-mt-20"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      {/* Section label */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="flex flex-col items-center gap-2 mb-3"
      >
        <span className="inline-block px-3 py-1 rounded-full border border-violet-200 dark:border-violet-800 bg-violet-50 dark:bg-violet-950/40 text-violet-600 dark:text-violet-400 text-xs font-outfit tracking-widest uppercase">
          Introduction
        </span>
        <h2 className="text-center text-4xl sm:text-5xl font-ovo">About me</h2>
      </motion.div>

      {/* Content */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="flex w-full flex-col lg:flex-row items-center gap-16 my-14"
      >
        {/* Profile image with decorative frame */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative w-64 sm:w-80 flex-shrink-0"
        >
          {/* Decorative offset border */}
          <div className="absolute -inset-3 rounded-3xl border-2 border-dashed border-violet-200 dark:border-violet-800 opacity-60" />
          <div className="absolute -bottom-3 -right-3 w-full h-full rounded-3xl bg-gradient-to-br from-violet-100 to-indigo-100 dark:from-violet-900/30 dark:to-indigo-900/30" />
          <Image
            src={assets.profile_img}
            alt="Sithija Sankalpa"
            className="relative w-full rounded-3xl shadow-xl"
          />
          {/* Floating badge */}
          <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 bg-white dark:bg-darkHover border border-gray-100 dark:border-white/10 rounded-xl px-4 py-2 shadow-lg flex items-center gap-2 whitespace-nowrap">
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs font-outfit text-gray-600 dark:text-gray-300 font-medium">
              Open to opportunities
            </span>
          </div>
        </motion.div>

        {/* Text content */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex-1 mt-6 lg:mt-0"
        >
          <p className="mb-8 max-w-2xl font-outfit text-gray-600 dark:text-gray-300 text-base leading-relaxed">
            I&apos;m a Software Engineering undergraduate with hands-on exposure
            to enterprise-level ERP systems, bringing a strong understanding of
            business workflows, data integrity, access control, and
            system-driven processes. I combine this domain knowledge with
            full-stack experience using React, Node.js, and REST APIs — building
            scalable, business-aligned solutions.
          </p>

          {/* Info cards */}
          <motion.ul
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl"
          >
            {infoList.map(({ icon, iconDark, title, description }, index) => (
              <motion.li
                key={index}
                whileHover={{ y: -4, scale: 1.02 }}
                transition={{ duration: 0.2 }}
                className="group relative rounded-2xl border border-gray-100 dark:border-white/10 bg-white dark:bg-white/5 p-5 shadow-sm hover:shadow-md hover:shadow-violet-100/50 dark:hover:shadow-violet-900/20 hover:border-violet-200 dark:hover:border-violet-700/50 transition-all duration-300"
              >
                {/* Top accent line */}
                <div className="absolute top-0 left-6 right-6 h-px bg-gradient-to-r from-transparent via-violet-300 dark:via-violet-600 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="w-10 h-10 rounded-xl bg-gray-50 dark:bg-white/10 flex items-center justify-center mb-4 group-hover:bg-violet-50 dark:group-hover:bg-violet-900/30 transition-colors duration-300">
                  <Image
                    src={isDarkMode ? iconDark : icon}
                    alt={title}
                    className="w-5 h-5"
                  />
                </div>
                <h3 className="text-sm font-semibold font-outfit text-gray-800 dark:text-white mb-1.5">
                  {title}
                </h3>
                <p className="text-xs leading-relaxed text-gray-500 dark:text-gray-400 font-outfit whitespace-pre-line">
                  {description}
                </p>
              </motion.li>
            ))}
          </motion.ul>

          {/* Tools */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.5 }}
            className="mt-8"
          >
            <h4 className="text-sm font-outfit font-semibold text-gray-500 dark:text-gray-400 tracking-widest uppercase mb-4">
              Tools I use
            </h4>
            <ul className="flex flex-wrap items-center gap-3">
              {toolsData.map((tool, index) => (
                <motion.li
                  key={index}
                  whileHover={{ y: -3, scale: 1.1 }}
                  transition={{ duration: 0.2 }}
                  className="flex items-center justify-center w-11 h-11 border border-gray-200 dark:border-white/15 rounded-xl bg-white dark:bg-white/5 hover:border-violet-300 dark:hover:border-violet-600 hover:shadow-sm hover:shadow-violet-100/50 dark:hover:shadow-violet-900/20 cursor-pointer transition-all duration-200"
                >
                  <Image src={tool} alt="Tool" className="w-6" />
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export default About;
