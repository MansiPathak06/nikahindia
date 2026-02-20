"use client";
import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import axios from "axios";

export default function ProfileDetail() {
  const { id } = useParams();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedImage, setSelectedImage] = useState(0);

  useEffect(() => {
    if (id) fetchProfile();
  }, [id]);

  const fetchProfile = async () => {
    try {
const response = await axios.get(
  `${process.env.NEXT_PUBLIC_API_URL}/api/profiles/${id}`,
);

      setProfile(response.data);
      setError(null);
    } catch (err) {
      console.error("Profile error:", err.response?.data || err.message);
      setError(err.response?.data?.message || "Failed to load profile");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="w-10 h-10 border-3 border-emerald-900 border-t-transparent rounded-full animate-spin mx-auto mb-2"></div>
          <p className="text-xs text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (error || !profile) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center max-w-sm px-4">
          <div className="w-14 h-14 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-2">
            <span className="text-2xl">😕</span>
          </div>
          <h2 className="text-lg font-bold text-gray-900 mb-1">Profile Not Found</h2>
          <p className="text-xs text-gray-600 mb-3">{error || "This profile may have been removed."}</p>
          <Link href="/userdashboard">
            <button className="bg-emerald-900 text-white px-5 py-2 rounded-lg font-semibold text-xs hover:bg-emerald-800 transition-all">
              ← Back
            </button>
          </Link>
        </div>
      </div>
    );
  }

  // Get all available profile pictures
  const availableImages = [
    profile.profilePicture1,
    profile.profilePicture2,
    profile.profilePicture3,
    profile.profilePicture4
  ].filter(img => img && img.startsWith('data:image'));

  const InfoRow = ({ label, value }) =>
    value ? (
      <div className="flex justify-between py-1.5 border-b border-gray-100 last:border-0">
        <span className="text-xs text-gray-500">{label}</span>
        <span className="text-xs font-semibold text-gray-900 text-right">{value}</span>
      </div>
    ) : null;

  const Section = ({ title, children }) => (
    <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
      <div className="bg-gray-50 px-3 py-1.5 border-b border-gray-200">
        <h3 className="text-xs font-bold text-gray-900">{title}</h3>
      </div>
      <div className="p-3">
        {children}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 py-3">
      <div className="max-w-5xl mx-auto px-3">
        {/* Back Button */}
        <Link href="/userdashboard" className="inline-flex items-center mb-3 text-emerald-900 hover:text-emerald-700 font-semibold text-xs">
          <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back
        </Link>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
          {/* LEFT - Image Gallery */}
          <div className="lg:col-span-4">
            <div className="bg-white rounded-lg border border-gray-200 p-3">
              {availableImages.length > 0 ? (
                <>
                  {/* Main Circular Image */}
                  <div className="relative w-full aspect-square mb-3">
                    <div className="w-full h-full rounded-full overflow-hidden border-4 border-gray-200 bg-gray-100">
                      <img 
                        src={availableImages[selectedImage]} 
                        alt={`${profile.firstName}'s photo`}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          console.error('Image failed to load');
                          e.target.style.display = 'none';
                        }}
                      />
                    </div>
                    
                    {/* Image Counter */}
                    <div className="absolute top-2 right-2 bg-black/70 text-white px-2 py-0.5 rounded-full text-xs font-semibold">
                      {selectedImage + 1}/{availableImages.length}
                    </div>
                  </div>
                  
                  {/* Circular Thumbnail Gallery */}
                  {availableImages.length > 1 && (
                    <div className="grid grid-cols-4 gap-2">
                      {availableImages.map((img, index) => (
                        <button
                          key={index}
                          onClick={() => setSelectedImage(index)}
                          className={`aspect-square rounded-full overflow-hidden border-2 transition-all ${
                            selectedImage === index 
                              ? 'border-emerald-600 ring-2 ring-emerald-200' 
                              : 'border-gray-300 hover:border-emerald-400'
                          }`}
                        >
                          <img 
                            src={img} 
                            alt={`Thumbnail ${index + 1}`}
                            className="w-full h-full object-cover"
                          />
                        </button>
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <div className="w-full aspect-square rounded-full bg-gradient-to-br from-emerald-600 to-teal-600 flex items-center justify-center border-4 border-gray-200">
                  <span className="text-5xl">
                    {profile.gender === 'bride' || profile.gender === 'female' ? '👰' : '🤵'}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* RIGHT - Profile Info */}
          <div className="lg:col-span-8 space-y-3">
            {/* Header */}
            <div className="bg-white rounded-lg border border-gray-200 p-3">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h1 className="text-xl font-bold text-gray-900 mb-1">
                    {profile.firstName} {profile.lastName}
                  </h1>
                  <div className="flex flex-wrap gap-1.5 text-xs">
                    {profile.city && (
                      <span className="bg-blue-100 text-blue-800 px-2 py-0.5 rounded-full font-semibold">
                        {profile.city}
                      </span>
                    )}
                    {profile.maritalStatus && (
                      <span className="bg-purple-100 text-purple-800 px-2 py-0.5 rounded-full font-semibold">
                        {profile.maritalStatus}
                      </span>
                    )}
                  </div>
                </div>
                {profile.aadharCardMasked && (
                  <div className="bg-green-50 border border-green-300 rounded px-2 py-1 flex items-center gap-1">
                    <svg className="w-3 h-3 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span className="text-[10px] font-bold text-green-700">Verified</span>
                  </div>
                )}
              </div>

              {profile.aboutMe && (
                <div className="mt-2 p-2 bg-gray-50 rounded border border-gray-200">
                  <p className="text-xs text-gray-700 leading-relaxed">{profile.aboutMe}</p>
                </div>
              )}
            </div>

            {/* Details Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <Section title="Basic Details">
                <InfoRow label="Gender" value={profile.gender} />
                <InfoRow label="Height" value={profile.height} />
                <InfoRow label="Weight" value={profile.weight} />
                <InfoRow label="Religion" value={profile.religion} />
                <InfoRow label="Caste" value={profile.caste} />
                <InfoRow label="Mother Tongue" value={profile.motherTongue} />
                <InfoRow 
                  label="DOB" 
                  value={profile.dateOfBirth ? new Date(profile.dateOfBirth).toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' }) : null}
                />
              </Section>

              <Section title="Location">
                <InfoRow label="Country" value={profile.country} />
                <InfoRow label="State" value={profile.state} />
                <InfoRow label="City" value={profile.city} />
                <InfoRow label="Address" value={profile.address} />
                <InfoRow label="Residency" value={profile.residencyStatus} />
              </Section>

              <Section title="Education & Career">
                <InfoRow label="Education" value={profile.education} />
                <InfoRow label="Occupation" value={profile.occupation} />
                <InfoRow label="Employed In" value={profile.employedIn} />
                <InfoRow label="Annual Income" value={profile.annualIncome} />
                {profile.educationDetails && (
                  <div className="mt-2 pt-2 border-t border-gray-200">
                    <p className="text-xs text-gray-600">{profile.educationDetails}</p>
                  </div>
                )}
              </Section>

              <Section title="Family">
                <InfoRow label="Father's Job" value={profile.fatherOccupation} />
                <InfoRow label="Mother's Job" value={profile.motherOccupation} />
                <InfoRow label="Siblings" value={profile.siblings} />
                <InfoRow label="Family Type" value={profile.familyType} />
                <InfoRow label="Family Values" value={profile.familyValues} />
              </Section>

              <Section title="Lifestyle">
                <InfoRow label="Diet" value={profile.diet} />
                <InfoRow label="Smoking" value={profile.smoking} />
                <InfoRow label="Drinking" value={profile.drinking} />
              </Section>
            </div>

            {/* Contact Section */}
            <div className="bg-gradient-to-r from-emerald-900 to-teal-900 text-white p-3 rounded-lg">
              <div className="flex items-start gap-2 mb-3">
                <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="text-lg">💝</span>
                </div>
                <div>
                  <h3 className="text-sm font-bold mb-0.5">Interested in this profile?</h3>
                  <p className="text-xs opacity-90">Connect with {profile.firstName} today</p>
                </div>
              </div>
              
              {profile.phoneNumber && (
                <div className="mb-3 bg-white/10 backdrop-blur-sm p-2 rounded border border-white/20">
                  <div className="flex items-center gap-2">
                    <span className="text-base">📱</span>
                    <div>
                      <div className="text-[10px] opacity-70">Contact</div>
                      <div className="text-sm font-bold">{profile.phoneNumber}</div>
                    </div>
                  </div>
                </div>
              )}
              
              <div className="flex gap-2">
                {profile.phoneNumber ? (
                  <a 
                    href={`https://wa.me/91${profile.phoneNumber.replace(/\D/g, '')}?text=Hi ${profile.firstName}, I found your profile on Nikah India and would like to connect.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1"
                  >
                    <button className="w-full bg-white text-emerald-900 py-2 px-3 rounded-lg font-bold text-xs shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-1.5">
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                      </svg>
                      WhatsApp
                    </button>
                  </a>
                ) : (
                  <button disabled className="flex-1 bg-white/20 text-white/60 py-2 px-3 rounded-lg font-bold text-xs cursor-not-allowed">
                    No Contact
                  </button>
                )}
                <Link href="/register">
                  <button className="bg-white/10 backdrop-blur-sm py-2 px-3 rounded-lg font-bold text-xs border border-white/30 hover:bg-white/20 transition-all">
                    Create Profile
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}