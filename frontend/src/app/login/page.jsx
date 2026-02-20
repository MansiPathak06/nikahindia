'use client';
import axios from 'axios';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Cookies from 'js-cookie';

export default function LoginPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

const handleSubmit = async (e) => {
  e.preventDefault();
  setLoading(true);
  setError('');

  try {
    const response = await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/api/login`, formData, {
      withCredentials: true,
    });

    console.log('✅ Login response:', response.data);

    if (response.data.user && response.data.user.role) {
      const role = response.data.user.role;
      localStorage.setItem('userRole', role);
      console.log('💾 Stored role in localStorage:', role);

      // Dispatch events to update navbar
      window.dispatchEvent(new Event('storage'));
      window.dispatchEvent(new Event('loginSuccess'));

      // Small delay to ensure everything is set
      await new Promise((resolve) => setTimeout(resolve, 100));

      // Redirect based on role
      const redirectPath = role === 'admin' ? '/admindashboard' : '/userdashboard';
      console.log('🔄 Redirecting to:', redirectPath);
      router.push(redirectPath);
    } else {
      setError('Login successful but role not found');
      setLoading(false);
    }

  } catch (err) {
    // ✅ Extract the server's error message if available (e.g. 401 wrong password)
    const serverMessage = err.response?.data?.message;

    if (serverMessage) {
      // Expected error from backend (wrong password, user not found, etc.)
      // Show it to the user — no console.error needed
      setError(serverMessage);
    } else if (err.request) {
     
      setError('Cannot reach server. Please check your connection.');
    } else {
      // Truly unexpected error — safe to log for debugging
      console.error('❌ Unexpected login error:', err.message);
      setError('An unexpected error occurred. Please try again.');   
    }

    setLoading(false);
  }
};

  return (
    <div className="min-h-screen flex">
      {/* Left Side - Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-gradient-to-br from-gray-900 via-slate-900 to-gray-800">
        <div className="w-full max-w-md">
          {/* Back to Home Link */}
          <Link 
            href="/"
            className="inline-flex items-center text-emerald-400 hover:text-emerald-300 mb-8 transition duration-200"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Home
          </Link>

          {/* Logo */}
          <div className="flex items-center space-x-3 mb-8">
            <div className="w-12 h-12 bg-gradient-to-br from-emerald-600 to-teal-700 rounded-full flex items-center justify-center shadow-lg shadow-emerald-900/50 overflow-hidden">
  <img
    src="/logo.jpg"
    alt="Nikah India Logo"
    className="w-full h-full object-cover"
  />
</div>

            <span className="text-2xl font-bold text-white">Nikah India</span>
          </div>

          {/* Heading */}
          <h1 className="text-3xl font-bold text-white mb-2">Welcome Back</h1>
          <p className="text-gray-400 mb-8">
            Login to continue your search for the perfect match
          </p>

          {/* Error Message */}
          {error && (
            <div className="mb-6 p-4 bg-red-900/30 border border-red-700 text-red-300 rounded-lg backdrop-blur-sm">
              {error}
            </div>
          )}

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Email Field */}
            <div>
              <label className="block text-gray-300 font-medium mb-2">
                Email
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <svg className="w-5 h-5 text-emerald-500" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                    <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                  </svg>
                </div>
                <input
                  type="email"
                  placeholder="your@email.com"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full pl-12 pr-4 py-3 bg-slate-800/50 border border-slate-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent disabled:opacity-50 transition duration-200"
                  disabled={loading}
                />
              </div>
            </div>

            {/* Password Field */}
            <div>
              <label className="block text-gray-300 font-medium mb-2">
                Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <svg className="w-5 h-5 text-emerald-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="········"
                  required
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className="w-full pl-12 pr-12 py-3 bg-slate-800/50 border border-slate-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent disabled:opacity-50 transition duration-200"
                  disabled={loading}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  disabled={loading}
                  className="absolute inset-y-0 right-0 pr-4 flex items-center text-emerald-500 hover:text-emerald-400 disabled:opacity-50 transition duration-200"
                >
                  {showPassword ? (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                    </svg>
                  ) : (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  )}
                </button>
              </div>
            </div>

            {/* Login Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-emerald-600 to-teal-700 text-white py-3 rounded-lg font-semibold hover:from-emerald-700 hover:to-teal-800 transition duration-200 shadow-lg shadow-emerald-900/50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Logging in...' : 'Login'}
            </button>
          </form>

          {/* Register Link */}
          <p className="text-center mt-6 text-gray-400">
            Don't have an account?{' '}
            <Link href="/register?type=bride" className="text-emerald-400 font-semibold hover:text-emerald-300 transition duration-200">
              Register here
            </Link>
          </p>
        </div>
      </div>

      {/* Right Side - Image with Overlay */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://i.pinimg.com/1200x/ee/ba/dd/eebadd3157b1c42ef79c1c879c22af3b.jpg')`,
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-900/90 via-teal-900/85 to-slate-900/90"></div>
        </div>

        <div className="relative z-10 flex items-center justify-center p-12 w-full">
          <div className="text-center text-white">
            <div className="mb-8 flex justify-center">
              <div className="w-24 h-24 bg-emerald-600/30 rounded-full flex items-center justify-center backdrop-blur-md border border-emerald-500/30 shadow-2xl shadow-emerald-900/50">
                <svg className="w-14 h-14 text-emerald-300" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
                </svg>
              </div>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold mb-6 drop-shadow-lg">
              Find Your Perfect Match
            </h2>
            <p className="text-xl text-gray-200 max-w-md mx-auto drop-shadow-md">
              Join the most trusted matrimonial service in Moradabad and start your journey to finding your life partner.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}