"use client";
import React, { useEffect, useRef, useState } from "react";

const newsItems = [
  {
    id: 1,
    category: "Announcement",
    date: "Feb 15, 2026",
    headline: "🎉 10,000+ Active Profiles milestone reached! Thank you for trusting Nikah India.",
    badge: "NEW",
  },
  {
    id: 2,
    category: "Success Story",
    date: "Feb 13, 2026",
    headline: "Priya & Rahul from Moradabad found their perfect match — Congratulations! 💍",
    badge: "❤️",
  },
  {
    id: 3,
    category: "Update",
    date: "Feb 11, 2026",
    headline: "Advanced Search now lets you filter by caste, city, profession & education together.",
    badge: "NEW",
  },
  {
    id: 4,
    category: "Announcement",
    date: "Feb 9, 2026",
    headline: "Free Registration is now live — create your profile today at no cost!",
    badge: null,
  },
  {
    id: 5,
    category: "Success Story",
    date: "Feb 7, 2026",
    headline: "Anjali & Vikash from Sambhal got married within 3 months of joining Nikah India! 💑",
    badge: "❤️",
  },
  {
    id: 6,
    category: "Update",
    date: "Feb 5, 2026",
    headline: "Privacy Protection upgraded — your contact details are now hidden until you accept.",
    badge: null,
  },
  {
    id: 7,
    category: "Announcement",
    date: "Feb 3, 2026",
    headline: "Premium Membership launched — get highlighted profiles & priority matching now.",
    badge: "PREMIUM",
  },
  {
    id: 8,
    category: "Success Story",
    date: "Feb 1, 2026",
    headline: "Neha & Amit from Rampur found their soulmate within 5 months of registering. 💍",
    badge: "❤️",
  },
  {
    id: 9,
    category: "Update",
    date: "Jan 29, 2026",
    headline: "5,000+ Successful Matches completed — Moradabad's most trusted matrimonial platform.",
    badge: null,
  },
  {
    id: 10,
    category: "Announcement",
    date: "Jan 27, 2026",
    headline: "Now serving Moradabad, Sambhal, Rampur & nearby districts for better local matches.",
    badge: null,
  },
  {
    id: 11,
    category: "Update",
    date: "Jan 25, 2026",
    headline: "All profiles are manually verified by our team — 100% verified badge system is live.",
    badge: "✅",
  },
  {
    id: 12,
    category: "Announcement",
    date: "Jan 22, 2026",
    headline: "24/7 Support now available — reach us anytime at contact@nikahindia.com",
    badge: null,
  },
];

const categoryColors = {
  Announcement:    { bg: "#ECFDF5", text: "#065F46", dot: "#10B981" },
  "Success Story": { bg: "#FFF1F2", text: "#9F1239", dot: "#F43F5E" },
  Update:          { bg: "#F0FDF4", text: "#166534", dot: "#22C55E" },
};

const ITEM_HEIGHT = 88;
const SCROLL_SPEED = 0.55;

export default function News() {
  const trackRef  = useRef(null);
  const animRef   = useRef(null);
  const offsetRef = useRef(0);
  const [paused, setPaused] = useState(false);
  const pausedRef = useRef(false);

  const doubled = [...newsItems, ...newsItems];

  useEffect(() => { pausedRef.current = paused; }, [paused]);

  useEffect(() => {
    const totalHeight = newsItems.length * ITEM_HEIGHT;
    const step = () => {
      if (!pausedRef.current) {
        offsetRef.current += SCROLL_SPEED;
        if (offsetRef.current >= totalHeight) offsetRef.current -= totalHeight;
        if (trackRef.current)
          trackRef.current.style.transform = `translateY(-${offsetRef.current}px)`;
      }
      animRef.current = requestAnimationFrame(step);
    };
    animRef.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(animRef.current);
  }, []);

  return (
    <div
      style={{
        fontFamily: "'Georgia', serif",
        background: "#FAFAFA",
        border: "1px solid #D1FAE5",
        borderRadius: "14px",
        overflow: "hidden",
        boxShadow: "0 4px 20px rgba(16,185,129,0.10)",
        userSelect: "none",
      }}
    >
      {/* ── Header ── */}
      <div
        style={{
          background: "linear-gradient(135deg, #064E3B 0%, #065F46 100%)",
          padding: "14px 18px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <span
            style={{
              width: 10, height: 10, borderRadius: "50%",
              background: "#34D399", display: "block",
              animation: "nikahPulse 1.8s infinite",
            }}
          />
          <span
            style={{
              color: "#ECFDF5", fontSize: "14px", fontWeight: "700",
              letterSpacing: "0.03em", fontFamily: "'Georgia', serif",
            }}
          >
            💚 News &amp; Announcements
          </span>
        </div>
        <span
          style={{
            fontSize: "10px", color: "#6EE7B7", fontFamily: "monospace",
            background: "rgba(255,255,255,0.1)", padding: "2px 8px",
            borderRadius: "20px", letterSpacing: "0.1em", fontWeight: "700",
          }}
        >
          LIVE
        </span>
      </div>

      {/* ── Scroll window ── */}
      <div
        style={{
          height: `${ITEM_HEIGHT * 5}px`,
          overflow: "hidden", position: "relative", cursor: "default",
        }}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        {/* top fade */}
        <div style={{
          position: "absolute", top: 0, left: 0, right: 0, height: 36,
          background: "linear-gradient(to bottom, #FAFAFA, transparent)",
          zIndex: 2, pointerEvents: "none",
        }} />

        {/* track */}
        <div ref={trackRef} style={{ willChange: "transform" }}>
          {doubled.map((item, i) => {
            const c = categoryColors[item.category] ?? categoryColors.Update;
            return (
              <div
                key={`${item.id}-${i}`}
                style={{
                  height: ITEM_HEIGHT, padding: "12px 16px",
                  borderBottom: "1px solid #F0FDF4",
                  display: "flex", flexDirection: "column",
                  justifyContent: "center", gap: 5,
                  transition: "background .15s", background: "transparent",
                }}
                onMouseEnter={e => (e.currentTarget.style.background = "#F0FDF4")}
                onMouseLeave={e => (e.currentTarget.style.background = "transparent")}
              >
                {/* meta */}
                <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <span style={{
                    width: 7, height: 7, borderRadius: "50%",
                    background: c.dot, flexShrink: 0,
                  }} />
                  <span style={{
                    fontSize: 10, fontWeight: 700, color: c.text,
                    background: c.bg, padding: "1px 7px", borderRadius: 20,
                    fontFamily: "sans-serif", whiteSpace: "nowrap", flexShrink: 0,
                  }}>
                    {item.category}
                  </span>
                  {item.badge && (
                    <span style={{
                      fontSize: 10, fontWeight: 700,
                      color:
                        item.badge === "PREMIUM" ? "#92400E"
                        : item.badge === "✅" ? "#065F46"
                        : "#991B1B",
                      background:
                        item.badge === "PREMIUM" ? "#FEF3C7"
                        : item.badge === "✅" ? "#D1FAE5"
                        : "#FEE2E2",
                      padding: "1px 6px", borderRadius: 20,
                      fontFamily: "sans-serif", whiteSpace: "nowrap", flexShrink: 0,
                    }}>
                      {item.badge}
                    </span>
                  )}
                  <span style={{
                    fontSize: 10, color: "#9CA3AF", marginLeft: "auto",
                    fontFamily: "sans-serif", flexShrink: 0, whiteSpace: "nowrap",
                  }}>
                    {item.date}
                  </span>
                </div>

                {/* headline */}
                <p style={{
                  margin: 0, fontSize: "12.5px", lineHeight: 1.45, color: "#1F2937",
                  fontFamily: "'Georgia', serif",
                  display: "-webkit-box", WebkitLineClamp: 2,
                  WebkitBoxOrient: "vertical", overflow: "hidden",
                }}>
                  {item.headline}
                </p>
              </div>
            );
          })}
        </div>

        {/* bottom fade */}
        <div style={{
          position: "absolute", bottom: 0, left: 0, right: 0, height: 36,
          background: "linear-gradient(to top, #FAFAFA, transparent)",
          zIndex: 2, pointerEvents: "none",
        }} />
      </div>

      {/* ── Footer ── */}
      <div style={{
        padding: "10px 16px", borderTop: "1px solid #D1FAE5",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        background: "#F0FDF4",
      }}>
        {/* <span style={{ fontSize: 11, color: "#6B7280", fontFamily: "sans-serif" }}>
          Hover to pause
        </span> */}
        {/* <span style={{
          fontSize: 11, color: "#065F46", fontFamily: "sans-serif",
          cursor: "pointer", fontWeight: 700,
        }}>
          View all →
        </span> */}
      </div>

      <style>{`
        @keyframes nikahPulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50%       { opacity: 0.4; transform: scale(1.5); }
        }
      `}</style>
    </div>
  );
}