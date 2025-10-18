//landing page (Home)
import React from "react";
import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#2D9A86] to-[#EEFE6D] flex flex-col">
      {/* Header */}
      <header className="bg-white bg-opacity-90 backdrop-blur-sm shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Image
                  src="/zaman.svg"
                  alt="Zaman Bank Logo"
                  width={170}
                  height={90}
                  className="rounded-lg"
                />
            </div>
            <nav className="hidden md:flex items-center space-x-8">
              <a href="#features" className="text-gray-700 hover:text-[#2D9A86] transition-colors">Features</a>
              <a href="#services" className="text-gray-700 hover:text-[#2D9A86] transition-colors">Services</a>
              <a href="#about" className="text-gray-700 hover:text-[#2D9A86] transition-colors">About</a>
              <a href="#contact" className="text-gray-700 hover:text-[#2D9A86] transition-colors">Contact</a>
            </nav>
            <div className="flex items-center space-x-4">
              <a href="/dashboard" className="bg-[#2D9A86] text-white px-6 py-2 rounded-lg hover:bg-opacity-90 transition-colors">
                Dashboard
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="min-h-[88vh] flex items-center justify-center px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 drop-shadow-lg">
            Welcome to <span className="text-[#EEFE6D]">Zaman Bank</span>
          </h1>
          <p className="text-xl md:text-2xl text-white mb-8 drop-shadow-md max-w-3xl mx-auto">
            Your trusted Islamic banking partner for ethical financial solutions, smart money management, and personalized insights.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a 
              href="/dashboard" 
              className="bg-white text-[#2D9A86] px-8 py-4 rounded-lg text-lg font-semibold hover:bg-opacity-90 transition-all transform hover:scale-105 shadow-lg"
            >
              Access Dashboard
            </a>
            <a 
              href="#features" 
              className="border-2 border-white text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-white hover:text-[#2D9A86] transition-all"
            >
              Learn More
            </a>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Islamic Banking Excellence
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Experience modern banking solutions that align with Islamic principles and ethical financial practices.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="bg-gradient-to-br from-[#2D9A86] to-[#EEFE6D] rounded-lg p-6 text-white">
              <div className="w-12 h-12 bg-white bg-opacity-20 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl">🕌</span>
              </div>
              <h3 className="text-xl font-semibold mb-3">Sharia-Compliant</h3>
              <p className="text-white text-opacity-90">
                All our financial products and services strictly adhere to Islamic banking principles and Sharia law.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-white rounded-lg p-6 shadow-lg border border-gray-100">
              <div className="w-12 h-12 bg-[#2D9A86] bg-opacity-10 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl text-[#2D9A86]">📊</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Smart Analytics</h3>
              <p className="text-gray-600">
                Advanced AI-powered insights to help you make informed financial decisions and track your progress.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-white rounded-lg p-6 shadow-lg border border-gray-100">
              <div className="w-12 h-12 bg-[#EEFE6D] bg-opacity-20 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl text-[#2D9A86]">🤝</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Partnership Banking</h3>
              <p className="text-gray-600">
                Built on the principles of Mudarabah and Musharakah, ensuring fair profit and loss sharing.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="bg-white rounded-lg p-6 shadow-lg border border-gray-100">
              <div className="w-12 h-12 bg-[#2D9A86] bg-opacity-10 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl text-[#2D9A86]">💳</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Digital Solutions</h3>
              <p className="text-gray-600">
                Modern digital banking platform with 24/7 access to your accounts and Islamic banking services.
              </p>
            </div>

            {/* Feature 5 */}
            <div className="bg-white rounded-lg p-6 shadow-lg border border-gray-100">
              <div className="w-12 h-12 bg-[#EEFE6D] bg-opacity-20 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl text-[#2D9A86]">🎯</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Goal Setting</h3>
              <p className="text-gray-600">
                Set and track your financial goals with Islamic-compliant savings and investment strategies.
              </p>
            </div>

            {/* Feature 6 */}
            <div className="bg-white rounded-lg p-6 shadow-lg border border-gray-100">
              <div className="w-12 h-12 bg-[#2D9A86] bg-opacity-10 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl text-[#2D9A86]">🛡️</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Secure & Trusted</h3>
              <p className="text-gray-600">
                Bank-level security with encryption and fraud protection to keep your finances safe and secure.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-[#2D9A86] to-[#EEFE6D] py-16">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Experience Islamic Banking?
          </h2>
          <p className="text-xl text-white mb-8 opacity-90">
            Join thousands of satisfied customers who trust Zaman Bank for their financial needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="/dashboard" 
              className="bg-white text-[#2D9A86] px-8 py-4 rounded-lg text-lg font-semibold hover:bg-opacity-90 transition-all transform hover:scale-105 shadow-lg"
            >
              Get Started Now
            </a>
            <a 
              href="#contact" 
              className="border-2 border-white text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-white hover:text-[#2D9A86] transition-all"
            >
              Contact Us
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center space-x-3 mb-4">
              <Image
                  src="/zaman.svg"
                  alt="Zaman Bank Logo"
                  width={170}
                  height={90}
                  className="rounded-lg"
                />
              </div>
              <p className="text-gray-400 mb-4">
                Your trusted partner in Islamic banking, providing ethical financial solutions for modern life.
              </p>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Services</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Murabaha</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Mudarabah</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Musharakah</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Ijarah</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Zaman Bank. All rights reserved. Licensed Islamic Banking Institution.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}