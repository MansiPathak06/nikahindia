import React from 'react';

const FamilyLifestyle = ({ formData, updateFormData, handleSubmit, prevStep, loading }) => {
  const onSubmit = (e) => {
    e.preventDefault();
    handleSubmit();
  };

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Father's Name */}
        <div>
          <label className="block text-gray-700 font-medium mb-1.5 text-sm">
            Father's Name
          </label>
          <input
            type="text"
            placeholder="Enter father's name"
            value={formData.fatherName || ''}
            onChange={(e) => updateFormData('fatherName', e.target.value)}
            className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-900 focus:border-emerald-900"
          />
        </div>

        {/* Father's Occupation */}
        <div>
          <label className="block text-gray-700 font-medium mb-1.5 text-sm">
            Father's Occupation
          </label>
          <input
            type="text"
            placeholder="Enter father's occupation"
            value={formData.fatherOccupation || ''}
            onChange={(e) => updateFormData('fatherOccupation', e.target.value)}
            className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-900 focus:border-emerald-900"
          />
        </div>

        {/* Mother's Name */}
        <div>
          <label className="block text-gray-700 font-medium mb-1.5 text-sm">
            Mother's Name
          </label>
          <input
            type="text"
            placeholder="Enter mother's name"
            value={formData.motherName || ''}
            onChange={(e) => updateFormData('motherName', e.target.value)}
            className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-900 focus:border-emerald-900"
          />
        </div>

        {/* Mother's Occupation */}
        <div>
          <label className="block text-gray-700 font-medium mb-1.5 text-sm">
            Mother's Occupation
          </label>
          <input
            type="text"
            placeholder="Enter mother's occupation"
            value={formData.motherOccupation || ''}
            onChange={(e) => updateFormData('motherOccupation', e.target.value)}
            className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-900 focus:border-emerald-900"
          />
        </div>

        {/* Number of Siblings */}
        <div>
          <label className="block text-gray-700 font-medium mb-1.5 text-sm">
            Number of Siblings
          </label>
          <input
            type="number"
            min="0"
            placeholder="0"
            value={formData.siblings || ''}
            onChange={(e) => updateFormData('siblings', e.target.value)}
            className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-900 focus:border-emerald-900"
          />
        </div>

        {/* Diet */}
        <div>
          <label className="block text-gray-700 font-medium mb-1.5 text-sm">
            Diet
          </label>
          <select
            value={formData.diet || ''}
            onChange={(e) => updateFormData('diet', e.target.value)}
            className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-900 focus:border-emerald-900 appearance-none bg-white"
          >
            <option value="">Select diet</option>
            <option value="vegetarian">Vegetarian</option>
            <option value="non_vegetarian">Non-Vegetarian</option>
            <option value="vegan">Vegan</option>
            <option value="eggetarian">Eggetarian</option>
          </select>
        </div>

        {/* Smoking */}
        <div>
          <label className="block text-gray-700 font-medium mb-1.5 text-sm">
            Smoking
          </label>
          <select
            value={formData.smoking || ''}
            onChange={(e) => updateFormData('smoking', e.target.value)}
            className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-900 focus:border-emerald-900 appearance-none bg-white"
          >
            <option value="">Select</option>
            <option value="no">No</option>
            <option value="yes">Yes</option>
            <option value="occasionally">Occasionally</option>
          </select>
        </div>

        {/* Drinking */}
        <div>
          <label className="block text-gray-700 font-medium mb-1.5 text-sm">
            Drinking
          </label>
          <select
            value={formData.drinking || ''}
            onChange={(e) => updateFormData('drinking', e.target.value)}
            className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-900 focus:border-emerald-900 appearance-none bg-white"
          >
            <option value="">Select</option>
            <option value="no">No</option>
            <option value="yes">Yes</option>
            <option value="occasionally">Occasionally</option>
          </select>
        </div>
      </div>

      {/* About Me — uses 'aboutMe' to match backend field name */}
      <div>
        <label className="block text-gray-700 font-medium mb-1.5 text-sm">
          About Me
        </label>
        <textarea
          placeholder="Tell us about yourself..."
          rows={5}
          value={formData.aboutMe || ''}
          onChange={(e) => updateFormData('aboutMe', e.target.value)}
          className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-900 focus:border-emerald-900 resize-none"
        />
      </div>

      {/* Navigation Buttons */}
      <div className="flex justify-between pt-4">
        <button
          type="button"
          onClick={prevStep}
          className="bg-white border-2 border-emerald-900 text-emerald-900 px-6 py-2.5 rounded-lg font-semibold text-sm hover:bg-emerald-50 transition duration-200 flex items-center"
        >
          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 17l-5-5m0 0l5-5m-5 5h12" />
          </svg>
          Previous
        </button>
        <button
          type="submit"
          disabled={loading}
          className="bg-emerald-900 text-white px-6 py-2.5 rounded-lg font-semibold text-sm hover:bg-emerald-800 transition duration-200 disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {loading ? 'Submitting...' : 'Complete Registration'}
        </button>
      </div>
    </form>
  );
};

export default FamilyLifestyle;