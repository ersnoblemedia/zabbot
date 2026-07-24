/* eslint-disable @next/next/no-img-element */
"use client";
import UserDashboardFooter from "@/components/dashboard/UserDashboardFooter";
import CollapsibleSidebar from "@/components/dashboard/CollapsibleSidebar";
import GamifiedBackground from "@/components/dashboard/GamifiedBackground";
import AuthGuard from "@/components/security/AuthGuard";
import React, { useEffect, useState } from "react";
import GetInTouch from "@/components/dashboard/GetInTouch";
import { Alerts } from "next-alert";
import { Providers } from "@/components/Providers";

const Layout = ({ children }: { children: React.ReactNode }) => {
  const [timeSunMoonLink, setTimeSunMoonLink] = useState(
    // "/userDashboard/morning-sun.png"
    "#"
  );

  useEffect(() => {
    const currentTime = new Date();
    const hours = currentTime.getHours();

    if (hours >= 1 && hours < 12) {
      // Morning: 1 AM to 12 PM
      setTimeSunMoonLink("/userDashboard/morning-sun.svg");
    } else if (hours >= 12 && hours < 18) {
      // Afternoon: 12 PM to 6 PM
      setTimeSunMoonLink("/userDashboard/afternoon-sun.svg");
    } else {
      // Night: 6 PM to 1 AM
      setTimeSunMoonLink("/userDashboard/moon.svg");
    }
  }, []);

  return (
    <AuthGuard isAdmin={false}>
      <Providers>
        <div className="flex min-h-screen relative">
          {/* Animated Background layer */}
          <GamifiedBackground />
          
          {/* Sidebar Navigation */}
          <CollapsibleSidebar />

          {/* Main Content Area */}
          <div className="flex-1 min-h-screen relative z-10 flex flex-col w-full overflow-x-hidden">
            <main className="flex-1 w-full px-4 md:px-8 py-6">
              {children}
            </main>

            <GetInTouch />
            <UserDashboardFooter />
          </div>
        </div>
        <div className="custom-alerts z-50">
          <Alerts position="top-left" direction="left" timer={6000} />
        </div>
      </Providers>
    </AuthGuard>
  );
};

export default Layout;
