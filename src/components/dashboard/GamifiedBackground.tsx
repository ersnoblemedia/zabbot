"use client";
import React from "react";
import { motion } from "framer-motion";
import { useTheme } from "@/contexts/ThemeProvider";

const GamifiedBackground = () => {
  const { theme } = useTheme();

  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
      {/* Base Background Color */}
      <div 
        className={`absolute inset-0 transition-colors duration-1000 ${
          theme === "dark" ? "bg-[#0F1117]" : "bg-[#EFF6FF]"
        }`}
      />

      {/* Floating Blobs Container */}
      <div className="absolute inset-0 opacity-50 dark:opacity-40">
        
        {/* Top Left Blob (Learning Blue) */}
        <motion.div
          animate={{
            y: [0, -20, 0],
            x: [0, 30, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            repeatType: "reverse",
            ease: "easeInOut",
          }}
          className="absolute -top-[10%] -left-[10%] w-[50vw] h-[50vw] rounded-full blur-[100px]"
          style={{
            background: "radial-gradient(circle, rgba(36,165,238,0.4) 0%, rgba(36,165,238,0) 70%)",
          }}
        />

        {/* Bottom Right Blob (Heritage Green) */}
        <motion.div
          animate={{
            y: [0, 30, 0],
            x: [0, -20, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            repeatType: "reverse",
            ease: "easeInOut",
            delay: 1,
          }}
          className="absolute -bottom-[10%] -right-[10%] w-[60vw] h-[60vw] rounded-full blur-[120px]"
          style={{
            background: "radial-gradient(circle, rgba(22,163,74,0.3) 0%, rgba(22,163,74,0) 70%)",
          }}
        />

        {/* Center Right Blob (Primary / Deep Heritage Blue) */}
        <motion.div
          animate={{
            y: [0, -40, 0],
            x: [0, -40, 0],
            rotate: [0, 90, 0],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            repeatType: "reverse",
            ease: "easeInOut",
            delay: 2,
          }}
          className="absolute top-[30%] right-[10%] w-[40vw] h-[40vw] rounded-full blur-[100px]"
          style={{
            background: theme === 'dark' 
              ? "radial-gradient(circle, rgba(124,107,255,0.3) 0%, rgba(124,107,255,0) 70%)" 
              : "radial-gradient(circle, rgba(22,43,110,0.15) 0%, rgba(22,43,110,0) 70%)",
          }}
        />

        {/* Floating Gamification Accents (XP Yellow / Light Blue) */}
        <motion.div
          animate={{
            y: [0, -50, 0],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-[20%] left-[30%] w-[100px] h-[100px] rounded-full blur-[40px]"
          style={{
            background: "rgba(250,204,21,0.4)" // XP Yellow Accent
          }}
        />

      </div>
    </div>
  );
};

export default GamifiedBackground;
