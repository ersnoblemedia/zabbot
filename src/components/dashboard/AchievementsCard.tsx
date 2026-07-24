// /* eslint-disable @typescript-eslint/no-unused-vars */
// "use client";
// import React, { useRef, useState, useEffect } from "react";
// import Image from "next/image";
// // import { ScrollArrow } from "../ScrollArrow";
// import { Modal, useModal } from "../general/Modal"; // Adjust path as needed
// import InAppButton from "../InAppButton"; // Adjust path as needed
// import { useTheme } from "@/contexts/ThemeProvider";
// import { usePageLanguage } from "@/contexts/LanguageContext";

// const AchievementsCard = () => {

//   const { getPageText } = usePageLanguage("userDashboard");

//   const { getPageText: badgesText } = usePageLanguage("badges");

//   const achievements = [
//     { name: badgesText('first_steps'), isCompleted: true },
//     { name: badgesText('7_day_streak'), isCompleted: false },
//     { name: badgesText('14_Day_streak'), isCompleted: false },
//     { name: badgesText('30_day_streak'), isCompleted: false },
//     { name: badgesText('social_scholar'), isCompleted: false },
//     { name: badgesText('tone_tamer'), isCompleted: false },
//     { name: badgesText('vocab_master'), isCompleted: false },
//     { name: badgesText('grammar_pro'), isCompleted: false },
//     { name: badgesText('daily_spark'), isCompleted: false },
//     { name: badgesText('word_warrior'), isCompleted: false },
//     { name: badgesText('tone_boss'), isCompleted: false },
//     { name: badgesText('culture_keeper'), isCompleted: false },
//     // { name: "Chatterbox", isCompleted: false },
//     // { name: "Audio Ace", isCompleted: false },
//     // { name: "Story Seeker", isCompleted: false },
//     // { name: "Phrase Crafter", isCompleted: false },
//     // { name: "Sound Sensei", isCompleted: false },
//     // { name: "Flashcard Fan", isCompleted: false },
//     // { name: "Quiz King/Queen", isCompleted: false },
//     // { name: "Consistency Champ", isCompleted: false },
//     // { name: "Voice Verified", isCompleted: false },
//     // { name: "Language Guardian", isCompleted: false },
//     // { name: "Zabbot Star", isCompleted: false },
//   ];

//   const { theme } = useTheme();

//   const [showLeftArrow, setShowLeftArrow] = useState(false);
//   const [showRightArrow, setShowRightArrow] = useState(true);
//   const [isMobile, setIsMobile] = useState(false);

//   const scrollRef = useRef<HTMLDivElement>(null);
//   const [isScrolling, setIsScrolling] = useState<"left" | "right" | null>(null);
//   const intervalRef = useRef<NodeJS.Timeout | null>(null);

//   // Modal hook
//   const { isOpen: isModalOpen, openModal, closeModal } = useModal();

//   // Check if screen is mobile
//   useEffect(() => {
//     const checkScreenSize = () => {
//       setIsMobile(window.innerWidth < 768); // md breakpoint
//     };

//     checkScreenSize();
//     window.addEventListener("resize", checkScreenSize);

//     return () => window.removeEventListener("resize", checkScreenSize);
//   }, []);

//   const startScrolling = (direction: "left" | "right") => {
//     setIsScrolling(direction);
//   };

//   const stopScrolling = () => {
//     setIsScrolling(null);
//   };

//   const updateArrowVisibility = () => {
//     if (scrollRef.current) {
//       const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
//       setShowLeftArrow(scrollLeft > 0);
//       setShowRightArrow(scrollLeft + clientWidth < scrollWidth - 5);
//     }
//   };

//   useEffect(() => {
//     if (!isMobile) {
//       updateArrowVisibility();
//       const ref = scrollRef.current;
//       if (ref) {
//         ref.addEventListener("scroll", updateArrowVisibility);
//       }
//       return () => {
//         if (ref) ref.removeEventListener("scroll", updateArrowVisibility);
//       };
//     }
//   }, [isMobile]);

//   useEffect(() => {
//     if (isScrolling && scrollRef.current && !isMobile) {
//       const scrollDistance = isScrolling === "left" ? -30 : 30;

//       intervalRef.current = setInterval(() => {
//         if (scrollRef.current) {
//           scrollRef.current.scrollBy({
//             left: scrollDistance,
//             behavior: "auto",
//           });
//         }
//       }, 16); // ~60fps for smooth scrolling
//     } else {
//       if (intervalRef.current) {
//         clearInterval(intervalRef.current);
//         intervalRef.current = null;
//       }
//     }
//     return () => {
//       if (intervalRef.current) {
//         clearInterval(intervalRef.current);
//       }
//     };
//   }, [isScrolling, isMobile]);

//   // Mobile render
//   if (isMobile) {
//     return (
//       <>
//         <div
//           className={`relative flex flex-col gap-4 z-1 ${
//             theme === "dark" ? "bg-[#1E375A]" : "bg-white"
//           } items-center justify-between p-6 rounded-lg w-full`}
//           style={{
//             fontFamily: "Lexend",
//             boxShadow: "-8px 8px 20px rgba(0, 0, 0, 0.15)",
//           }}
//         >
//           {/* Left Section */}
//           <section className="flex-shrink-0">
//             <div className="flex flex-col gap-[14px]">
//               <div className="text-[#737477] flex flex-col gap-2 text-center font-[400] text-[14px] leading-[100%]">
//                 <span className="whitespace-nowrap">
//                   {getPageText("achievements")}
//                 </span>
//                 <span className="whitespace-nowrap text-[#F96129]">
//                   {getPageText("unlocked")} 1/23
//                 </span>
//               </div>
//               {/* <div className="font-bold text-center text-[#ED2DA0] text-[18px] leading-[100%] whitespace-nowrap">
//                 RANK #12 / 90
//               </div> */}
//             </div>
//           </section>

//           {/* Button Section */}
//           <section className="">
//             <InAppButton
//               title="See Badges"
//               onClick={openModal}
//               width="auto"
//               height="60px"
//               paddingLeft="16px"
//               paddingRight="16px"
//               background={"#162B6E"}
//               color="white"
//               borderRadius="8px"
//             />
//           </section>
//         </div>

//         {/* Modal */}
//         <Modal
//           isOpen={isModalOpen}
//           onClose={closeModal}
//           title="Your Badges"
//           size="lg"
//         >
//           <div className="p-6">
//             <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
//               {achievements.map((item, index) => (
//                 <div
//                   key={index}
//                   className="flex flex-col justify-center items-center gap-[10px] p-4 rounded-lg"
//                 >
//                   <div
//                     className="flex-shrink-0 flex justify-center items-center rounded-full w-[51.94px] h-[51.94px]"
//                     style={{
//                       backgroundColor: item.isCompleted ? "#24A5EE" : "#E4E4E4",
//                     }}
//                   >
//                     {/* {item.icon ? (
//                       <div className="text-white text-[24px]">
//                         {item.icon}
//                       </div>
//                     ) : ( */}
//                     <div className="relative w-[24px] h-[24px]">
//                       <Image
//                         src="/userDashboard/dashboard-streak-badge.svg"
//                         alt="Badge"
//                         fill
//                         priority
//                         className="object-contain"
//                       />
//                     </div>
//                     {/* )} */}
//                   </div>
//                   <div
//                     className="text-[12px] text-[#333333] font-[400] leading-[145%] text-center"
//                     style={{ color: item.isCompleted ? "#333333" : "#CCCCCC" }}
//                   >
//                     {item.name}
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </Modal>
//       </>
//     );
//   }

//   // Desktop render (original layout)
//   return (
//     <div
//       className={`relative flex z-1 ${
//         theme === "dark" ? "bg-[#1E375A]" : "bg-white"
//       } items-center p-6 rounded-lg gap-10 w-full overflow-hidden`}
//       style={{
//         fontFamily: "Lexend",
//         boxShadow: "-8px 8px 20px rgba(0, 0, 0, 0.15)",
//       }}
//     >
//       {/* Left Section */}
//       <section className="min-w-[100px] flex-shrink-0">
//         <div className="flex flex-col gap-[14px]">
//           <div className="text-[#737477] flex flex-col gap-2 font-[700] text-[14px] leading-[100%]">
//             <span className="whitespace-nowrap">
//               {getPageText("achievements")}
//             </span>
//             <span className="whitespace-nowrap text-[#F96129]">
//               {getPageText("unlocked")} 1/23
//             </span>
//           </div>
//           {/* <div className="font-bold text-[#ED2DA0] text-[18px] leading-[100%] whitespace-nowrap">
//             RANK #12 / 90
//           </div> */}
//         </div>
//       </section>

//       {/* Scroll Arrows */}
//       {/* {showLeftArrow && (
//         <div className="absolute z-1 left-45 top-1/2">
//           <ScrollArrow
//             direction="left"
//             onMouseDown={() => startScrolling("left")}
//             onMouseUp={stopScrolling}
//             onMouseLeave={stopScrolling}
//             onTouchStart={() => startScrolling("left")}
//             onTouchEnd={stopScrolling}
//           />
//         </div>
//       )}
//       {showRightArrow && (
//         <div className="absolute z-1 top-1/2 right-2">
//           <ScrollArrow
//             direction="right"
//             onMouseDown={() => startScrolling("right")}
//             onMouseUp={stopScrolling}
//             onMouseLeave={stopScrolling}
//             onTouchStart={() => startScrolling("right")}
//             onTouchEnd={stopScrolling}
//           />
//         </div>
//       )} */}

//       {/* Achievements Section */}
//       <section ref={scrollRef} className="flex overflow-x-auto scroll-hidden">
//         {achievements.map((item, index) => (
//           <div
//             key={index}
//             className="flex flex-shrink-0 flex-col justify-center items-center gap-[10px] p-4 rounded-lg"
//           >
//             <div
//               className="flex-shrink-0 flex justify-center items-center rounded-full w-[51.94px] h-[51.94px]"
//               style={{
//                 backgroundColor: item.isCompleted ? "#24A5EE" : "#E4E4E4",
//               }}
//             >
//               {/* {item.icon ? (
//                 <div className="text-white text-[24px]">
//                   {item.icon}
//                 </div>
//               ) : ( */}
//               <div className="relative w-[24px] h-[24px]">
//                 <Image
//                   src="/userDashboard/dashboard-streak-badge.svg"
//                   alt="Badge"
//                   fill
//                   priority
//                   className="object-contain"
//                 />
//               </div>
//               {/* )} */}
//             </div>
//             <div
//               className="text-[14px] font-[400] leading-[145%] whitespace-nowrap text-center"
//               style={{
//                 color:
//                   item.isCompleted && theme === "dark"
//                     ? "#F0F0F0"
//                     : item.isCompleted && theme === "light"
//                     ? "#333333"
//                     : "#CCCCCC",
//               }}
//             >
//               {item.name}
//             </div>
//           </div>
//         ))}
//       </section>
//     </div>
//   );
// };

// export default AchievementsCard;

"use client";
import React from "react";
// import { useTheme } from "@/contexts/ThemeProvider";
import {
  FaWalking,
  FaFire,
  FaBook,
  FaBullhorn,
  FaLanguage,
  // FaStar,
  FaCrown,
} from "react-icons/fa";
import { Check } from "lucide-react";

export const achievementsData = [
  {
    key: "first_steps",
    title: "First Steps",
    description: "Completed your very first learning activity.",
    icon: FaWalking,
    isCompleted: true,
  },
  {
    key: "7_day_streak",
    title: "7-Day Streak",
    description: "Practiced consistently for 7 consecutive days.",
    icon: FaFire,
    isCompleted: false,
  },
  {
    key: "14_day_streak",
    title: "14-Day Streak",
    description: "Maintained learning momentum for 14 straight days.",
    icon: FaFire,
    isCompleted: false,
  },
  {
    key: "30_day_streak",
    title: "30-Day Streak",
    description: "A full month of uninterrupted learning. Outstanding!",
    icon: FaFire,
    isCompleted: false,
  },
  {
    key: "vocab_master",
    title: "Vocabulary Master",
    description: "Learned and mastered a wide range of new words.",
    icon: FaBook,
    isCompleted: false,
  },
  {
    key: "grammar_pro",
    title: "Grammar Pro",
    description: "Demonstrated strong grammar understanding.",
    icon: FaLanguage,
    isCompleted: false,
  },
  {
    key: "tone_boss",
    title: "Tone Boss",
    description: "Mastered conversational tone and expressions.",
    icon: FaBullhorn,
    isCompleted: false,
  },
  {
    key: "culture_keeper",
    title: "Culture Keeper",
    description: "Explored and understood cultural nuances.",
    icon: FaCrown,
    isCompleted: false,
  },
];

const AchievementsPage = () => {
  // const { theme } = useTheme();

  const completedCount = achievementsData.filter(
    (a) => a.isCompleted
  ).length;

  return (
    <div
      className="w-full zabbot-glass rounded-[2rem] p-6 sm:p-8 relative overflow-hidden flex flex-col items-center border border-white/20"
      style={{ fontFamily: "Lexend" }}
    >
      {/* Decorative Glow */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-[#24A5EE]/10 rounded-full blur-[80px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#FACC15]/10 rounded-full blur-[80px] pointer-events-none" />

      {/* HEADER */}
      <div className="w-full flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4 z-10">
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#162B6E] dark:text-white mb-2">
            Medals & Achievements
          </h2>
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
            Track your progress and unlock new milestones.
          </p>
        </div>

        <div className="bg-white/80 dark:bg-black/30 px-6 py-3 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 flex items-center gap-3">
          <FaCrown className="text-[#FACC15] text-2xl" />
          <div className="flex flex-col">
             <span className="text-xs font-bold text-slate-400 tracking-wider uppercase">Unlocked</span>
             <span className="font-extrabold text-[#162B6E] dark:text-white text-lg leading-none">{completedCount} <span className="text-slate-400 font-medium">/ {achievementsData.length}</span></span>
          </div>
        </div>
      </div>

      {/* GRID */}
      <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 z-10">
        {achievementsData.map((achievement, index) => {
          const Icon = achievement.icon;
          const isDone = achievement.isCompleted;

          return (
            <div
              key={index}
              className={`relative zabbot-glass rounded-2xl p-6 transition-all duration-300 group
                ${
                  isDone
                    ? "border border-white/40 dark:border-white/10 hover:shadow-[0_12px_30px_-10px_rgba(36,165,238,0.3)] hover:-translate-y-1"
                    : "opacity-70 grayscale-[50%] border-slate-200/50 dark:border-slate-800/50"
                }
              `}
            >
              <div className="flex flex-col items-center justify-center text-center gap-3">
                {/* ICON */}
                <div
                  className={`relative flex items-center justify-center rounded-2xl w-16 h-16 transition-transform duration-300 ${isDone ? 'group-hover:scale-110 group-hover:rotate-3' : ''}
                    ${
                      isDone
                        ? "bg-gradient-to-br from-[#24A5EE] to-[#162B6E] text-white shadow-[0_8px_16px_-6px_rgba(22,43,110,0.5)]"
                        : "bg-slate-200 dark:bg-slate-800 text-slate-400 shadow-inner"
                    }
                  `}
                >
                  <Icon size={28} className={isDone ? 'drop-shadow-md' : ''} />
                  {isDone && (
                      <div className="absolute -top-2 -right-2 bg-[#FACC15] w-6 h-6 rounded-full flex items-center justify-center border-2 border-white dark:border-[#0F1117] shadow-sm">
                          <Check size={12} className="text-[#162B6E] stroke-[4]" />
                      </div>
                  )}
                </div>

                {/* TEXT */}
                <div className="flex flex-col gap-1 mt-2">
                  <h3 className={`text-base font-bold ${isDone ? 'text-[#162B6E] dark:text-white' : 'text-slate-500 dark:text-slate-400'}`}>
                    {achievement.title}
                  </h3>
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400/80 leading-relaxed px-2 line-clamp-2">
                    {achievement.description}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default AchievementsPage;
