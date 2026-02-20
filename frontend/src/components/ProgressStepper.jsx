import React from 'react';

const ProgressStepper = ({ currentStep }) => {
  const steps = [
    { number: 1, icon: '👤', label: 'Basic' },
    { number: 2, icon: '📍', label: 'Location' },
    { number: 3, icon: '🎓', label: 'Education' },
    { number: 4, icon: '👨‍👩‍👧', label: 'Family' }
  ];

  return (
    <div className="mb-8">
      <div className="flex items-center justify-center">
        {steps.map((step, index) => (
          <React.Fragment key={step.number}>
            {/* Step Circle */}
            <div className="flex flex-col items-center">
              <div
                className={`w-12 h-12 md:w-14 md:h-14 rounded-full flex items-center justify-center text-xl transition duration-300 ${
                  currentStep >= step.number
                    ? 'bg-gradient-to-r from-rose-600 to-rose-700 text-white shadow-lg'
                    : 'bg-gray-200 text-gray-400'
                }`}
              >
                {currentStep > step.number ? (
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                ) : (
                  <span>{step.icon}</span>
                )}
              </div>
              <p className={`text-xs md:text-sm mt-2 font-medium ${
                currentStep >= step.number ? 'text-rose-600' : 'text-gray-400'
              }`}>
                {step.label}
              </p>
            </div>

            {/* Connecting Line */}
            {index < steps.length - 1 && (
              <div
                className={`h-1 w-12 md:w-24 mx-2 transition duration-300 ${
                  currentStep > step.number
                    ? 'bg-gradient-to-r from-rose-600 to-rose-700'
                    : 'bg-gray-200'
                }`}
              />
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};

export default ProgressStepper;