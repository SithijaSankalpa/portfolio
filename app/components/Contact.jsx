import { assets } from "@/assets/assets";
import Image from "next/image";
import React, { useState } from "react";
import { motion } from "motion/react";

const Contact = () => {
  const [result, setResult] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const onSubmit = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);
    setResult("");

    const formData = new FormData(event.target);
    formData.append("access_key", process.env.NEXT_PUBLIC_WEB3FORMS_KEY);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });
      const data = await response.json();

      if (data.success) {
        setIsSuccess(true);
        setResult("Message sent! I'll get back to you soon.");
        event.target.reset();
      } else {
        setIsSuccess(false);
        setResult(data.message || "Something went wrong. Please try again.");
      }
    } catch {
      setIsSuccess(false);
      setResult("Network error. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      id="contact"
      className="relative w-full px-6 sm:px-[12%] py-16 scroll-mt-20 overflow-hidden"
    >
      {/* Background illustration */}
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div className="absolute bottom-0 left-0 right-0 h-2/3 bg-[url('/footer-bg-color.png')] bg-no-repeat bg-center bg-contain dark:hidden opacity-60" />
        <div className="absolute left-1/2 bottom-0 -translate-x-1/2 w-[500px] h-[300px] bg-violet-100/40 dark:bg-violet-900/10 blur-3xl rounded-full" />
      </div>

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.5 }}
        className="flex flex-col items-center gap-2 mb-3"
      >
        <span className="inline-block px-3 py-1 rounded-full border border-emerald-200 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 text-xs font-outfit tracking-widest uppercase">
          Connect with me
        </span>
        <h2 className="text-center text-4xl sm:text-5xl font-ovo">
          Get in touch
        </h2>
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.5 }}
        className="text-center max-w-md mx-auto mt-4 mb-12 font-outfit text-gray-500 dark:text-gray-400 text-sm sm:text-base leading-relaxed"
      >
        Have a project in mind or want to discuss opportunities? Drop me a
        message — I&apos;d love to connect.
      </motion.p>

      {/* Form */}
      <motion.form
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.6 }}
        onSubmit={onSubmit}
        className="max-w-xl mx-auto w-full"
      >
        {/* Name & Email row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
          <div className="relative">
            <label className="block text-xs font-outfit font-medium text-gray-500 dark:text-gray-400 mb-1.5 ml-1">
              Your Name
            </label>
            <input
              type="text"
              placeholder="John Doe"
              required
              name="name"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/5 text-gray-800 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-600 font-outfit text-sm outline-none focus:border-violet-400 dark:focus:border-violet-500 focus:ring-2 focus:ring-violet-100 dark:focus:ring-violet-900/30 transition-all duration-200"
            />
          </div>
          <div className="relative">
            <label className="block text-xs font-outfit font-medium text-gray-500 dark:text-gray-400 mb-1.5 ml-1">
              Email Address
            </label>
            <input
              type="email"
              placeholder="john@example.com"
              required
              name="email"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/5 text-gray-800 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-600 font-outfit text-sm outline-none focus:border-violet-400 dark:focus:border-violet-500 focus:ring-2 focus:ring-violet-100 dark:focus:ring-violet-900/30 transition-all duration-200"
            />
          </div>
        </div>

        {/* Message */}
        <div className="mb-5">
          <label className="block text-xs font-outfit font-medium text-gray-500 dark:text-gray-400 mb-1.5 ml-1">
            Message
          </label>
          <textarea
            rows={5}
            placeholder="Tell me about your project or opportunity..."
            required
            name="message"
            className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/5 text-gray-800 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-600 font-outfit text-sm outline-none focus:border-violet-400 dark:focus:border-violet-500 focus:ring-2 focus:ring-violet-100 dark:focus:ring-violet-900/30 resize-none transition-all duration-200"
          />
        </div>

        {/* Submit */}
        <motion.button
          whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
          whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
          type="submit"
          disabled={isSubmitting}
          className="group relative w-full sm:w-auto flex items-center justify-center gap-2 px-10 py-3.5 rounded-full bg-gray-900 dark:bg-white text-white dark:text-gray-900 font-outfit font-medium text-sm overflow-hidden disabled:opacity-60 disabled:cursor-not-allowed shadow-sm hover:shadow-md transition-all duration-300"
        >
          <span className="relative z-10">
            {isSubmitting ? "Sending..." : "Send Message"}
          </span>
          {!isSubmitting && (
            <Image
              src={assets.right_arrow_white}
              alt=""
              className="w-4 relative z-10 dark:invert"
            />
          )}
          {isSubmitting && (
            <span className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white dark:border-gray-900/30 dark:border-t-gray-900 animate-spin relative z-10" />
          )}
          <span className="absolute inset-0 bg-gradient-to-r from-violet-600 to-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-0" />
        </motion.button>

        {/* Result message */}
        {result && (
          <motion.p
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            className={`mt-4 text-sm font-outfit ${
              isSuccess
                ? "text-emerald-600 dark:text-emerald-400"
                : "text-red-500 dark:text-red-400"
            }`}
          >
            {result}
          </motion.p>
        )}
      </motion.form>
    </motion.div>
  );
};

export default Contact;
