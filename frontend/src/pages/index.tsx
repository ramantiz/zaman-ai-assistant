import React from 'react';
import Head from 'next/head';
import { motion } from 'framer-motion';
import ChatPopup from '../components/ChatPopup';

const Home: React.FC = () => {
  return (
    <>
      <Head>
        <title>Zaman Assistant - Your Friendly Cat Banking Assistant</title>
        <meta name="description" content="Meet Zaman, your friendly cat assistant for Zaman Bank. Get help with your financial goals!" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main className="min-h-screen relative overflow-hidden" style={{
        background: 'linear-gradient(135deg, #fefce8 0%, #fafaf9 50%, #e7fbe8 100%)'
      }}>
        {/* Floating particles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-green-200/30 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -20, 0],
                x: [0, Math.random() * 10 - 5, 0],
                opacity: [0.3, 0.8, 0.3],
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            />
          ))}
        </div>
        {/* Hero Section */}
        <div className="container mx-auto px-6 py-20">
          <div className="text-center max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="mb-8"
            >
              <h1 className="text-6xl font-bold text-gray-800 mb-4">
                Welcome to <span className="text-primary">Zaman Bank</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                Your trusted financial partner with a friendly cat assistant 🐾
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="grid md:grid-cols-3 gap-8 mb-16"
            >
              <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300">
                <div className="text-4xl mb-4">💰</div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Smart Banking</h3>
                <p className="text-gray-600">Advanced financial tools and personalized advice</p>
              </div>
              
              <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300">
                <div className="text-4xl mb-4">🐾</div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Zaman Assistant</h3>
                <p className="text-gray-600">Your friendly AI cat assistant for all banking needs</p>
              </div>
              
              <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300">
                <div className="text-4xl mb-4">🚀</div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Modern Experience</h3>
                <p className="text-gray-600">Cutting-edge technology with a personal touch</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="bg-gradient-to-r from-primary to-accent p-8 rounded-2xl text-white"
            >
              <h2 className="text-3xl font-bold mb-4">Ready to Chat with Zaman? 🐾</h2>
              <p className="text-lg mb-6">
                Click the floating cat button in the bottom-right corner to start a conversation!
              </p>
              <div className="flex justify-center space-x-4">
                <div className="bg-white bg-opacity-20 px-4 py-2 rounded-full">
                  💬 Ask about savings
                </div>
                <div className="bg-white bg-opacity-20 px-4 py-2 rounded-full">
                  📈 Investment advice
                </div>
                <div className="bg-white bg-opacity-20 px-4 py-2 rounded-full">
                  🏦 Banking services
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Chat Popup */}
        <ChatPopup />
      </main>
    </>
  );
};

export default Home;
