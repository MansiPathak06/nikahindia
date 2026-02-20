'use client'; // Required for client-side hooks in Next.js App Router

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";

const CTA = () => {
  const router = useRouter();
  const [userStatus, setUserStatus] = useState({
    isLoggedIn: false,
    isApproved: false,
    isAdmin: false,
    checked: false
  });

  useEffect(() => {
    checkUserStatus();
  }, []);

  const checkUserStatus = async () => {
    try {
      const role = localStorage.getItem("userRole");
      
      // If admin, allow access
      if (role === 'admin') {
        setUserStatus({ isLoggedIn: true, isApproved: true, isAdmin: true, checked: true });
        return;
      }

      // For all users, check via API call
      try {
        const response = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/api/user/profile`, {
          withCredentials: true
        });
        
        const isApproved = response.data.approved === 1 || response.data.approved === true;
        
        setUserStatus({
          isLoggedIn: true,
          isApproved: isApproved,
          isAdmin: false,
          checked: true
        });
      } catch (error) {
        // If API call fails, user is not logged in
        setUserStatus({ isLoggedIn: false, isApproved: false, isAdmin: false, checked: true });
      }
    } catch (error) {
      console.error('Error checking user status:', error);
      setUserStatus({ isLoggedIn: false, isApproved: false, isAdmin: false, checked: true });
    }
  };

  const handleRegister = () => {
    router.push("/register");
  };

  const handleBrowse = async () => {
    // Check role first
    const role = localStorage.getItem("userRole");
    
    // If admin, allow immediately
    if (role === 'admin') {
      router.push("/profiles");
      return;
    }

    // For all users, verify via API call
    try {
      const response = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/api/user/profile`, {
        withCredentials: true
      });
      
      const isApproved = response.data.approved === 1 || response.data.approved === true;
      
      if (!isApproved) {
        alert("⏳ Your profile is pending admin approval. You'll be able to browse profiles once your account is approved (usually within 24-48 hours).");
        return;
      }
      
      // User is approved - allow access
      router.push("/profiles");
      
    } catch (error) {
      // If API call fails, user is not logged in
      alert("⚠️ Please register or login first to view profiles");
      router.push("/login");
    }
  };

  return (
    <section className="relative py-16 bg-gradient-to-br from-[#022c22] via-[#013220] to-[#011a14] overflow-hidden">
      {/* Background Glow */}
      <div className="absolute -top-20 -left-20 w-72 h-72 bg-emerald-700/20 blur-3xl rounded-full"></div>
      <div className="absolute -bottom-20 -right-20 w-72 h-72 bg-green-900/30 blur-3xl rounded-full"></div>

      {/* Glass Card */}
      <div className="relative max-w-3xl mx-auto px-6">
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-10 text-center shadow-[0_0_60px_rgba(0,0,0,0.6)]">

          {/* Icon */}
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-600 to-green-900 flex items-center justify-center shadow-lg">
              <svg
                className="w-8 h-8 text-white"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
          </div>

          {/* Heading */}
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
            Find Your <span className="text-emerald-400">Perfect Life Partner</span>
          </h2>

          {/* Subtext */}
          <p className="text-emerald-100/80 text-base md:text-lg mb-8 max-w-xl mx-auto">
            Thousands of families trust{" "}
            <span className="text-white font-semibold">
            Nikah India
            </span>{" "}
            to build meaningful relationships.
          </p>

          {/* Status Badge - Show if logged in but not approved */}
          {userStatus.checked && userStatus.isLoggedIn && !userStatus.isApproved && !userStatus.isAdmin && (
            <div className="mb-6 bg-amber-500/20 border border-amber-400/30 rounded-xl p-3 max-w-md mx-auto">
              <p className="text-amber-200 text-sm font-medium">
                ⏳ Your profile is pending approval
              </p>
            </div>
          )}

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row justify-center gap-4">

            {/* Primary - Register Button */}
            <button 
              onClick={handleRegister}
              className="group relative px-8 py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-emerald-600 to-green-800 hover:from-emerald-500 hover:to-green-700 transition-all duration-300 shadow-lg hover:shadow-emerald-900/40 hover:scale-105"
            >
              <span className="flex items-center justify-center">
                Register Free
                <svg
                  className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 7l5 5m0 0l-5 5m5-5H6"
                  />
                </svg>
              </span>
            </button>

            {/* Secondary - Browse Profiles Button */}
            <button 
              onClick={handleBrowse}
              disabled={userStatus.checked && userStatus.isLoggedIn && !userStatus.isApproved && !userStatus.isAdmin}
              className={`px-8 py-3 rounded-xl font-semibold transition-all duration-300 ${
                userStatus.checked && userStatus.isLoggedIn && !userStatus.isApproved && !userStatus.isAdmin
                  ? 'text-gray-400 border border-gray-600/30 bg-gray-800/20 cursor-not-allowed'
                  : 'text-emerald-100 border border-emerald-400/30 bg-white/5 hover:bg-white/10 backdrop-blur-md hover:scale-105'
              }`}
            >
              {userStatus.checked && userStatus.isLoggedIn && !userStatus.isApproved && !userStatus.isAdmin ? (
                <span className="flex items-center justify-center">
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                  Browse Profiles (Locked)
                </span>
              ) : (
                'Browse Profiles'
              )}
            </button>
          </div>

          {/* Help Text */}
          {userStatus.checked && !userStatus.isLoggedIn && (
            <p className="mt-4 text-emerald-200/60 text-sm">
              💡 New here? Register for free or login to browse profiles
            </p>
          )}
        </div>
      </div>
    </section>
  );
};

export default CTA;