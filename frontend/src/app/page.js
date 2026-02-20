import CTA from "@/components/CTA";
import Features from "@/components/Features";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import News from "@/components/News";
import Stats from "@/components/Stats";
import Testimonials from "@/components/Testimonials";
import Guidelines from "@/components/Guidelines";
import React from "react";

const Page = () => {
  return (
    <div className="min-h-screen">
      {/* Hero - full width, stays at top */}
      <Hero />

      {/* Two-column layout below Hero */}
      <div className="flex gap-6 px-12 py-6 max-w-screen-2xl mx-auto">
        {/* Left/Main content column */}
        <div className="flex-1 min-w-0">
          <Stats />
          <Features />
          <Testimonials />
          <Guidelines />
        </div>

        {/* Right sidebar - News & Announcements */}
        <aside className="w-80 shrink-0">
          <div className="sticky top-4">
            <News />
          </div>
        </aside>
      </div>

      {/* Footer - full width */}
      <CTA />
      <Footer />
    </div>
  );
};

export default Page;
