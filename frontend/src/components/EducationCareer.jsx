import React from 'react';

const EducationCareer = ({ formData, updateFormData, nextStep, prevStep }) => {
  const handleSubmit = (e) => {
    e.preventDefault();
    nextStep();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Highest Education */}
        <div>
          <label className="block text-gray-700 font-medium mb-1.5 text-sm">
            Highest Education <span className="text-emerald-900">*</span>
          </label>
          <select
            required
            value={formData.education || ''}
            onChange={(e) => updateFormData('education', e.target.value)}
            className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-900 focus:border-emerald-900 appearance-none bg-white"
          >
            <option value="">Select education</option>
            <option value="high_school">High School</option>
            <option value="intermediate">Intermediate</option>
            <option value="bachelors">Bachelor's Degree</option>
            <option value="masters">Master's Degree</option>
            <option value="doctorate">Doctorate/PhD</option>
            <option value="diploma">Diploma</option>
            <option value="other">Other</option>
          </select>
        </div>

        {/* Education Details */}
        <div>
          <label className="block text-gray-700 font-medium mb-1.5 text-sm">
            Education Details
          </label>
          <input
            type="text"
            placeholder="e.g. B.Tech in Computer Science"
            value={formData.educationDetails || ''}
            onChange={(e) => updateFormData('educationDetails', e.target.value)}
            className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-900 focus:border-emerald-900"
          />
        </div>

        {/* Occupation / Profession */}
        <div>
          <label className="block text-gray-700 font-medium mb-1.5 text-sm">
            Occupation <span className="text-emerald-900">*</span>
          </label>
          <select
            required
            value={formData.occupation || ''}
            onChange={(e) => updateFormData('occupation', e.target.value)}
            className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-900 focus:border-emerald-900 appearance-none bg-white"
          >
            <option value="">Select occupation</option>
            <option value="business">Business</option>
            <option value="government_job">Government Job</option>
            <option value="private_job">Private Job</option>
            <option value="self_employed">Self Employed</option>
            <option value="teacher">Teacher</option>
            <option value="doctor">Doctor</option>
            <option value="engineer">Engineer</option>
            <option value="lawyer">Lawyer</option>
            <option value="student">Student</option>
            <option value="homemaker">Homemaker</option>
            <option value="other">Other</option>
          </select>
        </div>

        {/* Employed In */}
        <div>
          <label className="block text-gray-700 font-medium mb-1.5 text-sm">
            Employed In
          </label>
          <input
            type="text"
            placeholder="Company / Organization name"
            value={formData.employedIn || ''}
            onChange={(e) => updateFormData('employedIn', e.target.value)}
            className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-900 focus:border-emerald-900"
          />
        </div>

        {/* Annual Income */}
        <div>
          <label className="block text-gray-700 font-medium mb-1.5 text-sm">
            Annual Income
          </label>
          <select
            value={formData.annualIncome || ''}
            onChange={(e) => updateFormData('annualIncome', e.target.value)}
            className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-900 focus:border-emerald-900 appearance-none bg-white"
          >
            <option value="">Select income range</option>
            <option value="0-2">0 - 2 Lakhs</option>
            <option value="2-5">2 - 5 Lakhs</option>
            <option value="5-10">5 - 10 Lakhs</option>
            <option value="10-15">10 - 15 Lakhs</option>
            <option value="15-20">15 - 20 Lakhs</option>
            <option value="20+">20+ Lakhs</option>
          </select>
        </div>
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

export default EducationCareer;