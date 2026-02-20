"use client";
import { useState, useEffect } from "react";

const BasicDetails = ({ formData, updateFormData, nextStep }) => {
  const [imagePreviews, setImagePreviews] = useState([null, null, null, null]);

  // Load existing images from formData on mount
  useEffect(() => {
    const previews = [
      formData.profilePicture1 || null,
      formData.profilePicture2 || null,
      formData.profilePicture3 || null,
      formData.profilePicture4 || null,
    ];
    setImagePreviews(previews);
  }, []);

  const handleImageUpload = (e, index) => {
    const file = e.target.files[0];
    
    if (!file) return;
    
    if (!file.type.startsWith('image/')) {
      alert('Please upload an image file');
      return;
    }
    
    if (file.size > 5 * 1024 * 1024) {
      alert('Image size should be less than 5MB');
      return;
    }
    
    const reader = new FileReader();
    
    reader.onload = (event) => {
      const img = new Image();
      
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        
        // SMALLER dimensions for better database storage
        const MAX_WIDTH = 500;
        const MAX_HEIGHT = 500;
        
        let width = img.width;
        let height = img.height;
        
        if (width > height) {
          if (width > MAX_WIDTH) {
            height *= MAX_WIDTH / width;
            width = MAX_WIDTH;
          }
        } else {
          if (height > MAX_HEIGHT) {
            width *= MAX_HEIGHT / height;
            height = MAX_HEIGHT;
          }
        }
        
        canvas.width = width;
        canvas.height = height;
        
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
        ctx.drawImage(img, 0, 0, width, height);
        
        // Lower quality but still good - 0.85 instead of 0.95
        const base64String = canvas.toDataURL('image/jpeg', 0.85);
        
        // Check size
        const sizeInKB = Math.round(base64String.length / 1024);
        console.log(`✅ Image ${index + 1} processed:`, {
          dimensions: `${width}x${height}`,
          base64Size: `${sizeInKB} KB`,
          originalSize: `${Math.round(file.size / 1024)} KB`
        });
        
        // Warn if too large
        if (sizeInKB > 1000) {
          console.warn('⚠️ Large image detected. May cause issues.');
        }
        
        // Update preview state
        const newPreviews = [...imagePreviews];
        newPreviews[index] = base64String;
        setImagePreviews(newPreviews);
        
        // Update form data
        updateFormData(`profilePicture${index + 1}`, base64String);
      };
      
      img.onerror = () => {
        alert('Failed to load image. Please try another image.');
      };
      
      img.src = event.target.result;
    };
    
    reader.onerror = () => {
      alert('Failed to read file. Please try again.');
    };
    
    reader.readAsDataURL(file);
  };

  const removeImage = (index) => {
    const newPreviews = [...imagePreviews];
    newPreviews[index] = null;
    setImagePreviews(newPreviews);
    updateFormData(`profilePicture${index + 1}`, null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validation: Check if all 4 pictures are uploaded
    const uploadedCount = imagePreviews.filter(img => img !== null).length;
    if (uploadedCount < 4) {
      alert(`Please upload all 4 pictures. You have uploaded ${uploadedCount} out of 4.`);
      return;
    }
    
    nextStep();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Profile Pictures Upload Section - 4 Pictures Required */}
      <div className="mb-6 pb-6 border-b border-gray-200">
        <label className="block text-gray-700 font-semibold mb-2 text-center">
          Profile Pictures <span className="text-emerald-900">*</span>
        </label>
        <p className="text-sm text-gray-600 text-center mb-4">
          Upload 4 clear photos (All 4 are mandatory)
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[0, 1, 2, 3].map((index) => (
            <div key={index} className="flex flex-col items-center">
              <div className="relative">
                {imagePreviews[index] ? (
                  <div className="relative">
                    <div className="w-32 h-32 rounded-lg overflow-hidden border-4 border-emerald-200 shadow-md">
                      <img
                        src={imagePreviews[index]}
                        alt={`Profile ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => removeImage(index)}
                      className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1.5 shadow-md hover:bg-red-600 transition-colors"
                    >
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M6 18L18 6M6 6l12 12"
                        />
                      </svg>
                    </button>
                  </div>
                ) : (
                  <label className="cursor-pointer">
                    <div className="w-32 h-32 rounded-lg border-2 border-dashed border-gray-300 hover:border-emerald-600 flex flex-col items-center justify-center bg-gray-50 hover:bg-emerald-50 transition-all">
                      <svg
                        className="w-10 h-10 text-gray-400"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                        />
                      </svg>
                      <span className="mt-2 text-xs text-gray-500 font-medium">
                        Photo {index + 1}
                      </span>
                    </div>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleImageUpload(e, index)}
                      className="hidden"
                    />
                  </label>
                )}
              </div>
              <p className="mt-1 text-xs text-gray-500 text-center">
                {imagePreviews[index] ? '✓ Uploaded' : 'Required'}
              </p>
            </div>
          ))}
        </div>

        <p className="mt-3 text-xs text-gray-500 text-center">
          JPG, PNG, or GIF (Max 5MB each)
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* First Name */}
        <div>
          <label className="block text-gray-700 font-medium mb-1.5 text-sm">
            First Name <span className="text-emerald-900">*</span>
          </label>
          <input
            type="text"
            placeholder="Enter first name"
            required
            value={formData.firstName || ""}
            onChange={(e) => updateFormData("firstName", e.target.value)}
            className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-900 focus:border-emerald-900"
          />
        </div>

        {/* Last Name */}
        <div>
          <label className="block text-gray-700 font-medium mb-1.5 text-sm">
            Last Name
          </label>
          <input
            type="text"
            placeholder="Enter last name"
            value={formData.lastName || ""}
            onChange={(e) => updateFormData("lastName", e.target.value)}
            className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-900 focus:border-emerald-900"
          />
        </div>

        {/* Email */}
        <div>
          <label className="block text-gray-700 font-medium mb-1.5 text-sm">
            Email <span className="text-emerald-900">*</span>
          </label>
          <input
            type="email"
            placeholder="your@email.com"
            required
            value={formData.email || ""}
            onChange={(e) => updateFormData("email", e.target.value)}
            className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-900 focus:border-emerald-900"
          />
        </div>

        {/* Password */}
        <div>
          <label className="block text-gray-700 font-medium mb-1.5 text-sm">
            Password <span className="text-emerald-900">*</span>
          </label>
          <input
            type="password"
            placeholder="Min 6 characters"
            required
            minLength={6}
            value={formData.password || ""}
            onChange={(e) => updateFormData("password", e.target.value)}
            className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-900 focus:border-emerald-900"
          />
        </div>

        {/* Aadhar Card Number - NEW MANDATORY FIELD */}
        <div className="md:col-span-2">
          <label className="block text-gray-700 font-medium mb-1.5 text-sm">
            Aadhar Card Number <span className="text-emerald-900">*</span>
          </label>
          <input
            type="text"
            placeholder="Enter 12-digit Aadhar number"
            required
            value={formData.aadharCard || ""}
            onChange={(e) => {
              // Only allow numbers and max 12 digits
              const value = e.target.value.replace(/\D/g, '').slice(0, 12);
              updateFormData("aadharCard", value);
            }}
            pattern="[0-9]{12}"
            title="Please enter a valid 12-digit Aadhar number"
            maxLength={12}
            className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-900 focus:border-emerald-900"
          />
          <p className="mt-1 text-xs text-gray-500">
            Enter 12-digit Aadhar card number (mandatory for verification)
          </p>
        </div>

        {/* Gender */}
        <div className="md:col-span-2">
          <label className="block text-gray-700 font-medium mb-1.5 text-sm">
            Gender <span className="text-emerald-900">*</span>
          </label>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => updateFormData("gender", "bride")}
              className={`flex-1 py-2.5 rounded-lg font-semibold text-sm transition duration-200 ${
                formData.gender === "bride"
                  ? "bg-emerald-900 text-white"
                  : "bg-white border-2 border-gray-300 text-gray-700 hover:border-emerald-600"
              }`}
            >
              Bride
            </button>
            <button
              type="button"
              onClick={() => updateFormData("gender", "groom")}
              className={`flex-1 py-2.5 rounded-lg font-semibold text-sm transition duration-200 ${
                formData.gender === "groom"
                  ? "bg-emerald-900 text-white"
                  : "bg-white border-2 border-gray-300 text-gray-700 hover:border-emerald-600"
              }`}
            >
              Groom
            </button>
          </div>
        </div>

        {/* Date of Birth */}
        <div>
          <label className="block text-gray-700 font-medium mb-1.5 text-sm">
            Date of Birth <span className="text-emerald-900">*</span>
          </label>
          <input
            type="date"
            required
            value={formData.dateOfBirth || ""}
            onChange={(e) => updateFormData("dateOfBirth", e.target.value)}
            className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-900 focus:border-emerald-900"
          />
        </div>

        {/* Religion */}
        <div>
          <label className="block text-gray-700 font-medium mb-1.5 text-sm">
            Religion <span className="text-emerald-900">*</span>
          </label>
          <select
            required
            value={formData.religion || ""}
            onChange={(e) => updateFormData("religion", e.target.value)}
            className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-900 focus:border-emerald-900 appearance-none bg-white"
          >
            <option value="">Select religion</option>
            <option value="islam">Islam</option>
            <option value="hinduism">Hinduism</option>
            <option value="christianity">Christianity</option>
            <option value="sikhism">Sikhism</option>
            <option value="other">Other</option>
          </select>
        </div>

        {/* Caste */}
        <div>
          <label className="block text-gray-700 font-medium mb-1.5 text-sm">Caste</label>
          <input
            type="text"
            placeholder="Enter caste"
            value={formData.caste || ""}
            onChange={(e) => updateFormData("caste", e.target.value)}
            className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-900 focus:border-emerald-900"
          />
        </div>

        {/* Mother Tongue */}
        <div>
          <label className="block text-gray-700 font-medium mb-1.5 text-sm">
            Mother Tongue
          </label>
          <select
            value={formData.motherTongue || ""}
            onChange={(e) => updateFormData("motherTongue", e.target.value)}
            className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-900 focus:border-emerald-900 appearance-none bg-white"
          >
            <option value="">Select language</option>
            <option value="hindi">Hindi</option>
            <option value="urdu">Urdu</option>
            <option value="english">English</option>
            <option value="punjabi">Punjabi</option>
            <option value="other">Other</option>
          </select>
        </div>

        {/* Marital Status */}
        <div>
          <label className="block text-gray-700 font-medium mb-1.5 text-sm">
            Marital Status
          </label>
          <select
            value={formData.maritalStatus || ""}
            onChange={(e) => updateFormData("maritalStatus", e.target.value)}
            className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-900 focus:border-emerald-900 appearance-none bg-white"
          >
            <option value="">Select status</option>
            <option value="never_married">Never Married</option>
            <option value="divorced">Divorced</option>
            <option value="widowed">Widowed</option>
          </select>
        </div>

        {/* Height */}
        <div>
          <label className="block text-gray-700 font-medium mb-1.5 text-sm">Height</label>
          <select
            value={formData.height || ""}
            onChange={(e) => updateFormData("height", e.target.value)}
            className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-900 focus:border-emerald-900 appearance-none bg-white"
          >
            <option value="">Select height</option>
            <option value="4'0-4'5">4'0" - 4'5"</option>
            <option value="4'6-5'0">4'6" - 5'0"</option>
            <option value="5'1-5'5">5'1" - 5'5"</option>
            <option value="5'6-5'10">5'6" - 5'10"</option>
            <option value="5'11-6'2">5'11" - 6'2"</option>
            <option value="6'3+">6'3" and above</option>
          </select>
        </div>

        {/* Phone Number */}
        <div>
          <label className="block text-gray-700 font-medium mb-1.5 text-sm">
            Phone Number <span className="text-emerald-900">*</span>
          </label>
          <input
            type="tel"
            placeholder="Enter phone number"
            required
            value={formData.phoneNumber || ""}
            onChange={(e) => updateFormData("phoneNumber", e.target.value)}
            pattern="[0-9]{10}"
            title="Please enter a 10-digit phone number"
            className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-900 focus:border-emerald-900"
          />
          <p className="mt-1 text-xs text-gray-500">
            Enter 10-digit mobile number
          </p>
        </div>
      </div>

      {/* Navigation Buttons */}
      <div className="flex justify-end pt-4">
        <button
          type="submit"
          className="bg-emerald-900 text-white px-6 py-2.5 rounded-lg font-semibold text-sm hover:bg-emerald-800 transition duration-200 flex items-center"
        >
          Next
          <svg
            className="w-4 h-4 ml-2"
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
        </button>
      </div>
    </form>
  );
};

export default BasicDetails;