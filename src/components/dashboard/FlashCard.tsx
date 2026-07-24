import React from "react";
import { useRouter } from "next/navigation"
import { useLoading } from "@/contexts/LoadingProvider";
import { useTheme } from "@/contexts/ThemeProvider";
import { motion } from "framer-motion";
import { Star, Zap } from "lucide-react";

const FlashCard = () => {
  const router = useRouter()
  const { setLoading } = useLoading()
  const { theme } = useTheme()

  const handleRedirect = () => {
    setLoading(true)
    return router.push("/flashcards")
  }

  return (
    <div className="zabbot-glass rounded-2xl flex flex-col gap-5 p-6 text-center relative overflow-hidden group">
      
      {/* Gamification Badge (100% Opaque on Glass) */}
      <div className="absolute top-4 right-4 bg-[#FACC15] text-[#162B6E] font-bold text-xs px-3 py-1 rounded-full flex items-center gap-1 shadow-md glass-content-opaque z-10">
        <Star size={14} className="fill-[#162B6E]" />
        +10 XP
      </div>

      <div className="flex flex-col gap-1 mt-2">
        <div className="flex items-center justify-center gap-2 text-[#24A5EE] font-bold uppercase tracking-wider text-sm">
           <Zap size={16} className="fill-[#24A5EE]"/>
           Daily Review
        </div>
        <div className={`font-bold text-[32px] md:text-[40px] ${theme === 'dark' ? 'text-white' : 'text-[#162B6E]'}`}>
          àlàáfíà
        </div>
      </div>

      <div className={`text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-[#64748B]'}`}>
        Mastering alphabet sounds builds your Yorùbá fluency and tone precision.
      </div>
      
      <motion.button 
        whileTap={{ scale: 0.95 }}
        whileHover={{ scale: 1.02 }}
        onClick={handleRedirect}
        className="w-full bg-[#24A5EE] hover:bg-[#1d88c4] text-white font-bold py-3 px-4 rounded-xl transition-colors shadow-lg shadow-[#24A5EE]/20 mt-2"
      >
        Review Flashcards
      </motion.button>
    </div>
  );
};
export default FlashCard;
