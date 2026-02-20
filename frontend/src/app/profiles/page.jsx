"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import axios from "axios";

export default function ProfilesPage() {
  const router = useRouter();
  const [profiles, setProfiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [backUrl, setBackUrl] = useState("/");
  const [authChecked, setAuthChecked] = useState(false);

  useEffect(() => {
    checkAuthAndApproval();
  }, []);

  const checkAuthAndApproval = async () => {
    try {
      const role = localStorage.getItem("userRole");
      
      // If admin, allow access and fetch profiles
      if (role === 'admin') {
        setBackUrl("/admindashboard");
        setAuthChecked(true);
        await fetchProfiles();
        return;
      }

      // For all users (including non-logged in), verify via API call
      try {
        const response = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/api/user/profile`, {
          withCredentials: true
        });
        
        const isApproved = response.data.approved === 1 || response.data.approved === true;
        
        if (!isApproved) {
          alert("⏳ Your profile is pending admin approval. You'll be able to browse profiles once your account is approved.");
          router.push("/userdashboard");
          return;
        }
        
        // User is approved - allow access
        setBackUrl("/userdashboard");
        setAuthChecked(true);
        await fetchProfiles();
        
      } catch (error) {
        // If API call fails (401 or other), user is not authenticated
        console.log('Auth failed:', error.response?.status);
        alert("⚠️ Please login to view profiles");
        router.push("/login");
      }
    } catch (error) {
      console.error('Auth check error:', error);
      alert("⚠️ Please login to view profiles");
      router.push("/login");
    }
  };

  const fetchProfiles = async () => {
    try {
      const response = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/api/profiles`);
      console.log("Profiles:", response.data);
      setProfiles(response.data || []);
      setError(null);
    } catch (err) {
      console.error("Error:", err.response?.data || err.message);
      setError("Failed to load profiles");
      setProfiles([]);
    } finally {
      setLoading(false);
    }
  };

  const filteredProfiles = profiles.filter(
    (profile) =>
      profile.firstName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      profile.lastName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      profile.religion?.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  // Show verification loading before auth check completes
  if (!authChecked) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-white">
        <div className="text-center">
          <div className="w-12 h-12 border-3 border-emerald-900 border-t-transparent rounded-full animate-spin mx-auto mb-3"></div>
          <p className="text-sm text-gray-600">Verifying access...</p>
        </div>
      </div>
    );
  }

  // Show loading after auth check passes
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-white">
        <div className="text-center">
          <div className="w-12 h-12 border-3 border-emerald-900 border-t-transparent rounded-full animate-spin mx-auto mb-3"></div>
          <p className="text-sm text-gray-600">Loading profiles...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white py-6 sm:py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Back Button */}
        <Link
          href={backUrl}
          className="inline-flex items-center mb-4 text-emerald-900 hover:text-emerald-700 font-semibold text-sm"
        >
          <svg
            className="w-4 h-4 mr-1.5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
          Go Back
        </Link>

        {/* Header */}
        <div className="mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-emerald-900 mb-2">
            Verified Profiles
          </h1>
          <p className="text-sm text-gray-600">
            Admin-approved matrimonial profiles
          </p>
        </div>

        {/* Search Bar */}
        <div className="mb-4">
          <input
            type="text"
            placeholder="Search by name or religion..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-4 py-2.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-900 focus:border-emerald-900"
          />
        </div>

        {/* Stats */}
        <div className="flex items-center gap-6 mb-6 text-sm">
          <div className="flex items-center gap-2">
            <span className="text-gray-600">Total Profiles:</span>
            <span className="font-bold text-emerald-900">{profiles.length}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-gray-600">Showing:</span>
            <span className="font-bold text-emerald-900">{filteredProfiles.length}</span>
          </div>
        </div>

        {/* Profiles Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
          {filteredProfiles.map((profile) => (
            <Link
              key={profile.id}
              href={`/profiles/${profile.id}`}
              className="block hover:shadow-lg transition-shadow duration-200"
            >
              <div className="bg-white border border-gray-200 rounded-lg overflow-hidden h-full hover:border-emerald-600">
                {/* Profile Picture - Show first available from 4 pictures */}
                <div className="p-3">
                  {(() => {
                    const firstImage = profile.profilePicture1 || profile.profilePicture2 || profile.profilePicture3 || profile.profilePicture4;
                    return firstImage && firstImage.startsWith("data:image") ? (
                      <div className="w-full aspect-square rounded-lg overflow-hidden border-2 border-emerald-100">
                        <img
                          src={firstImage}
                          alt={`${profile.firstName}'s profile`}
                          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                          onError={(e) => {
                            console.error(
                              "Image load error for profile:",
                              profile.id,
                            );
                            e.target.style.display = "none";
                          }}
                        />
                      </div>
                    ) : (
                      <div className="w-full aspect-square bg-gradient-to-br from-emerald-800 to-emerald-600 rounded-lg flex items-center justify-center">
                        <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm text-3xl">
                          {profile.gender === "bride" ||
                          profile.gender === "female"
                            ? "👰"
                            : "🤵"}
                        </div>
                      </div>
                    );
                  })()}
                </div>

                {/* Profile Info */}
                <div className="px-4 pb-4">
                  <h3 className="text-base font-bold text-gray-900 mb-2 truncate">
                    {profile.firstName} {profile.lastName}
                  </h3>

                  <div className="space-y-1.5 mb-3">
                    <div className="flex items-center text-xs">
                      <span className="w-2 h-2 bg-emerald-600 rounded-full mr-2"></span>
                      <span className="font-semibold text-emerald-900">
                        {profile.gender?.toUpperCase()}
                      </span>
                    </div>

                    {profile.age && (
                      <div className="flex items-center text-xs text-gray-600">
                        <span className="w-2 h-2 bg-emerald-500 rounded-full mr-2"></span>
                        {profile.age} years
                      </div>
                    )}

                    {profile.city && (
                      <div className="flex items-center text-xs text-gray-600 truncate">
                        <span className="w-2 h-2 bg-emerald-400 rounded-full mr-2"></span>
                        <span className="truncate">
                          {profile.city}
                          {profile.state && `, ${profile.state}`}
                        </span>
                      </div>
                    )}

                    {profile.religion && (
                      <div className="flex items-center text-xs text-gray-600">
                        <span className="w-2 h-2 bg-emerald-300 rounded-full mr-2"></span>
                        {profile.religion}
                      </div>
                    )}

                    {profile.phoneNumber && (
                      <div className="flex items-center text-xs text-gray-600">
                        <span className="w-2 h-2 bg-emerald-200 rounded-full mr-2"></span>
                        📱 {profile.phoneNumber}
                      </div>
                    )}
                  </div>

                  <button className="w-full bg-emerald-900 text-white py-2 rounded-lg text-xs font-semibold hover:bg-emerald-800 transition-colors">
                    View Profile
                  </button>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {filteredProfiles.length === 0 && (
          <div className="text-center py-16">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-3xl">🔍</span>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">
              No Profiles Found
            </h3>
            <Link href="/register">
              <button className="bg-emerald-900 text-white px-6 py-2.5 rounded-lg text-sm font-semibold hover:bg-emerald-800 transition-colors">
                Create Profile
              </button>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}