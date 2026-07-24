"use client";
import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "@/contexts/ThemeProvider";
import { 
  Home, 
  Trophy, 
  ShoppingCart, 
  MessageSquare, 
  UserPlus, 
  Settings,
  ChevronLeft,
  ChevronRight,
  MonitorSmartphone
} from "lucide-react";

const navItems = [
  { name: "Learning", href: "/user-dashboard", icon: Home },
  { name: "Achievements", href: "/user-dashboard/achievements", icon: Trophy },
  { name: "Marketplace", href: "/user-dashboard/marketplace", icon: ShoppingCart },
  { name: "Ore Chatbot", href: "/user-dashboard/ore-chat", icon: MessageSquare },
  { name: "Refer a Friend", href: "/user-dashboard/refer", icon: UserPlus },
  { name: "Social Handles", href: "/user-dashboard/socials", icon: MonitorSmartphone },
  { name: "Settings", href: "/user-settings", icon: Settings },
];

const CollapsibleSidebar = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const pathname = usePathname();
  const { theme } = useTheme();

  return (
    <motion.div
      initial={{ width: 260 }}
      animate={{ width: isCollapsed ? 80 : 260 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      className={`h-screen sticky top-0 flex flex-col border-r ${
        theme === "dark" 
          ? "bg-[#0F1117]/80 border-white/10" 
          : "bg-white/80 border-[#E2E8F0]"
      } backdrop-blur-md z-40 transition-colors duration-300`}
    >
      {/* Logos Area */}
      <div className="flex h-[80px] items-center px-4 relative">
        <div className="flex items-center gap-3 overflow-hidden">
          {/* Mascot icon always visible */}
          <div className="w-[40px] h-[34px] flex-shrink-0 relative">
            <Image
              src="/userDashboard/bird-logo.png"
              alt="Zabbot Parrot"
              fill
              className="object-contain"
            />
          </div>
          
          {/* Text Logo - hidden when collapsed */}
          <AnimatePresence mode="popLayout">
            {!isCollapsed && (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.2 }}
                className="w-[100px] h-[30px] relative"
              >
                <Image
                  src={theme === "dark" ? "/general/zabbot-logo-white.svg" : "/general/zabbot-logo-blue.svg"}
                  alt="Zabbot"
                  fill
                  className="object-contain"
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Collapse Toggle Button */}
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className={`absolute -right-3 top-1/2 -translate-y-1/2 bg-[#2563EB] text-white p-1 rounded-full shadow-md z-50 hover:bg-[#1D4ED8] transition-colors`}
        >
          {isCollapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
        </button>
      </div>

      {/* Nav Links */}
      <div className="flex-1 overflow-y-auto py-6 px-3 flex flex-col gap-2 no-scrollbar">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;

          return (
            <Link key={item.name} href={item.href}>
              <div
                className={`flex items-center gap-4 px-3 py-3 rounded-xl transition-all cursor-pointer group relative ${
                  isActive 
                    ? "bg-[#EFF6FF] text-[#2563EB]" 
                    : "text-[#64748B] hover:bg-[#F8FAFC]"
                } ${theme === 'dark' && isActive ? "bg-[#1E3A8A]/30 text-[#B4AFFF]" : ""}
                 ${theme === 'dark' && !isActive ? "hover:bg-white/5" : ""}
                `}
              >
                <div className="flex-shrink-0">
                  <Icon size={24} className={isActive ? "text-[#2563EB] dark:text-[#B4AFFF]" : ""} />
                </div>
                
                <AnimatePresence mode="popLayout">
                  {!isCollapsed && (
                    <motion.span
                      initial={{ opacity: 0, width: 0 }}
                      animate={{ opacity: 1, width: "auto" }}
                      exit={{ opacity: 0, width: 0 }}
                      transition={{ duration: 0.2 }}
                      className="font-medium whitespace-nowrap"
                    >
                      {item.name}
                    </motion.span>
                  )}
                </AnimatePresence>

                {/* Tooltip for collapsed state */}
                {isCollapsed && (
                  <div className="absolute left-14 bg-[#0F172A] text-white text-xs px-2 py-1 rounded-md opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50">
                    {item.name}
                  </div>
                )}
              </div>
            </Link>
          );
        })}
      </div>
    </motion.div>
  );
};

export default CollapsibleSidebar;
