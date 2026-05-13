"use client";

import React from "react";
import { assets, serviceData } from "../../assets/assets";
import Image from "next/image";
import { motion } from "motion/react";

const Services = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      id="services"
      className="w-full px-[12%] py-16 scroll-mt-20"
    >
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.5 }}
        className="flex flex-col items-center gap-2 mb-3"
      >
        <span className="inline-block px-3 py-1 rounded-full border border-indigo-200 dark:border-indigo-800 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 text-xs font-outfit tracking-widest uppercase">
          What I Offer
        </span>
        <h2 className="text-center text-4xl sm:text-5xl font-ovo">
          My Services
        </h2>
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.6 }}
        className="text-center max-w-xl mx-auto mt-4 mb-14 font-outfit text-gray-500 dark:text-gray-400 text-sm sm:text-base leading-relaxed"
      >
        I build modern, scalable digital solutions - clean user interfaces
        paired with efficient backend systems using React, Node.js, and
        cloud-ready architectures.
      </motion.p>

      {/* Cards */}
      <div className="grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-5">
        {serviceData.map(({ icon, title, description, link }, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 * index, duration: 0.5 }}
            whileHover={{ y: -6 }}
            className="group relative rounded-2xl border border-gray-100 dark:border-white/10 bg-white dark:bg-white/5 p-6 shadow-sm hover:shadow-lg hover:shadow-indigo-100/50 dark:hover:shadow-indigo-900/20 hover:border-indigo-200 dark:hover:border-indigo-700/50 transition-all duration-300 overflow-hidden"
          >
            {/* Gradient accent top */}
            <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-violet-400 via-indigo-400 to-sky-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

            {/* Icon */}
            <div className="w-12 h-12 rounded-2xl bg-gray-50 dark:bg-white/10 flex items-center justify-center mb-5 group-hover:bg-indigo-50 dark:group-hover:bg-indigo-900/30 transition-colors duration-300">
              <Image src={icon} alt={title} className="w-7" />
            </div>

            <h3 className="font-ovo text-lg text-gray-800 dark:text-white mb-3">
              {title}
            </h3>
            <p className="font-outfit text-sm leading-relaxed text-gray-500 dark:text-gray-400 mb-5">
              {description}
            </p>

            {/* Subtle bg glow */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 rounded-full bg-indigo-100 dark:bg-indigo-900/20 opacity-0 group-hover:opacity-40 transition-opacity duration-500 blur-2xl" />
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default Services;
