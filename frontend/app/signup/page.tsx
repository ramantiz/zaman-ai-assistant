import React from 'react';

export default function SignupPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#2D9A86] to-[#EEFE6D] flex items-center justify-center">
      <div className="bg-white p-8 rounded-lg shadow-lg max-w-md w-full mx-4">
        <div className="text-center mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Sign Up</h1>
          <p className="text-gray-600">Join Zaman Bank today</p>
        </div>
        <form className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
            <input 
              type="text" 
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2D9A86]"
              placeholder="Enter your full name"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input 
              type="email" 
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2D9A86]"
              placeholder="Enter your email"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <input 
              type="password" 
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2D9A86]"
              placeholder="Create a password"
            />
          </div>
          <button 
            type="submit"
            className="w-full bg-[#2D9A86] text-white py-2 rounded-lg hover:bg-opacity-90 transition-colors"
          >
            Sign Up
          </button>
        </form>
        <div className="text-center mt-4">
          <a href="/login" className="text-[#2D9A86] hover:underline">Already have an account? Login</a>
        </div>
      </div>
    </div>
  );
}
