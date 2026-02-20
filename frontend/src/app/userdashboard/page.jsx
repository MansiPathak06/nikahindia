'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import axios from 'axios';
import Cookies from 'js-cookie';
import { useRouter } from 'next/navigation';

export default function UserDashboard() {
  const router = useRouter();
  const [profiles, setProfiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentUserId, setCurrentUserId] = useState(null);
  const [currentUserProfile, setCurrentUserProfile] = useState(null);
  const [showAllProfiles, setShowAllProfiles] = useState(false);
  const [authError, setAuthError] = useState(false);

  useEffect(() => {
    const initializeDashboard = async () => {
      const userId = await getCurrentUser();
      if (userId) {
        await fetchProfiles(userId);
      } else {
        setAuthError(true);
        setLoading(false);
        // Redirect to login after 2 seconds
        setTimeout(() => {
          router.push('/login');
        }, 2000);
      }
    };

    initializeDashboard();
  }, [router]);

  const getCurrentUser = async () => {
  try {
    console.log('🔍 Attempting to get current user...');
    
    // Try to get user info from backend (cookie will be sent automatically)
    try {
      const response = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/api/user/profile`, {
        withCredentials: true
      });
      
      console.log('✅ Got user from backend:', response.data);
      
      // Store role in localStorage
      if (response.data.role) {
        localStorage.setItem('userRole', response.data.role);
      }
      
      setCurrentUserId(response.data.id);
      console.log('✅ Current user ID:', response.data.id);
      return response.data.id;
      
    } catch (backendError) {
      console.error('❌ Backend auth failed:', backendError.response?.status);
      
      // If 401, user is not authenticated
      if (backendError.response?.status === 401) {
        setAuthError(true);
        return null;
      }
      
      throw backendError;
    }
  } catch (err) {
    console.error('❌ Error getting current user:', err);
    setAuthError(true);
    return null;
  }
};

const fetchProfiles = async (userId) => {
  try {
    // Use the /all endpoint to get all profiles including the current user's
    const response = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/api/profiles`, {
      withCredentials: true
    });
    
    console.log('📊 All profiles fetched:', response.data.length);
    console.log('🔍 Looking for user ID:', userId);
    console.log('📝 Sample profile structure:', response.data[0]);
    
    // Match by profile.id === userId (since you're using the users table)
    const myProfile = response.data.find(p => 
      p.id === userId || String(p.id) === String(userId)
    );
    

    
    if (myProfile) {
      console.log('✅ Current user profile found:', {
        profileId: myProfile.id,
        name: `${myProfile.firstName} ${myProfile.lastName}`,
        approved: myProfile.approved,
        email: myProfile.email
      });
      setCurrentUserProfile(myProfile);
      
      // Filter to show only OTHER approved profiles
      const otherProfiles = response.data.filter(p => 
        (p.id !== userId && String(p.id) !== String(userId)) &&
        p.approved === 1  // Only show approved profiles to others
      );
      
      setProfiles(otherProfiles);
      console.log('📊 Other approved profiles count:', otherProfiles.length);
    } else {
      console.log('❌ Could not find current user profile');
      console.log('Available profiles:', response.data.map(p => ({
        id: p.id,
        name: `${p.firstName} ${p.lastName}`,
        approved: p.approved
      })));
      
      // Show only approved profiles if current user not found
      const approvedProfiles = response.data.filter(p => p.approved === 1);
      setProfiles(approvedProfiles);
    }
  } catch (err) {
    console.error('❌ Profiles fetch error:', err);
    if (err.response?.status === 401) {
      setAuthError(true);
    }
  }
  setLoading(false);
};

  const filteredProfiles = profiles.filter(profile => {
    if (!searchTerm) return true;
    
    return (
      profile.firstName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      profile.lastName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      profile.religion?.toLowerCase().includes(searchTerm.toLowerCase())
    );
  });

  const handleLogout = async () => {
    try {
      await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/api/logout`);
      Cookies.remove('token');
      localStorage.removeItem('userRole');
      router.push('/login');
    } catch (err) {
      console.error('Logout error:', err);
      Cookies.remove('token');
      localStorage.removeItem('userRole');
      router.push('/login');
    }
  };

  if (authError) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-3xl">🔒</span>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-3">Authentication Required</h2>
          <p className="text-sm text-gray-600 mb-6">
            Your session has expired or is invalid. Redirecting to login...
          </p>
          <div className="w-12 h-12 border-3 border-emerald-900 border-t-transparent rounded-full animate-spin mx-auto"></div>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-3 border-emerald-900 border-t-transparent rounded-full animate-spin mx-auto mb-3"></div>
          <p className="text-sm text-gray-600">Loading profiles...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl sm:text-3xl font-bold text-emerald-900 mb-2">
            {showAllProfiles ? 'Find Your Perfect Match' : 'My Profile'}
          </h1>
          <p className="text-sm text-gray-600 mb-4">
            {showAllProfiles ? 'Browse verified matrimonial profiles' : 'View and manage your profile'}
          </p>
          
          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-3">
            <button 
              onClick={() => setShowAllProfiles(false)}
              className={`px-5 py-2 rounded-lg font-semibold text-sm transition-colors ${
                !showAllProfiles 
                  ? 'bg-emerald-900 text-white hover:bg-emerald-800' 
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              👤 My Profile
            </button>
            
            {/* Disable All Profiles button if user is not approved */}
            <button 
              onClick={() => {
                if (currentUserProfile && currentUserProfile.approved) {
                  setShowAllProfiles(true);
                } else {
                  alert('⚠️ Your profile needs admin approval before you can view other profiles. Please wait for approval.');
                }
              }}
              disabled={!(currentUserProfile && currentUserProfile.approved)}
              className={`px-5 py-2 rounded-lg font-semibold text-sm transition-colors flex items-center gap-2 ${
                currentUserProfile && currentUserProfile.approved
                  ? showAllProfiles 
                    ? 'bg-teal-700 text-white hover:bg-teal-800' 
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  : 'bg-gray-100 text-gray-400 cursor-not-allowed'
              }`}
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              All Profiles
            </button>
            
            <button 
              onClick={handleLogout}
              className="bg-gray-200 hover:bg-gray-300 text-gray-700 px-5 py-2 rounded-lg font-semibold text-sm transition-colors"
            >
              🚪 Logout
            </button>
          </div>
        </div>

        {/* Conditional Content */}
        {!showAllProfiles ? (
          // MY PROFILE VIEW
          <div className="max-w-2xl mx-auto">
            {/* Approval Status Banner - Show when NOT approved */}
            {currentUserProfile && !currentUserProfile.approved && (
              <div className="mb-6 bg-amber-50 border-2 border-amber-300 rounded-lg p-4 shadow-sm">
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0">
                    <svg className="w-6 h-6 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-base font-bold text-amber-900 mb-2">
                      ⏳ Your profile is not approved yet by Admin
                    </h3>
                    <p className="text-sm text-amber-800 mb-2">
                      Your profile is currently under review. Once the admin approves your profile, you'll be able to view and connect with other members.
                    </p>
                    <p className="text-xs text-amber-700">
                      💡 This usually takes 24-48 hours. You can edit your profile anytime while waiting for approval.
                    </p>
                  </div>
                </div>
              </div>
            )}
            
            {/* Approval Success Banner - Show when approved */}
            {currentUserProfile && currentUserProfile.approved && (
              <div className="mb-6 bg-emerald-50 border-2 border-emerald-300 rounded-lg p-4 shadow-sm">
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0">
                    <svg className="w-6 h-6 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-base font-bold text-emerald-900 mb-1">
                      ✅ Your profile is approved!
                    </h3>
                    <p className="text-sm text-emerald-800">
                      You can now browse and connect with other members. Click "All Profiles" to start exploring.
                    </p>
                  </div>
                </div>
              </div>
            )}
            
            {currentUserProfile ? (
              <div className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-md">
                {/* Profile Picture - Show first available from 4 pictures */}
                <div className="p-6">
                  {(() => {
                    const firstImage = currentUserProfile.profilePicture1 || currentUserProfile.profilePicture2 || currentUserProfile.profilePicture3 || currentUserProfile.profilePicture4;
                    return firstImage && firstImage.startsWith('data:image') ? (
                      <div className="w-48 h-48 mx-auto rounded-lg overflow-hidden border-2 border-emerald-100">
                        <img
                          src={firstImage}
                          alt="My profile"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ) : (
                      <div className="w-48 h-48 mx-auto bg-gradient-to-br from-emerald-800 to-emerald-600 rounded-lg flex items-center justify-center">
                        <div className="w-24 h-24 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm text-5xl">
                          {currentUserProfile.gender === 'bride' || currentUserProfile.gender === 'female' ? '👰' : '🤵'}
                        </div>
                      </div>
                    );
                  })()}
                </div>

                {/* Profile Info */}
                <div className="px-6 pb-6">
                  <h2 className="text-2xl font-bold text-gray-900 mb-4 text-center">
                    {currentUserProfile.firstName} {currentUserProfile.lastName}
                  </h2>

                  <div className="space-y-3 mb-6">
                    <div className="flex items-center text-sm">
                      <span className="w-3 h-3 bg-emerald-600 rounded-full mr-3"></span>
                      <span className="font-semibold text-emerald-900 uppercase">
                        {currentUserProfile.gender}
                      </span>
                    </div>

                    {currentUserProfile.age && (
                      <div className="flex items-center text-sm text-gray-600">
                        <span className="w-3 h-3 bg-emerald-500 rounded-full mr-3"></span>
                        {currentUserProfile.age} years
                      </div>
                    )}

                    {currentUserProfile.city && (
                      <div className="flex items-center text-sm text-gray-600">
                        <span className="w-3 h-3 bg-emerald-400 rounded-full mr-3"></span>
                        {currentUserProfile.city}
                        {currentUserProfile.state && `, ${currentUserProfile.state}`}
                      </div>
                    )}

                    {currentUserProfile.religion && (
                      <div className="flex items-center text-sm text-gray-600">
                        <span className="w-3 h-3 bg-emerald-300 rounded-full mr-3"></span>
                        {currentUserProfile.religion}
                      </div>
                    )}

                    {currentUserProfile.education && (
                      <div className="flex items-center text-sm text-gray-600">
                        <span className="w-3 h-3 bg-emerald-200 rounded-full mr-3"></span>
                        {currentUserProfile.education}
                      </div>
                    )}

                    {currentUserProfile.occupation && (
                      <div className="flex items-center text-sm text-gray-600">
                        <span className="w-3 h-3 bg-emerald-100 rounded-full mr-3"></span>
                        {currentUserProfile.occupation}
                      </div>
                    )}
                  </div>

                  <Link href="/myprofile">
                    <button className="w-full bg-emerald-900 text-white py-3 rounded-lg text-sm font-semibold hover:bg-emerald-800 transition-colors">
                      Edit Profile
                    </button>
                  </Link>
                </div>
              </div>
            ) : (
              <div className="text-center py-16">
                <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">👤</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">No profile found</h3>
                <p className="text-sm text-gray-600 mb-2">
                  Your profile is not approved yet by the Admin. 
                </p>
                <p className="text-xs text-gray-500 mb-6">
                  User ID: {currentUserId || 'Not found'}
                </p>
                <Link href="/myprofile">
                  <button className="bg-emerald-900 text-white py-2.5 px-6 rounded-lg font-semibold text-sm hover:bg-emerald-800 transition-colors">
                    Go to Profile Page
                  </button>
                </Link>
              </div>
            )}
          </div>
        ) : (
          // ALL PROFILES VIEW
          <>
            <div className="mb-4">
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
                <input
                  type="text"
                  placeholder="Search by name or religion..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-900 focus:border-emerald-900"
                />
              </div>
            </div>

            <div className="flex items-center gap-6 mb-6 text-sm">
              <div className="flex items-center gap-2">
                <span className="text-gray-600">Available:</span>
                <span className="font-bold text-emerald-900">{profiles.length}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-gray-600">Showing:</span>
                <span className="font-bold text-emerald-900">{filteredProfiles.length}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-gray-600">Verified:</span>
                <span className="font-bold text-emerald-900">100%</span>
              </div>
            </div>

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
                        return firstImage && firstImage.startsWith('data:image') ? (
                          <div className="w-full aspect-square rounded-lg overflow-hidden border-2 border-emerald-100">
                            <img
                              src={firstImage}
                              alt={`${profile.firstName}'s profile`}
                              className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                            />
                          </div>
                        ) : (
                          <div className="w-full aspect-square bg-gradient-to-br from-emerald-800 to-emerald-600 rounded-lg flex items-center justify-center">
                            <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm text-3xl">
                              {profile.gender === 'bride' || profile.gender === 'female' ? '👰' : '🤵'}
                            </div>
                          </div>
                        );
                      })()}
                    </div>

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

                        {profile.education && (
                          <div className="flex items-center text-xs text-gray-600 truncate">
                            <span className="w-2 h-2 bg-emerald-200 rounded-full mr-2"></span>
                            <span className="truncate">{profile.education}</span>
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
                <h3 className="text-xl font-bold text-gray-900 mb-3">No profiles found</h3>
                <p className="text-sm text-gray-600 mb-6">
                  {searchTerm 
                    ? 'Try adjusting your search or check back later'
                    : 'No other verified profiles available at the moment'}
                </p>
                <button 
                  onClick={() => setSearchTerm('')}
                  className="bg-emerald-900 text-white py-2.5 px-6 rounded-lg font-semibold text-sm hover:bg-emerald-800 transition-colors"
                >
                  Clear Search
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}