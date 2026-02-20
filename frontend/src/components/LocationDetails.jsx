import React from 'react';

const LocationDetails = ({ formData, updateFormData, nextStep, prevStep }) => {
  const handleSubmit = (e) => {
    e.preventDefault();
    nextStep();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* City - Changed to text input */}
      <div>
        <label className="block text-gray-700 font-medium mb-1.5 text-sm">
          City <span className="text-emerald-900">*</span>
        </label>
        <input
          type="text"
          placeholder="Enter city name"
          required
          value={formData.city || ''}
          onChange={(e) => updateFormData('city', e.target.value)}
          className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-900 focus:border-emerald-900"
        />
      </div>

      {/* Address */}
      <div>
        <label className="block text-gray-700 font-medium mb-1.5 text-sm">
          Address
        </label>
        <textarea
          placeholder="Enter your address"
          rows={4}
          value={formData.address || ''}
          onChange={(e) => updateFormData('address', e.target.value)}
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
          className="bg-emerald-900 text-white px-6 py-2.5 rounded-lg font-semibold text-sm hover:bg-emerald-800 transition duration-200 flex items-center"
        >
          Next
          <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
          </svg>
        </button>
      </div>
    </form>
  );
};

export default LocationDetails;