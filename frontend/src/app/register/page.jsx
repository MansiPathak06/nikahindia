'use client';
import axios from 'axios';
import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import ProgressStepper from '@/components/ProgressStepper';
import BasicDetails from '@/components/BasicDetails';
import LocationDetails from '@/components/LocationDetails';
import EducationCareer from '@/components/EducationCareer';
import FamilyLifestyle from '@/components/FamilyLifestyle';

export default function RegisterPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const type = searchParams.get('type');

  const [currentStep, setCurrentStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  const [formData, setFormData] = useState({
    // Account credentials
    email: '',
    password: '',
    gender: type || 'bride',
    
    // Basic Details
    firstName: '',
    lastName: '',
    dateOfBirth: '',
    age: '',
    height: '',
    weight: '',
    maritalStatus: '',
    religion: '',
    caste: '',
    motherTongue: '',
    
    // Location
    country: '',
    state: '',
    city: '',
    residencyStatus: '',
    
    // Education & Career
    education: '',
    educationDetails: '',
    occupation: '',
    employedIn: '',
    annualIncome: '',
    
    // Family
    fatherOccupation: '',
    motherOccupation: '',
    siblings: '',
    familyType: '',
    familyValues: '',
    
    // Lifestyle
    diet: '',
    smoking: '',
    drinking: '',
    
    // Additional
    aboutMe: '',
    phoneNumber: ''
  });

  const updateFormData = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const nextStep = () => {
    setCurrentStep(prev => Math.min(prev + 1, 4));
  };

  const prevStep = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
  };

  const handleSubmit = async () => {
    setLoading(true);
    setError('');
    
    try {
      console.log('📤 Sending registration data:', formData);
      
      const response = await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/api/register`, formData);
      
      console.log('✅ Registration successful:', response.data);
      
      // Show success message
      alert(response.data.message || 'Registration successful! Please wait for admin approval.');
      
      // Redirect to login
      router.push('/login');
      
    } catch (err) {
      console.error('❌ Registration error:', err);
      const errorMessage = err.response?.data?.message || 'Registration failed. Please try again.';
      setError(errorMessage);
      alert(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-emerald-900 rounded-full flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
                </svg>
              </div>
              <span className="text-lg font-bold text-gray-800">Nikah India</span>
            </div>

            {/* Login Link */}
            <div className="text-sm text-gray-600">
              Already registered?{' '}
              <a href="/login" className="text-emerald-900 font-semibold hover:text-emerald-700">
                Login
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {/* Progress Stepper */}
        <ProgressStepper currentStep={currentStep} />

        {/* Error Display */}
        {error && (
          <div className="mb-4 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
            {error}
          </div>
        )}

        {/* Form Card */}
        <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-5 sm:p-8">
          {/* Step Title */}
          <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-5">
            {currentStep === 1 && 'Basic Details'}
            {currentStep === 2 && 'Location'}
            {currentStep === 3 && 'Education & Career'}
            {currentStep === 4 && 'Family & Lifestyle'}
          </h2>

          {/* Step Forms */}
          {currentStep === 1 && (
            <BasicDetails
              formData={formData}
              updateFormData={updateFormData}
              nextStep={nextStep}
            />
          )}

          {currentStep === 2 && (
            <LocationDetails
              formData={formData}
              updateFormData={updateFormData}
              nextStep={nextStep}
              prevStep={prevStep}
            />
          )}

          {currentStep === 3 && (
            <EducationCareer
              formData={formData}
              updateFormData={updateFormData}
              nextStep={nextStep}
              prevStep={prevStep}
            />
          )}

          {currentStep === 4 && (
            <FamilyLifestyle
              formData={formData}
              updateFormData={updateFormData}
              handleSubmit={handleSubmit}
              prevStep={prevStep}
              loading={loading}
            />
          )}
        </div>
      </main>
    </div>
  );
}