import React from 'react';
import { motion } from 'framer-motion';

interface MessageBubbleProps {
  message: string;
  isUser: boolean;
  timestamp?: Date;
  hasFile?: boolean;
  fileUrl?: string;
}

const MessageBubble: React.FC<MessageBubbleProps> = ({ message, isUser, timestamp, hasFile, fileUrl }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className={`flex ${isUser ? 'justify-end' : 'justify-start'} mb-3`}
    >
      {/* Avatar for Zaman's messages */}
      {!isUser && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.1 }}
          className="w-8 h-8 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full flex items-center justify-center text-white text-sm mr-2 self-end mb-1 shadow-lg"
        >
          🐾
        </motion.div>
      )}

      <div className="flex flex-col max-w-[80%]">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className={`px-4 py-3 rounded-2xl shadow-lg backdrop-blur-sm ${
            isUser
              ? 'bg-gradient-to-r from-yellow-200 to-yellow-300 text-gray-800 rounded-br-md'
              : 'bg-gradient-to-r from-green-100 to-emerald-100 text-gray-800 rounded-bl-md'
          }`}
          style={{
            boxShadow: isUser 
              ? '0 4px 20px rgba(248, 228, 115, 0.3)' 
              : '0 4px 20px rgba(168, 230, 163, 0.3)'
          }}
        >
          {/* File preview */}
          {hasFile && fileUrl && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="mb-2"
            >
              {fileUrl.includes('image') ? (
                <img 
                  src={fileUrl} 
                  alt="Uploaded file" 
                  className="w-full max-w-48 rounded-lg shadow-sm"
                />
              ) : (
                <div className="w-full max-w-48 h-24 bg-gray-100 rounded-lg flex items-center justify-center">
                  <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
              )}
            </motion.div>
          )}

          <p className="text-sm leading-relaxed">{message}</p>
          
          {timestamp && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-xs text-gray-500 mt-1"
            >
              {timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </motion.p>
          )}
        </motion.div>
      </div>

      {/* Avatar for user messages */}
      {isUser && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.1 }}
          className="w-8 h-8 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white text-sm ml-2 self-end mb-1 shadow-lg"
        >
          👤
        </motion.div>
      )}
    </motion.div>
  );
};

export default MessageBubble;
