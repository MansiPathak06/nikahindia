import React from 'react';

const Testimonials = () => {
  const testimonials = [
    {
      stars: 5,
      text: "We found each other through Nikah India. The platform made it so easy to find compatible matches. Highly recommended!",
      name: "Priya & Rahul",
      location: "Moradabad"
    },
    {
      stars: 5,
      text: "Thanks to this wonderful platform, we found our perfect match. The verification process gave us confidence in the profiles.",
      name: "Anjali & Vikash",
      location: "Sambhal"
    },
    {
      stars: 5,
      text: "The local focus really helped us find someone from our community. We got married within 5 months of registering!",
      name: "Neha & Amit",
      location: "Rampur"
    }
  ];

  return (
    <section className="bg-gradient-to-br from-emerald-50 via-teal-50 to-emerald-100 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">
            Success <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-600 to-orange-500">Stories</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Thousands of couples have found their perfect match through our platform.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition duration-300">
              {/* Stars */}
              <div className="flex mb-4">
                {[...Array(testimonial.stars)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              {/* Quote Icon */}
              <div className="text-emerald-700 mb-2 text-4xl">"</div>

              {/* Testimonial Text */}
              <p className="text-gray-700 mb-4 italic">
                {testimonial.text}
              </p>

              {/* Author */}
              <div className="border-t pt-4">
                <p className="font-bold text-gray-800">{testimonial.name}</p>
                <p className="text-gray-600 text-sm">{testimonial.location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;