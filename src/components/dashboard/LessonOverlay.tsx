import React from "react";
import { motion } from "framer-motion";
import { X, Play, Target, Award } from "lucide-react";
import { useRouter } from "next/navigation";
import { useLoading } from "@/contexts/LoadingProvider";
import { LessonNodeData } from "./LearningPathMap";

interface LessonOverlayProps {
  lesson: LessonNodeData;
  onClose: () => void;
}

const LessonOverlay: React.FC<LessonOverlayProps> = ({ lesson, onClose }) => {
  const router = useRouter();
  const { setLoading } = useLoading();

  const handleStartLesson = () => {
    setLoading(true);
    // Note: Assuming a generic route structure based on previous files.
    router.push(`/lesson/${lesson.courseId}/${lesson.id}/learn-intro`);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Blurred Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-white/30 dark:bg-black/50 backdrop-blur-[20px]"
      />

      {/* Centered Glass Panel */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 10 }}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
        className="relative w-[90%] max-w-md zabbot-glass rounded-[2rem] p-8 flex flex-col gap-6 shadow-2xl items-center text-center"
      >
        {/* Close Button */}
        <button 
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
        >
            <X size={20} className="text-slate-500" />
        </button>

        {/* Header Section */}
        <div className="flex flex-col gap-2 w-full mt-4">
            <h2 className="font-bold text-[28px] text-[#162B6E] dark:text-white leading-tight font-poppins">
                {lesson.title}
            </h2>
            {lesson.phoneticLabel && (
                <span className="text-lg text-[#24A5EE] font-medium tracking-wide">
                    {lesson.phoneticLabel}
                </span>
            )}
        </div>

        {/* Objective / Description */}
        <div className="bg-white/50 dark:bg-black/20 p-4 rounded-xl w-full border border-white/40 dark:border-white/10 text-left">
            <div className="flex items-center gap-2 mb-2">
                <Target size={18} className="text-[#162B6E] dark:text-[#B4AFFF]" />
                <span className="font-bold text-slate-800 dark:text-slate-200 uppercase text-xs tracking-wider">Mission Target</span>
            </div>
            <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
                {lesson.description}
            </p>
        </div>

        {/* Rewards Section */}
        <div className="flex justify-between items-center w-full px-2 py-4 border-t border-b border-slate-200 dark:border-slate-700/50">
            <div className="flex flex-col items-start gap-1">
                <span className="text-xs uppercase font-bold text-slate-400">Reward</span>
                <div className="flex items-center gap-1 text-[#FACC15] font-bold text-xl">
                    <Award size={20} className="fill-[#FACC15]" />
                    +{lesson.xpReward} XP
                </div>
            </div>
            
            <div className="flex flex-col items-end gap-1">
                <span className="text-xs uppercase font-bold text-slate-400">Est. Time</span>
                <span className="font-bold text-slate-700 dark:text-slate-200">~ 5 min</span>
            </div>
        </div>

        {/* Action Button */}
        <motion.button
            whileTap={{ scale: 0.95 }}
            whileHover={{ scale: 1.02 }}
            onClick={handleStartLesson}
            className="w-full bg-[#24A5EE] hover:bg-[#1d88c4] text-white font-bold py-4 rounded-2xl shadow-[0_6px_0_0_#1e6a96] hover:shadow-[0_4px_0_0_#1e6a96] hover:translate-y-[2px] active:shadow-none active:translate-y-[6px] transition-all flex items-center justify-center gap-2 text-lg mt-2"
        >
            <Play size={20} className="fill-white" />
            Start Lesson
        </motion.button>
      </motion.div>
    </div>
  );
};

export default LessonOverlay;
