import { assets } from "@/assets/assets";
import Image from "next/image";
import React from "react";
import { motion } from "motion/react";

const Header = () => {
  return (
    <div className="relative w-full min-h-screen flex items-center justify-center overflow-hidden">
      {/* Subtle animated grid bg */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#8882_1px,transparent_1px),linear-gradient(to_bottom,#8882_1px,transparent_1px)] bg-[size:56px_56px] dark:bg-[linear-gradient(to_right,#ffffff0d_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0d_1px,transparent_1px)]" />
        {/* Soft radial glow — light */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-purple-100/60 blur-3xl dark:bg-purple-900/20" />
      </div>

      <div className="w-11/12 max-w-3xl text-center mx-auto flex flex-col items-center gap-5 pt-28 pb-16">
        {/* Avatar with glowing ring */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, type: "spring", stiffness: 120 }}
          className="relative"
        >
          <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-violet-400 via-fuchsia-300 to-indigo-400 blur-md opacity-60 dark:opacity-40 scale-110" />
          <Image
            src={assets.profile_img}
            alt="Sithija Sankalpa"
            className="relative rounded-full w-32 border-2 border-white/60 dark:border-white/20 shadow-xl"
          />
        </motion.div>

        {/* Greeting */}
        <motion.p
          initial={{ y: -16, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.35 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gray-200 dark:border-white/15 bg-white/70 dark:bg-white/5 backdrop-blur text-sm font-outfit text-gray-600 dark:text-gray-300 shadow-sm"
        >
          <span>Hi, I&apos;m Sithija</span>
          <Image src={assets.hand_icon} alt="" className="w-5 inline" />
        </motion.p>

        {/* Headline */}
        <motion.h1
          initial={{ y: -24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="text-4xl sm:text-6xl lg:text-[66px] font-ovo leading-[1.1] tracking-tight"
        >
          Aspiring{" "}
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-violet-600 to-indigo-500 dark:from-violet-400 dark:to-indigo-300">
            Software Engineer
          </span>
          <br />& Full-Stack Developer
        </motion.h1>

        {/* Sub-copy */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="max-w-xl text-gray-500 dark:text-gray-400 font-outfit text-base sm:text-lg leading-relaxed"
        >
          Software Engineering undergraduate with ERP exposure and full-stack
          experience building modern, scalable solutions with React, Node.js,
          and REST APIs.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.95 }}
          className="flex flex-col sm:flex-row items-center gap-3 mt-2"
        >
          <a
            href="#contact"
            className="group relative inline-flex items-center gap-2 px-8 py-3 rounded-full bg-gray-900 text-white dark:bg-white dark:text-gray-900 font-outfit font-medium text-sm overflow-hidden shadow-lg hover:shadow-gray-900/30 transition-all duration-300 hover:-translate-y-0.5"
          >
            <span className="relative z-10">Contact Me</span>
            <Image
              src={assets.right_arrow_white}
              alt=""
              className="w-4 relative z-10 dark:invert"
            />
            <span className="absolute inset-0 bg-gradient-to-r from-violet-600 to-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </a>
          <a
            href="/SithijaSankalpa_CV.pdf"
            download
            className="inline-flex items-center gap-2 px-8 py-3 rounded-full border border-gray-300 dark:border-white/20 bg-white/80 dark:bg-white/5 backdrop-blur text-gray-700 dark:text-gray-200 font-outfit font-medium text-sm shadow-sm hover:border-gray-400 dark:hover:border-white/40 hover:bg-white dark:hover:bg-white/10 transition-all duration-300 hover:-translate-y-0.5"
          >
            My Resume
            <Image
              src={assets.download_icon}
              alt=""
              className="w-4 dark:invert"
            />
          </a>
        </motion.div>

        {/* Scroll hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 0.6 }}
          className="mt-8 flex flex-col items-center gap-1.5"
        >
          <span className="text-xs font-outfit text-gray-400 dark:text-gray-500 tracking-widest uppercase">
            Scroll
          </span>
          <div className="w-px h-10 bg-gradient-to-b from-gray-300 to-transparent dark:from-white/20" />
        </motion.div>
      </div>
    </div>
  );
};

export default Header;
