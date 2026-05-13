import { assets, workData } from "@/assets/assets";
import Image from "next/image";
import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

const Work = ({ isDarkMode }) => {
  const [hovered, setHovered] = useState(null);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      id="work"
      className="w-full px-[12%] py-16 scroll-mt-20"
    >
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.5 }}
        className="flex flex-col items-center gap-2 mb-3"
      >
        <span className="inline-block px-3 py-1 rounded-full border border-fuchsia-200 dark:border-fuchsia-800 bg-fuchsia-50 dark:bg-fuchsia-950/40 text-fuchsia-600 dark:text-fuchsia-400 text-xs font-outfit tracking-widest uppercase">
          My Portfolio
        </span>
        <h2 className="text-center text-4xl sm:text-5xl font-ovo">
          Latest Work
        </h2>
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.5 }}
        className="text-center max-w-xl mx-auto mt-4 mb-14 font-outfit text-gray-500 dark:text-gray-400 text-sm sm:text-base leading-relaxed"
      >
        A curated collection of projects showcasing my expertise across
        full-stack development — from responsive front-ends to scalable backend
        systems.
      </motion.p>

      {/* Project grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 my-5">
        {workData.map((project, index) => {
          const Wrapper = project.link ? motion.a : motion.div;
          const wrapperProps = project.link
            ? {
                href: project.link,
                target: "_blank",
                rel: "noreferrer",
                "aria-label": `Open ${project.title}`,
              }
            : {};

          return (
            <Wrapper
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * index, duration: 0.5 }}
              onHoverStart={() => setHovered(index)}
              onHoverEnd={() => setHovered(null)}
              {...wrapperProps}
              className="group relative aspect-video rounded-2xl overflow-hidden cursor-pointer shadow-sm hover:shadow-xl hover:shadow-black/20 dark:hover:shadow-black/40 transition-shadow duration-300"
            >
              {/* Image frame: use contain so the full image stays visible */}
              <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-white to-slate-100 dark:from-[#0f1218] dark:via-[#111827] dark:to-[#0b0f15]" />
              <div className="absolute inset-1 rounded-xl bg-white/70 dark:bg-white/5 border border-white/60 dark:border-white/10 shadow-inner" />
              <div className="absolute inset-2 rounded-xl overflow-hidden">
                <Image
                  src={project.bgImage}
                  alt={project.title}
                  fill
                  sizes="(max-width: 768px) 90vw, (max-width: 1200px) 45vw, 33vw"
                  className="object-cover"
                />
              </div>
              {/* Overlay on hover */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-500" />

              {/* Card info — slides up on hover */}
              <motion.div
                className="absolute bottom-0 left-0 right-0 mx-4 mb-4"
                initial={{ y: 0 }}
                animate={{ y: hovered === index ? -4 : 0 }}
                transition={{ duration: 0.3 }}
              >
                <div className="bg-white/95 dark:bg-darkHover/95 backdrop-blur-md rounded-xl px-4 py-3.5 flex items-center justify-between shadow-lg border border-white/60 dark:border-white/10">
                  <div className="flex-1 min-w-0">
                    <h2 className="font-ovo text-sm font-semibold text-gray-900 dark:text-white truncate">
                      {project.title}
                    </h2>
                    <p className="text-xs font-outfit text-gray-500 dark:text-gray-400 mt-0.5 truncate">
                      {project.description}
                    </p>
                  </div>
                  <motion.div
                    animate={
                      hovered === index
                        ? { scale: 1.1, rotate: -45 }
                        : { scale: 1, rotate: 0 }
                    }
                    transition={{ duration: 0.25 }}
                    className="ml-3 w-9 h-9 flex-shrink-0 rounded-full border border-gray-200 dark:border-white/20 bg-white dark:bg-darkHover flex items-center justify-center shadow-sm group-hover:bg-black group-hover:border-black dark:group-hover:bg-white transition-colors duration-300"
                  >
                    <Image
                      src={assets.send_icon}
                      alt="open"
                      className="w-4 group-hover:invert dark:group-hover:invert-0 transition"
                    />
                  </motion.div>
                </div>
              </motion.div>
            </Wrapper>
          );
        })}
      </div>

      {/* Show more */}
      <div className="flex justify-center mt-12">
        <motion.a
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          whileHover={{ y: -2 }}
          href="https://github.com/SithijaSankalpa"
          target="_blank"
          rel="noreferrer"
          className="group flex items-center gap-2.5 px-8 py-3 rounded-full border border-gray-300 dark:border-white/20 font-outfit text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-900 hover:text-white hover:border-gray-900 dark:hover:bg-white dark:hover:text-gray-900 transition-all duration-300"
        >
          View all projects
          <Image
            src={
              isDarkMode
                ? assets.right_arrow_bold_dark
                : assets.right_arrow_bold
            }
            alt=""
            className="w-4 group-hover:invert dark:group-hover:invert transition"
          />
        </motion.a>
      </div>
    </motion.div>
  );
};

export default Work;
