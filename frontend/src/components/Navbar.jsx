"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const Navbar = () => {
  const pathname = usePathname();
  const [userRole, setUserRole] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    checkAuth();
  }, [pathname]);

  const checkAuth = () => {
    const storedRole = localStorage.getItem("userRole");
    
    console.log('🔍 Navbar Auth Check:', { storedRole, pathname });
    
    if (storedRole) {
      setIsLoggedIn(true);
      setUserRole(storedRole);
    } else {
      setIsLoggedIn(false);
      setUserRole(null);
    }
  };

  const handleLogout = () => {
    console.log('🚪 Logging out...');
    localStorage.removeItem("userRole");
    document.cookie = 'token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
    window.location.href = "/login";
  };

  return (
    <nav className="bg-emerald-900 shadow-2xl sticky top-0 z-50 border-b border-emerald-700/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          <Link href="/" className="flex items-center space-x-3 group cursor-pointer">
            <div className="relative">
              <div className="w-12 h-12 bg-gradient-to-br from-rose-500 to-orange-500 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                 <img
    src="/logo.jpg"
    alt="Nikah India Logo"
    className="w-full h-full object-contain"
  />
              </div>
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
            </div>
            <div>
              <span className="text-white text-2xl font-bold tracking-tight">Nikah India</span>
              <div className="text-emerald-300 text-xs font-medium tracking-wider">"New World of Happiness"</div>
            </div>
          </Link>

          <div className="flex items-center space-x-3">
            {!isLoggedIn ? (
              <>
                <Link href="/login" className="text-emerald-100 hover:text-white px-5 py-2 rounded-lg hover:bg-emerald-800/50 transition-all duration-200 font-medium">
                  Login
                </Link>
                <Link href="/register" className="inline-block">
                  <button className="bg-gradient-to-r from-rose-500 to-orange-500 text-white px-6 py-2.5 rounded-full hover:from-rose-600 hover:to-orange-600 transition-all duration-200 font-semibold shadow-lg hover:shadow-xl hover:scale-105">
                    Register Free
                  </button>
                </Link>
              </>
            ) : userRole === "admin" ? (
              <>
                <Link href="/admindashboard" className="flex items-center space-x-2 text-emerald-100 hover:text-white px-5 py-2 rounded-lg hover:bg-emerald-800/50 transition-all duration-200 font-medium">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                  </svg>
                  <span>Admin Dashboard</span>
                </Link>
                <button onClick={handleLogout} className="flex items-center space-x-2 text-emerald-100 hover:text-white px-5 py-2 rounded-lg hover:bg-red-600/80 transition-all duration-200 font-medium">
                  <span>Logout</span>
                </button>
              </>
            ) : (
              <>
                <Link href="/myprofile" className="flex items-center space-x-2 text-emerald-100 hover:text-white px-5 py-2 rounded-lg hover:bg-emerald-800/50 transition-all duration-200 font-medium">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                  </svg>
                  <span>My Profile</span>
                </Link>
                <button onClick={handleLogout} className="flex items-center space-x-2 text-emerald-100 hover:text-white px-5 py-2 rounded-lg hover:bg-red-600/80 transition-all duration-200 font-medium">
                  <span>Logout</span>
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
