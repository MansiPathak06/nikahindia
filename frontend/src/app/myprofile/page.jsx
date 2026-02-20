'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import axios from 'axios';
import { useRouter } from 'next/navigation';

export default function MyProfile() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({});
  const [imagePreviews, setImagePreviews] = useState([null, null, null, null]);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const router = useRouter();

  useEffect(() => { fetchMyProfile(); }, []);

  const fetchMyProfile = async () => {
    try {
      const response = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/api/user/profile`, { withCredentials: true });
      setProfile(response.data);
      setFormData(response.data);
      setImagePreviews([
        response.data.profilePicture1 || null,
        response.data.profilePicture2 || null,
        response.data.profilePicture3 || null,
        response.data.profilePicture4 || null
      ]);
    } catch (err) {
      console.error('Error fetching profile:', err);
      if (err.response?.status === 401) router.push('/login');
    } finally {
      setLoading(false);
    }
  };

  const handleImageUpload = (e, index) => {
    const file = e.target.files[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) { alert('Please upload an image file'); return; }
    if (file.size > 5 * 1024 * 1024) { alert('Image size should be less than 5MB'); return; }
    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        const MAX_WIDTH = 500, MAX_HEIGHT = 500;
        let width = img.width, height = img.height;
        if (width > height) { if (width > MAX_WIDTH) { height *= MAX_WIDTH / width; width = MAX_WIDTH; } }
        else { if (height > MAX_HEIGHT) { width *= MAX_HEIGHT / height; height = MAX_HEIGHT; } }
        canvas.width = width; canvas.height = height;
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
        ctx.drawImage(img, 0, 0, width, height);
        const base64String = canvas.toDataURL('image/jpeg', 0.85);
        const newPreviews = [...imagePreviews];
        newPreviews[index] = base64String;
        setImagePreviews(newPreviews);
        updateField(`profilePicture${index + 1}`, base64String);
      };
      img.src = event.target.result;
    };
    reader.readAsDataURL(file);
  };

  const removeImage = (index) => {
    const newPreviews = [...imagePreviews];
    newPreviews[index] = null;
    setImagePreviews(newPreviews);
    updateField(`profilePicture${index + 1}`, null);
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`${process.env.NEXT_PUBLIC_API_URL}/api/user/profile`, formData, { withCredentials: true });
      alert('Profile updated successfully!');
      setProfile(formData);
      setEditing(false);
      window.scrollTo(0, 0);
    } catch (err) {
      console.error('Update error:', err);
      alert('Failed to update profile');
    }
  };

  const updateField = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="text-center">
          <div className="w-10 h-10 border-4 border-emerald-100 border-t-emerald-700 rounded-full animate-spin mx-auto mb-3"></div>
          <p className="text-xs text-emerald-800 tracking-wide font-medium">Loading your profile...</p>
        </div>
      </div>
    );
  }

  const availableImages = imagePreviews.filter(img => img && img.startsWith('data:image'));
  const displayImage = availableImages[selectedImageIndex] || availableImages[0];

  const InfoChip = ({ icon, label, value }) =>
    value ? (
      <div className="flex items-center gap-2 bg-white border border-emerald-100 rounded-lg px-3 py-2 shadow-sm hover:shadow-md hover:border-emerald-300 transition-all">
        <span className="text-base flex-shrink-0">{icon}</span>
        <div className="min-w-0">
          <div className="text-[10px] font-semibold text-emerald-500 uppercase tracking-wider leading-none mb-0.5">{label}</div>
          <div className="text-xs font-semibold text-emerald-900 truncate">{value}</div>
        </div>
      </div>
    ) : null;

  const SectionHeader = ({ title }) => (
    <div className="flex items-center gap-2 mb-3">
      <h3 className="text-xs font-bold text-emerald-900 uppercase tracking-widest whitespace-nowrap">{title}</h3>
      <div className="flex-1 h-px bg-gradient-to-r from-emerald-200 to-transparent"></div>
    </div>
  );

  const InputField = ({ label, field, type = 'text', placeholder = '' }) => (
    <div>
      <label className="block text-[10px] font-bold text-emerald-700 uppercase tracking-wider mb-1">{label}</label>
      <input
        type={type}
        value={field === 'dateOfBirth' ? (formData[field]?.split('T')[0] || '') : (formData[field] || '')}
        onChange={(e) => updateField(field, e.target.value)}
        placeholder={placeholder}
        className="w-full px-2.5 py-1.5 text-xs border border-emerald-200 rounded-lg focus:ring-2 focus:ring-emerald-400 focus:border-emerald-400 focus:outline-none"
      />
    </div>
  );

  const SelectField = ({ label, field, options }) => (
    <div>
      <label className="block text-[10px] font-bold text-emerald-700 uppercase tracking-wider mb-1">{label}</label>
      <select value={formData[field] || ''} onChange={(e) => updateField(field, e.target.value)}
        className="w-full px-2.5 py-1.5 text-xs border border-emerald-200 rounded-lg focus:ring-2 focus:ring-emerald-400 focus:border-emerald-400 focus:outline-none bg-white">
        {options.map(([val, text]) => <option key={val} value={val}>{text}</option>)}
      </select>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-emerald-50/30 to-teal-50/20 py-5">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Back Button */}
        <Link href="/userdashboard" className="inline-flex items-center mb-4 text-emerald-700 hover:text-emerald-900 font-semibold text-xs tracking-wide group">
          <svg className="w-4 h-4 mr-1.5 group-hover:-translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
          </svg>
          Back to Dashboard
        </Link>

        {/* ===== MAIN TWO-COLUMN LAYOUT ===== */}
        <div className="flex flex-col lg:flex-row gap-4 items-start">

          {/* ===================== LEFT PANEL – IMAGE ===================== */}
          <div className="w-full lg:w-80 lg:flex-shrink-0 lg:sticky lg:top-5">
            <div className="bg-white rounded-2xl shadow-md border border-emerald-100 overflow-hidden">

              {/* Large circular image area */}
              <div className="relative bg-gradient-to-br from-emerald-50 via-teal-50 to-emerald-100 flex flex-col items-center justify-center pt-8 pb-5 px-6">
                {/* outer glow ring */}
                <div className="relative mb-4">
                  <div className="absolute inset-0 rounded-full bg-gradient-to-br from-emerald-300 to-teal-400 blur-md opacity-30 scale-110"></div>
                  <div className="relative w-52 h-52 rounded-full p-1 bg-gradient-to-br from-emerald-400 to-teal-500 shadow-2xl">
                    <div className="w-full h-full rounded-full overflow-hidden bg-white border-4 border-white">
                      {availableImages.length > 0 ? (
                        <img src={displayImage} alt="Profile" className="w-full h-full object-cover" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-6xl bg-gradient-to-br from-emerald-100 to-teal-100">
                          {profile.gender === 'bride' || profile.gender === 'female' ? '👰' : '🤵'}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Image counter badge */}
                  {availableImages.length > 1 && (
                    <div className="absolute top-1 right-1 bg-emerald-700 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-lg">
                      {selectedImageIndex + 1}/{availableImages.length}
                    </div>
                  )}

                  {/* Arrow navigation */}
                  {availableImages.length > 1 && (
                    <>
                      <button
                        onClick={() => setSelectedImageIndex((selectedImageIndex - 1 + availableImages.length) % availableImages.length)}
                        className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 bg-white rounded-full p-1.5 shadow-lg border border-emerald-100 text-emerald-700 hover:bg-emerald-50 transition-all hover:scale-110"
                      >
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
                        </svg>
                      </button>
                      <button
                        onClick={() => setSelectedImageIndex((selectedImageIndex + 1) % availableImages.length)}
                        className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 bg-white rounded-full p-1.5 shadow-lg border border-emerald-100 text-emerald-700 hover:bg-emerald-50 transition-all hover:scale-110"
                      >
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                        </svg>
                      </button>
                    </>
                  )}
                </div>

                {/* Dot indicators */}
                {availableImages.length > 1 && (
                  <div className="flex gap-1.5 mb-1">
                    {availableImages.map((_, i) => (
                      <button key={i} onClick={() => setSelectedImageIndex(i)}
                        className={`rounded-full transition-all duration-200 ${selectedImageIndex === i ? 'w-5 h-2 bg-emerald-600' : 'w-2 h-2 bg-emerald-200 hover:bg-emerald-400'}`}
                      />
                    ))}
                  </div>
                )}
              </div>

              {/* Name & quick tags */}
              <div className="px-4 py-3 text-center border-t border-emerald-50">
                <h1 className="text-base font-bold text-emerald-900 leading-tight">
                  {profile.firstName} {profile.lastName}
                </h1>
                <div className="flex flex-wrap justify-center gap-1 mt-1.5">
                  {profile.age && <span className="text-[10px] text-emerald-700 font-semibold bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-100">🎂 {profile.age} yrs</span>}
                  {profile.city && <span className="text-[10px] text-emerald-700 font-semibold bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-100">📍 {profile.city}</span>}
                  {profile.religion && <span className="text-[10px] text-emerald-700 font-semibold bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-100">🕉️ {profile.religion}</span>}
                  {profile.education && <span className="text-[10px] text-emerald-700 font-semibold bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-100">🎓 {profile.education}</span>}
                </div>
              </div>

              {/* Thumbnail strip – view mode */}
              {!editing && availableImages.length > 1 && (
                <div className="px-4 pb-3">
                  <div className="flex gap-2 justify-center">
                    {availableImages.map((img, index) => (
                      <button key={index} onClick={() => setSelectedImageIndex(index)}
                        className={`w-11 h-11 rounded-xl overflow-hidden border-2 flex-shrink-0 transition-all ${
                          selectedImageIndex === index
                            ? 'border-emerald-500 ring-2 ring-emerald-200 scale-110'
                            : 'border-gray-200 hover:border-emerald-300 opacity-60 hover:opacity-100'
                        }`}
                      >
                        <img src={img} alt="" className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Photo upload grid – edit mode */}
              {editing && (
                <div className="px-4 pb-3">
                  <p className="text-[10px] font-bold text-emerald-700 uppercase tracking-wider mb-2 text-center">Manage Photos</p>
                  <div className="grid grid-cols-4 gap-1.5">
                    {[0, 1, 2, 3].map((index) => (
                      <div key={index} className="relative">
                        {imagePreviews[index] ? (
                          <div className="relative">
                            <div className="w-full aspect-square rounded-lg overflow-hidden border-2 border-emerald-200">
                              <img src={imagePreviews[index]} alt={`Profile ${index + 1}`} className="w-full h-full object-cover" />
                            </div>
                            <button type="button" onClick={() => removeImage(index)}
                              className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full p-0.5 shadow hover:bg-red-600 transition-colors">
                              <svg className="w-2.5 h-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                              </svg>
                            </button>
                            <span className="absolute bottom-0.5 left-0.5 bg-black/50 text-white text-[8px] px-1 rounded font-bold">{index + 1}</span>
                          </div>
                        ) : (
                          <label className="cursor-pointer block">
                            <div className="w-full aspect-square rounded-lg border-2 border-dashed border-emerald-200 hover:border-emerald-500 flex flex-col items-center justify-center bg-emerald-50/50 hover:bg-emerald-50 transition-all">
                              <svg className="w-4 h-4 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                              </svg>
                              <span className="text-[8px] text-emerald-500 font-bold mt-0.5">{index + 1}</span>
                            </div>
                            <input type="file" accept="image/*" onChange={(e) => handleImageUpload(e, index)} className="hidden" />
                          </label>
                        )}
                      </div>
                    ))}
                  </div>
                  <p className="text-[9px] text-gray-400 mt-1.5 text-center">JPG, PNG or GIF · Max 5MB each</p>
                </div>
              )}

              {/* Edit / Cancel button */}
              <div className="px-4 pb-4">
                <button
                  onClick={() => setEditing(!editing)}
                  className={`w-full py-2 rounded-xl text-xs font-bold tracking-wide transition-all ${
                    editing
                      ? 'bg-gray-100 text-gray-600 hover:bg-gray-200 border border-gray-200'
                      : 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white hover:from-emerald-700 hover:to-teal-700 shadow hover:shadow-md'
                  }`}
                >
                  {editing ? '✕ Cancel Editing' : '✎ Edit Profile'}
                </button>
              </div>
            </div>
          </div>

          {/* ===================== RIGHT PANEL – DETAILS ===================== */}
          <div className="flex-1 min-w-0">
            <div className="bg-white rounded-2xl shadow-md border border-emerald-100 overflow-hidden">
              <div className="p-5 md:p-6">

                {editing ? (
                  // ==================== EDIT MODE ====================
                  <form onSubmit={handleUpdate} className="space-y-5">

                    <div className="bg-emerald-50 p-3.5 rounded-xl border border-emerald-100">
                      <label className="block text-[10px] font-bold text-emerald-700 uppercase tracking-wider mb-1.5">About Me</label>
                      <textarea
                        value={formData.aboutMe || ''}
                        onChange={(e) => updateField('aboutMe', e.target.value)}
                        rows={3}
                        placeholder="Tell others about yourself..."
                        className="w-full px-3 py-2 text-xs border border-emerald-200 rounded-lg focus:ring-2 focus:ring-emerald-400 focus:border-emerald-400 focus:outline-none resize-none bg-white"
                      />
                    </div>

                    <div>
                      <SectionHeader title="Basic Details" />
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-2.5">
                        <InputField label="First Name" field="firstName" />
                        <InputField label="Last Name" field="lastName" />
                        <InputField label="Phone Number" field="phoneNumber" type="tel" />
                        <InputField label="Date of Birth" field="dateOfBirth" type="date" />
                        <SelectField label="Height" field="height" options={[['','Select height'],["4'0-4'5","4'0\" - 4'5\""],["4'6-5'0","4'6\" - 5'0\""],["5'1-5'5","5'1\" - 5'5\""],["5'6-5'10","5'6\" - 5'10\""],["5'11-6'2","5'11\" - 6'2\""],["6'3+","6'3\" and above"]]} />
                        <SelectField label="Marital Status" field="maritalStatus" options={[['','Select status'],['never_married','Never Married'],['divorced','Divorced'],['widowed','Widowed']]} />
                        <SelectField label="Religion" field="religion" options={[['','Select religion'],['islam','Islam'],['hinduism','Hinduism'],['christianity','Christianity'],['sikhism','Sikhism'],['other','Other']]} />
                        <SelectField label="Mother Tongue" field="motherTongue" options={[['','Select language'],['hindi','Hindi'],['urdu','Urdu'],['english','English'],['punjabi','Punjabi'],['other','Other']]} />
                        <InputField label="Caste" field="caste" placeholder="Enter caste" />
                      </div>
                    </div>

                    <div>
                      <SectionHeader title="Location" />
                      <div className="w-full md:w-1/2">
                        <InputField label="City" field="city" placeholder="Enter city" />
                      </div>
                    </div>

                    <div>
                      <SectionHeader title="Education & Career" />
                      <div className="w-full md:w-1/2">
                        <InputField label="Education" field="education" placeholder="e.g., Bachelor's, Master's" />
                      </div>
                    </div>

                    <div>
                      <SectionHeader title="Family Background" />
                      <div className="grid grid-cols-2 gap-2.5">
                        <InputField label="Father's Occupation" field="fatherOccupation" />
                        <InputField label="Mother's Occupation" field="motherOccupation" />
                        <InputField label="Siblings" field="siblings" placeholder="e.g., 1 Brother, 1 Sister" />
                        <InputField label="Family Type" field="familyType" placeholder="e.g., Joint, Nuclear" />
                      </div>
                    </div>

                    <div>
                      <SectionHeader title="Lifestyle" />
                      <div className="grid grid-cols-3 gap-2.5">
                        <SelectField label="Diet" field="diet" options={[['','Select diet'],['vegetarian','Vegetarian'],['non-vegetarian','Non-Vegetarian'],['vegan','Vegan'],['eggetarian','Eggetarian']]} />
                        <SelectField label="Smoking" field="smoking" options={[['','Select'],['no','No'],['occasionally','Occasionally'],['yes','Yes']]} />
                        <SelectField label="Drinking" field="drinking" options={[['','Select'],['no','No'],['occasionally','Occasionally'],['yes','Yes']]} />
                      </div>
                    </div>

                    <div className="flex gap-2 pt-1">
                      <button type="submit"
                        className="flex-1 bg-gradient-to-r from-emerald-600 to-teal-600 text-white py-2.5 rounded-xl font-bold text-xs tracking-wide shadow hover:from-emerald-700 hover:to-teal-700 hover:shadow-md transition-all">
                        Save All Changes
                      </button>
                      <button type="button"
                        onClick={() => {
                          setEditing(false);
                          setFormData(profile);
                          setImagePreviews([profile.profilePicture1||null,profile.profilePicture2||null,profile.profilePicture3||null,profile.profilePicture4||null]);
                        }}
                        className="px-5 bg-gray-100 text-gray-600 py-2.5 rounded-xl font-bold text-xs tracking-wide hover:bg-gray-200 border border-gray-200 transition-all">
                        Cancel
                      </button>
                    </div>
                  </form>
                ) : (
                  // ==================== VIEW MODE ====================
                  <>
                    {profile.aboutMe && (
                      <div className="mb-5 bg-gradient-to-br from-emerald-50 to-teal-50/50 p-3.5 rounded-xl border border-emerald-100">
                        <h3 className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest mb-1.5">About Me</h3>
                        <p className="text-xs text-emerald-800 leading-relaxed">{profile.aboutMe}</p>
                      </div>
                    )}

                    <div className="mb-5">
                      <SectionHeader title="Basic Details" />
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                        <InfoChip icon="⚧" label="Gender" value={profile.gender} />
                        <InfoChip icon="📏" label="Height" value={profile.height} />
                        <InfoChip icon="⚖️" label="Weight" value={profile.weight} />
                        <InfoChip icon="💍" label="Marital Status" value={profile.maritalStatus} />
                        <InfoChip icon="🕉️" label="Religion" value={profile.religion} />
                        <InfoChip icon="👥" label="Caste" value={profile.caste} />
                        <InfoChip icon="🗣️" label="Mother Tongue" value={profile.motherTongue} />
                        <InfoChip icon="📱" label="Phone" value={profile.phoneNumber} />
                        <InfoChip icon="🎂" label="Date of Birth" value={profile.dateOfBirth ? new Date(profile.dateOfBirth).toLocaleDateString() : null} />
                      </div>
                    </div>

                    <div className="mb-5">
                      <SectionHeader title="Location" />
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                        <InfoChip icon="🌍" label="Country" value={profile.country} />
                        <InfoChip icon="🗺️" label="State" value={profile.state} />
                        <InfoChip icon="🏙️" label="City" value={profile.city} />
                        <InfoChip icon="🏠" label="Residency" value={profile.residencyStatus} />
                      </div>
                    </div>

                    <div className="mb-5">
                      <SectionHeader title="Education & Career" />
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                        <InfoChip icon="🎓" label="Education" value={profile.education} />
                        <InfoChip icon="💼" label="Occupation" value={profile.occupation} />
                        <InfoChip icon="🏢" label="Employed In" value={profile.employedIn} />
                        <InfoChip icon="💰" label="Annual Income" value={profile.annualIncome} />
                      </div>
                      {profile.educationDetails && (
                        <div className="mt-2 bg-emerald-50 px-3 py-2 rounded-lg border border-emerald-100">
                          <div className="text-[10px] font-bold text-emerald-600 uppercase tracking-wider mb-0.5">Education Details</div>
                          <p className="text-xs text-emerald-800">{profile.educationDetails}</p>
                        </div>
                      )}
                    </div>

                    <div className="mb-5">
                      <SectionHeader title="Family Background" />
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                        <InfoChip icon="👨‍💼" label="Father's Occupation" value={profile.fatherOccupation} />
                        <InfoChip icon="👩‍💼" label="Mother's Occupation" value={profile.motherOccupation} />
                        <InfoChip icon="👨‍👩‍👧‍👦" label="Siblings" value={profile.siblings} />
                        <InfoChip icon="🏡" label="Family Type" value={profile.familyType} />
                        <InfoChip icon="❤️" label="Family Values" value={profile.familyValues} />
                      </div>
                    </div>

                    <div>
                      <SectionHeader title="Lifestyle" />
                      <div className="grid grid-cols-3 gap-2">
                        <InfoChip icon="🥗" label="Diet" value={profile.diet} />
                        <InfoChip icon="🚭" label="Smoking" value={profile.smoking} />
                        <InfoChip icon="🍺" label="Drinking" value={profile.drinking} />
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}