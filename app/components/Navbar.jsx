"use client";

import Image from "next/image";
import { assets } from "../../assets/assets";
import { useEffect, useRef, useState } from "react";

const NAV_LINKS = [
  { label: "Home", href: "#top" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "My Work", href: "#work" },
  { label: "Contact", href: "#contact" },
];

const Navbar = ({ isDarkMode, setIsDarkMode }) => {
  const [isScroll, setIsScroll] = useState(false);
  const [activeSection, setActiveSection] = useState("top");
  const sideMenuRef = useRef();

  const openMenu = () => {
    sideMenuRef.current.style.transform = "translateX(-16rem)";
  };
  const closeMenu = () => {
    sideMenuRef.current.style.transform = "translateX(16rem)";
  };

  useEffect(() => {
    const onScroll = () => setIsScroll(scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight active nav item based on scroll position
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id || "top");
        });
      },
      { threshold: 0.4 },
    );
    document
      .querySelectorAll("section[id], div[id]")
      .forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* Background decoration */}
      <div className="fixed top-0 right-0 w-11/12 -z-10 translate-y-[-80%] dark:hidden">
        <Image src={assets.header_bg_color} alt="" className="w-full" />
      </div>

      <nav
        className={`w-full fixed px-5 lg:px-8 xl:px-[8%] py-3.5 flex items-center justify-between z-50 transition-all duration-300
          ${
            isScroll
              ? "bg-white/80 shadow-sm backdrop-blur-xl dark:bg-darkTheme/90 dark:shadow-white/5"
              : "bg-transparent"
          }`}
      >
        {/* Logo */}
        <a href="#top" className="flex-shrink-0">
          <Image
            src={isDarkMode ? assets.logo_dark : assets.logo}
            alt="Sithija"
            className="w-32 cursor-pointer"
          />
        </a>

        {/* Desktop nav */}
        <ul
          className={`hidden md:flex items-center gap-1 rounded-full px-3 py-2 transition-all duration-300
            ${
              isScroll
                ? ""
                : "bg-white/60 shadow-sm backdrop-blur-md absolute left-1/2 -translate-x-1/2 dark:border dark:border-white/10 dark:bg-white/5"
            }`}
        >
          {NAV_LINKS.map(({ label, href }) => {
            const sectionId = href.replace("#", "") || "top";
            const isActive = activeSection === sectionId;
            return (
              <li key={href}>
                <a
                  href={href}
                  className={`relative px-4 py-1.5 rounded-full text-sm font-outfit transition-all duration-200
                    ${
                      isActive
                        ? "text-gray-900 dark:text-white bg-gray-100/80 dark:bg-white/10"
                        : "text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-50 dark:hover:bg-white/5"
                    }`}
                >
                  {label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right: theme toggle + contact CTA + hamburger */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsDarkMode((prev) => !prev)}
            className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-gray-100 dark:hover:bg-white/10 transition"
            aria-label="Toggle theme"
            suppressHydrationWarning
          >
            <Image
              src={isDarkMode ? assets.sun_icon : assets.moon_icon}
              alt=""
              className="w-5"
            />
          </button>

          <a
            href="#contact"
            className="hidden lg:flex items-center gap-2 px-5 py-2 border border-gray-300 dark:border-white/20 rounded-full text-sm font-outfit text-gray-700 dark:text-gray-200 hover:bg-gray-900 hover:text-white hover:border-gray-900 dark:hover:bg-white dark:hover:text-gray-900 transition-all duration-300"
          >
            Let&apos;s Talk
            <Image
              src={isDarkMode ? assets.arrow_icon_dark : assets.arrow_icon}
              alt=""
              className="w-3 transition group-hover:invert"
            />
          </a>

          <button className="block md:hidden ml-1" onClick={openMenu}>
            <Image
              src={isDarkMode ? assets.menu_white : assets.menu_black}
              alt=""
              className="w-6"
            />
          </button>
        </div>

        {/* Mobile slide-in menu */}
        <ul
          ref={sideMenuRef}
          className="flex md:hidden flex-col gap-2 py-24 px-8 fixed -right-64 top-0 bottom-0 w-64 z-50 h-screen bg-white dark:bg-darkHover shadow-2xl transition-transform duration-500"
        >
          <div
            className="absolute right-5 top-5 cursor-pointer w-9 h-9 flex items-center justify-center rounded-full hover:bg-gray-100 dark:hover:bg-white/10 transition"
            onClick={closeMenu}
            suppressHydrationWarning
          >
            <Image
              src={isDarkMode ? assets.close_white : assets.close_black}
              alt=""
              className="w-4"
            />
          </div>
          {NAV_LINKS.map(({ label, href }) => (
            <li key={href}>
              <a
                className="block px-4 py-2.5 rounded-xl text-sm font-outfit text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-white/5 transition"
                onClick={closeMenu}
                href={href}
              >
                {label}
              </a>
            </li>
          ))}
          <div className="mt-auto pt-6 border-t border-gray-100 dark:border-white/10">
            <a
              href="mailto:kshithijasankalpa1234@gmail.com"
              className="text-xs font-outfit text-gray-400 dark:text-gray-500 break-all"
            >
              kshithijasankalpa1234@gmail.com
            </a>
          </div>
        </ul>
      </nav>
    </>
  );
};

export default Navbar;
