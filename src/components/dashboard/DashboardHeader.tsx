"use client";
import React from "react";
import Image from "next/image";
import { useUser } from "@/contexts/UserContext";
import { useTheme } from "@/contexts/ThemeProvider";
import { useGamification } from "@/contexts/GamificationContext";
import SearchBar from "@/components/general/SearchBar";
import { IoSearchOutline } from "react-icons/io5";
import { Bell, Flame, Heart, Star } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

const DashboardHeader = () => {
  const { userDetails } = useUser();
  const { theme } = useTheme();
  const { streak, hearts, xp } = useGamification();

  return (
    <div className="w-full flex flex-col md:flex-row items-center justify-between z-40 gap-4 mb-8">
      
      {/* Search Bar - Center/Left on desktop */}
      <div className="w-full md:w-1/2 lg:w-1/3">
        <div className="relative zabbot-glass rounded-full overflow-hidden transition-all duration-300 hover:shadow-lg">
           <SearchBar
              placeholder="Search sparks, journeys..."
              icon={<IoSearchOutline className="text-gray-400" size={20} />}
              background="transparent"
              className="w-full border-none shadow-none focus:ring-0 [&_input]:bg-transparent"
            />
        </div>
      </div>

      {/* Right Side: Gamification Stats & Profile */}
      <div className="flex items-center gap-2 sm:gap-4 w-full md:w-auto justify-between md:justify-end">
        
        <div className="flex items-center gap-2 zabbot-glass rounded-full px-3 py-1.5 border border-white/20">
          
          {/* Flame / Streak */}
          <div className="flex items-center gap-1.5 px-2 py-1 select-none" title="Current Streak">
            <Flame className={`${streak > 0 ? "text-[#FACC15] fill-[#FACC15] animate-pulse-slow" : "text-gray-400"}`} size={20} />
            <span className={`font-bold ${theme === 'dark' ? 'text-white' : 'text-[#162B6E]'}`}>{streak}</span>
          </div>

          <div className="w-[1px] h-6 bg-gray-300/30 dark:bg-white/10" />

          {/* XP / Reward */}
          <div className="flex items-center gap-1.5 px-2 py-1 select-none" title="Total XP">
            <Star className="text-[#FACC15] fill-[#FACC15]" size={20} />
            <AnimatePresence mode="popLayout">
              <motion.span 
                key={xp}
                initial={{ y: -10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className={`font-bold ${theme === 'dark' ? 'text-white' : 'text-[#162B6E]'}`}
              >
                {xp}
              </motion.span>
            </AnimatePresence>
          </div>

          <div className="w-[1px] h-6 bg-gray-300/30 dark:bg-white/10" />

          {/* Hearts */}
          <div className="flex items-center gap-1.5 px-2 py-1 select-none" title="Remaining Hearts">
            <Heart className={`${hearts > 0 ? "text-[#EF4444] fill-[#EF4444]" : "text-gray-400"}`} size={20} />
            <span className={`font-bold ${theme === 'dark' ? 'text-white' : 'text-[#162B6E]'}`}>{hearts}</span>
          </div>

        </div>

        <div className="flex items-center gap-3 ml-2">
           <button className="zabbot-glass p-2.5 rounded-full hover:scale-110 transition-transform relative text-[#162B6E] dark:text-white">
             <Bell size={20} />
             <span className="absolute top-2 right-2.5 w-2 h-2 bg-[#EF4444] rounded-full border border-white dark:border-[#0F1117]"></span>
           </button>

           <div className="w-10 h-10 rounded-full bg-[#162B6E] flex items-center justify-center text-white font-bold border-2 border-white shadow-md zabbot-glass-opaque overflow-hidden">
             {userDetails?.profilePicture ? (
               <Image src={userDetails.profilePicture} alt="Profile" className="w-full h-full object-cover" width={40} height={40} />
             ) : (
               <span>{userDetails?.firstName?.charAt(0) || "U"}</span>
             )}
           </div>
        </div>

      </div>
    </div>
  );
};

export default DashboardHeader;
