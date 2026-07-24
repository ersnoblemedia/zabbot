"use client";

import React, { useState } from "react";
import LandingPageNavbar from "@/components/landingPage/landingNav";
import HeroSection from "@/components/landingPage/Hero";
import ZabbotApproach from "@/components/landingPage/ZabbotApproach";
import FeaturesSection from "@/components/landingPage/Features";
import SubscriptionSection from "@/components/landingPage/SubscriptionSection";
import ZabbotWorkings from "@/components/landingPage/ZabbotWorkings";
import Creators from "@/components/landingPage/Creators";
import LandingPageFooter from "@/components/landingPage/LandingPageFooter";
import NewsLetterComponent from "@/components/landingPage/NewsLetterComponent";
import { Modal } from "@/components/general/Modal";

export default function Home() {
  const [subscriptionModalOpen, setSubscriptionModalOpen] = useState(false);

  const openSubscriptionModal = () => setSubscriptionModalOpen(true);

  return (
    <div className="min-h-screen bg-white text-slate-900 selection:bg-indigo-500 selection:text-white overflow-x-hidden">
      
      {/* Target Page Elements Layer */}
      <main>
        <div id="navbar">
          <LandingPageNavbar showSubscriptionModal={openSubscriptionModal} />
        </div>
        
        <div id="hero">
          <HeroSection />
        </div>
        
        <div id="approach">
          <ZabbotApproach />
        </div>
        
        <div id="features">
          <FeaturesSection />
        </div>
        
        <div id="pricing">
          <SubscriptionSection showTitle={true} />
        </div>
        
        <div id="how-it-works">
          <ZabbotWorkings />
        </div>
        
        <div id="team">
          <Creators />
        </div>
        
        <div id="newsletter">
          <NewsLetterComponent />
        </div>
        
        <div id="footer">
          <LandingPageFooter />
        </div>
      </main>

      {/* Global Interactive Elements Shell */}
      <Modal
        isOpen={subscriptionModalOpen}
        onClose={() => setSubscriptionModalOpen(false)}
        size="full"
        containerClassName="w-full"
      >
        <div className="p-6 w-full" style={{ fontFamily: "Lexend, sans-serif" }}>
          <SubscriptionSection
            setSubscriptionType={(type) => console.log("Set Subscription Type:", type)}
            onCloseModal={() => setSubscriptionModalOpen(false)}
            showTitle={false}
          />
        </div>
      </Modal>
    </div>
  );
}