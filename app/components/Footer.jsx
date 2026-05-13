import { assets } from "@/assets/assets";
import Image from "next/image";
import React from "react";

const Footer = ({ isDarkMode }) => {
  return (
    <footer className="relative mt-10 border-t border-gray-100 dark:border-white/5 bg-white/60 dark:bg-darkTheme/80 backdrop-blur">
      {/* Subtle top gradient line */}
      <div className="absolute top-0 left-[10%] right-[10%] h-px bg-gradient-to-r from-transparent via-violet-300 dark:via-violet-700 to-transparent opacity-60" />

      <div className="px-[10%] pt-12 pb-6">
        {/* Top section */}
        <div className="flex flex-col sm:flex-row items-center sm:items-start justify-between gap-8 mb-10">
          {/* Logo + tagline */}
          <div className="flex flex-col items-center sm:items-start gap-3">
            <Image
              src={isDarkMode ? assets.logo_dark : assets.logo}
              alt="Sithija Sankalpa"
              className="w-32"
            />
            <p className="text-xs font-outfit text-gray-400 dark:text-gray-500 max-w-xs text-center sm:text-left leading-relaxed">
              Building scalable, business-aligned software solutions with clean
              code and thoughtful design.
            </p>
          </div>

          {/* Quick links */}
          <div className="flex flex-col items-center sm:items-end gap-3">
            <h4 className="text-xs font-outfit font-semibold tracking-widest uppercase text-gray-400 dark:text-gray-500">
              Quick Links
            </h4>
            <nav className="flex flex-wrap justify-center sm:justify-end gap-x-6 gap-y-1">
              {["#about", "#services", "#work", "#contact"].map((href) => (
                <a
                  key={href}
                  href={href}
                  className="text-sm font-outfit text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors capitalize"
                >
                  {href.replace("#", "")}
                </a>
              ))}
            </nav>
          </div>
        </div>

        {/* Email row */}
        <div className="flex justify-center mb-8">
          <a
            href="mailto:sithija.geeganage@gmail.com"
            className="group inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full border border-gray-200 dark:border-white/10 bg-gray-50/80 dark:bg-white/5 hover:border-violet-300 dark:hover:border-violet-600 hover:bg-violet-50 dark:hover:bg-violet-900/20 transition-all duration-300"
          >
            <Image
              src={isDarkMode ? assets.mail_icon_dark : assets.mail_icon}
              alt=""
              className="w-4"
            />
            <span className="text-sm font-outfit text-gray-600 dark:text-gray-300 group-hover:text-violet-700 dark:group-hover:text-violet-300 transition-colors">
              sithija.geeganage@gmail.com
            </span>
          </a>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-gray-100 dark:border-white/5 pt-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs font-outfit text-gray-400 dark:text-gray-600">
            © 2026 Sithija Sankalpa. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <a
              target="_blank"
              rel="noreferrer"
              href="https://github.com/SithijaSankalpa"
              className="text-xs font-outfit text-gray-400 dark:text-gray-500 hover:text-gray-900 dark:hover:text-white transition-colors"
            >
              GitHub
            </a>
            <span className="w-px h-3 bg-gray-200 dark:bg-white/10" />
            <a
              target="_blank"
              rel="noreferrer"
              href="https://www.linkedin.com/in/sithija-sankalpa-0537a723b/"
              className="text-xs font-outfit text-gray-400 dark:text-gray-500 hover:text-gray-900 dark:hover:text-white transition-colors"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
