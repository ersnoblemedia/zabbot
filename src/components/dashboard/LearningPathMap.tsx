import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "@/contexts/ThemeProvider";
import { Check, Lock, Play, Star } from "lucide-react";
import LessonOverlay from "./LessonOverlay";

// Types
export type NodeState = "completed" | "current" | "locked";

export interface LessonNodeData {
  id: string;
  courseId: string;
  title: string;
  phoneticLabel?: string;
  description: string;
  state: NodeState;
  xpReward: number;
}

interface LearningPathMapProps {
  lessons: LessonNodeData[];
}

export const useLearningPathMap = () => {
    // We could expose state management if we wanted to
};

const LearningPathMap: React.FC<LearningPathMapProps> = ({ lessons }) => {
  const { theme } = useTheme();
  const [selectedLesson, setSelectedLesson] = useState<LessonNodeData | null>(null);

  // Helper for staggered drawing
  const pathVariants = {
    hidden: { pathLength: 0 },
    visible: { 
        pathLength: 1,
        transition: { 
            duration: 1.5
        }
    }
  };

  const getNodeColor = (state: NodeState, isDark: boolean) => {
    switch (state) {
      case "completed":
        return "#16A34A"; // success green
      case "current":
        return "#24A5EE"; // learning blue
      case "locked":
        return isDark ? "#374151" : "#E2E8F0"; // gray out
    }
  };

  const getIcon = (state: NodeState) => {
    switch (state) {
      case "completed":
        return <Check size={24} className="text-white" />;
      case "current":
        return <Star size={24} className="text-white fill-white" />;
      case "locked":
        return <Lock size={24} className="text-[#94A3B8]" />;
    }
  };

  return (
    <div className="relative w-full py-12 flex flex-col items-center">
      {/* Container to handle the SVG Path and the HTML Nodes */}
      <div className="relative w-[300px]" style={{ minHeight: `${lessons.length * 120}px` }}>
        
        {/* Draw the connecting line behind the nodes */}
        <svg 
            className="absolute top-0 left-0 w-full h-full -z-10" 
            style={{ pointerEvents: 'none' }}
        >
            <motion.path
                d={`M 150 50 ${lessons.map((_, i) => {
                    if (i === 0) return ""; // start point
                    // simple zig zag
                    const x = i % 2 === 0 ? 150 : (i % 4 === 1 ? 220 : 80);
                    const prevY = (i - 1) * 120 + 50;
                    const y = i * 120 + 50;
                    return `C 150 ${prevY + 60}, ${x} ${y - 60}, ${x} ${y}`;
                }).join(" ")}`}
                fill="none"
                stroke={theme === 'dark' ? '#334155' : '#E2E8F0'}
                strokeWidth="8"
                strokeLinecap="round"
                initial="hidden"
                animate="visible"
                variants={pathVariants}
            />
            {/* Overlay a colored path for completed sections */}
            <motion.path
                d={`M 150 50 ${lessons.map((lesson, i) => {
                    if (i === 0) return ""; 
                    if (lesson.state === "locked") return ""; // don't color locked path
                    
                    const x = i % 2 === 0 ? 150 : (i % 4 === 1 ? 220 : 80);
                    const prevY = (i - 1) * 120 + 50;
                    const y = i * 120 + 50;
                    return `C 150 ${prevY + 60}, ${x} ${y - 60}, ${x} ${y}`;
                }).join(" ")}`}
                fill="none"
                stroke="#16A34A"
                strokeWidth="8"
                strokeLinecap="round"
                initial="hidden"
                animate="visible"
                variants={pathVariants}
            />
        </svg>

        {/* Render the individual nodes */}
        {lessons.map((lesson, idx) => {
            // calculate position to match the SVG path
            const isCenter = idx % 2 === 0;
            const isRight = idx % 4 === 1;
            const leftPos = isCenter ? "50%" : (isRight ? "80%" : "20%");
            const topPos = `${idx * 120 + 50}px`;

            const isCurrent = lesson.state === "current";
            const isLocked = lesson.state === "locked";
            const color = getNodeColor(lesson.state, theme === 'dark');

            return (
                <div 
                    key={lesson.id} 
                    className="absolute"
                    style={{ left: leftPos, top: topPos, transform: 'translate(-50%, -50%)' }}
                >
                    <motion.button
                        whileHover={!isLocked ? { scale: 1.1 } : {}}
                        whileTap={!isLocked ? { scale: 0.9, y: 5 } : {}}
                        transition={{ type: "spring", stiffness: 400, damping: 17 }}
                        onClick={() => !isLocked && setSelectedLesson(lesson)}
                        className={`relative rounded-full w-[72px] h-[72px] flex items-center justify-center shadow-[0_8px_0_0_rgba(0,0,0,0.2)] ${
                            isLocked ? 'cursor-not-allowed' : 'cursor-pointer'
                        }`}
                        style={{ 
                            backgroundColor: color,
                            boxShadow: `0 8px 0 0 ${isLocked ? (theme==='dark' ? '#1e293b' : '#cbd5e1') : (lesson.state === 'completed' ? '#14532d' : '#1e3a8a')}`
                        }}
                    >
                        {/* If current, add a pulsing ring behind it */}
                        {isCurrent && (
                            <div className="absolute inset-0 rounded-full border-4 border-[#24A5EE] animate-ping opacity-50"></div>
                        )}
                        
                        {/* Icon */}
                        <div className="z-10 relative">
                            {getIcon(lesson.state)}
                        </div>

                        {/* Floating Tooltip/Label for current lesson */}
                         {isCurrent && (
                            <motion.div 
                                initial={{ y: -10, opacity: 0 }}
                                animate={{ y: -25, opacity: 1 }}
                                className="absolute -top-[20px] bg-white dark:bg-slate-800 px-3 py-1.5 rounded-lg shadow-lg border border-slate-200 dark:border-slate-700 whitespace-nowrap z-20 flex flex-col items-center"
                            >
                                <span className="font-bold text-[#162B6E] dark:text-white text-sm">{lesson.title}</span>
                                {/* Small arrow pointing down */}
                                <div className="absolute -bottom-2 w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[8px] border-t-white dark:border-t-slate-800"></div>
                            </motion.div>
                        )}
                    </motion.button>
                </div>
            )
        })}

      </div>

      {/* Render the Overlay if a lesson is selected */}
      <AnimatePresence>
          {selectedLesson && (
              <LessonOverlay 
                lesson={selectedLesson} 
                onClose={() => setSelectedLesson(null)} 
              />
          )}
      </AnimatePresence>

    </div>
  );
};

export default LearningPathMap;
