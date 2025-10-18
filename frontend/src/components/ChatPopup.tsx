import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';
import MessageBubble from './MessageBubble';
import TypingIndicator from './TypingIndicator';
import QuickReplyButtons from './QuickReplyButtons';
import VoiceModal from './VoiceModal';
import FileUpload from './FileUpload';
import ZamanChart from './ZamanChart';

interface Message {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: Date;
  buttons?: string[];
  hasFile?: boolean;
  fileUrl?: string;
  chartData?: {
    type: 'line' | 'bar' | 'pie';
    data: any[];
    title?: string;
  };
}

const ChatPopup: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Привет! Я Заман 🐾, ваш умный помощник-кошка банка Zaman. Как могу помочь с финансовыми целями?',
      isUser: false,
      timestamp: new Date(),
      buttons: ['💰 Поставить цель накоплений', '🕌 Узнать об исламских финансах', '📊 Посмотреть отчет трат', '🧠 Получить советы по продуктивности']
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [isVoiceModalOpen, setIsVoiceModalOpen] = useState(false);
  const [avatarBounce, setAvatarBounce] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState<string[]>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  // Avatar bounce animation every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setAvatarBounce(true);
      setTimeout(() => setAvatarBounce(false), 600);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const sendMessage = async (text?: string, buttons?: string[]) => {
    const messageText = text || inputValue.trim();
    if (!messageText || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: messageText,
      isUser: true,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    try {
      const response = await axios.post('http://localhost:3001/api/chat', {
        message: messageText,
        fileIds: uploadedFiles
      });

      // Parse response for buttons and charts
      let responseText = response.data.reply;
      let responseButtons: string[] | undefined;
      let chartData: any = undefined;

      try {
        const parsedResponse = JSON.parse(responseText);
        if (parsedResponse.type === 'chart') {
          chartData = {
            type: parsedResponse.chartType || 'bar',
            data: parsedResponse.data,
            title: parsedResponse.title
          };
          responseText = parsedResponse.message || 'Вот график:';
        } else if (parsedResponse.buttons) {
          responseButtons = parsedResponse.buttons;
          responseText = parsedResponse.message || responseText;
        }
      } catch {
        // Not JSON, use as regular text
      }

      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: responseText,
        isUser: false,
        timestamp: new Date(),
        buttons: responseButtons,
        chartData
      };

      setTimeout(() => {
        setMessages(prev => [...prev, botMessage]);
        setIsLoading(false);
      }, 1000 + Math.random() * 500);
    } catch (error) {
      console.error('Error sending message:', error);
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: 'Извините, произошла ошибка. Попробуйте еще раз 🐾',
        isUser: false,
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, errorMessage]);
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const handleFileUpload = async (fileId: string, fileName: string) => {
    const fileUrl = URL.createObjectURL(new File([], fileName));
    
    const fileMessage: Message = {
      id: Date.now().toString(),
      text: `📎 ${fileName}`,
      isUser: true,
      timestamp: new Date(),
      hasFile: true,
      fileUrl: fileUrl
    };

    setMessages(prev => [...prev, fileMessage]);
    setUploadedFiles(prev => [...prev, fileId]);
  };

  const handleVoiceTextReceived = (text: string) => {
    setInputValue(text);
    sendMessage(text);
  };

  const toggleRecording = () => {
    setIsVoiceModalOpen(true);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Backdrop blur when open */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/20 backdrop-blur-sm -z-10"
            onClick={() => setIsOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            transition={{ 
              type: 'spring', 
              stiffness: 300, 
              damping: 30 
            }}
            className="w-96 h-[500px] bg-white rounded-3xl shadow-2xl border border-gray-100 flex flex-col overflow-hidden backdrop-blur-xl"
            style={{
              background: 'linear-gradient(135deg, rgba(254,252,232,0.9) 0%, rgba(250,250,249,0.9) 50%, rgba(231,251,232,0.9) 100%)',
              backdropFilter: 'blur(20px)',
            }}
          >
            {/* Premium Header */}
            <motion.div 
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="relative p-4 flex items-center space-x-3"
              style={{
                background: 'linear-gradient(135deg, #A8E6A3 0%, #F8E473 100%)',
              }}
            >
              {/* Glowing border effect */}
              <div className="absolute inset-0 rounded-t-3xl bg-gradient-to-r from-green-400/20 to-yellow-400/20 blur-sm"></div>
              
              <motion.div
                animate={avatarBounce ? { scale: [1, 1.1, 1] } : {}}
                transition={{ duration: 0.6 }}
                className="relative w-12 h-12 bg-white rounded-full flex items-center justify-center text-2xl shadow-lg"
              >
                <img src="/zaman-avatar.svg" alt="Zaman" className="w-10 h-10" />
                {/* Online indicator */}
                <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white animate-pulse"></div>
              </motion.div>
              
              <div className="flex-1">
                <h3 className="font-bold text-gray-800 text-lg">Заман 🐾</h3>
                <div className="flex items-center space-x-1">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  <p className="text-sm text-gray-700 font-medium">Онлайн</p>
                </div>
              </div>
              
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsOpen(false)}
                className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-all duration-200 backdrop-blur-sm"
              >
                <svg className="w-4 h-4 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </motion.button>
            </motion.div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gradient-to-b from-transparent to-gray-50/30">
              {messages.map((message, index) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <MessageBubble
                    message={message.text}
                    isUser={message.isUser}
                    timestamp={message.timestamp}
                    hasFile={message.hasFile}
                    fileUrl={message.fileUrl}
                  />
                  
                  {/* Chart Visualization */}
                  {message.chartData && (
                    <ZamanChart 
                      data={message.chartData.data}
                      type={message.chartData.type}
                      title={message.chartData.title}
                    />
                  )}
                  
                  {/* Quick Reply Buttons */}
                  {message.buttons && !message.isUser && (
                    <QuickReplyButtons 
                      buttons={message.buttons} 
                      onButtonClick={(buttonText) => sendMessage(buttonText)}
                    />
                  )}
                </motion.div>
              ))}
              
              {isLoading && <TypingIndicator />}
              <div ref={messagesEndRef} />
            </div>

            {/* Premium Input Area */}
            <motion.div 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="p-4 border-t border-gray-100/50 backdrop-blur-sm"
              style={{
                background: 'linear-gradient(135deg, rgba(255,255,255,0.8) 0%, rgba(248,228,115,0.1) 100%)',
              }}
            >
              <div className="flex items-center space-x-2">
                {/* File upload component */}
                <FileUpload 
                  onFileUploaded={handleFileUpload}
                  disabled={isLoading}
                />

                {/* Input field */}
                <div className="flex-1 relative">
                  <input
                    ref={inputRef}
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Введите сообщение..."
                    className="w-full px-4 py-3 bg-white/60 backdrop-blur-sm border border-gray-200/50 rounded-2xl focus:outline-none focus:ring-2 focus:ring-green-400/50 focus:border-transparent text-sm placeholder-gray-500 shadow-inner"
                    disabled={isLoading}
                  />
                </div>

                {/* Voice recording button */}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={toggleRecording}
                  className="w-10 h-10 bg-gradient-to-r from-green-400 to-blue-500 rounded-full flex items-center justify-center text-white shadow-lg hover:shadow-xl transition-all duration-200"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
                  </svg>
                </motion.button>

                {/* Send button */}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => sendMessage()}
                  disabled={!inputValue.trim() || isLoading}
                  className="w-10 h-10 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full flex items-center justify-center text-white shadow-lg hover:shadow-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                  </svg>
                </motion.button>
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Voice Modal */}
      <VoiceModal
        isOpen={isVoiceModalOpen}
        onClose={() => setIsVoiceModalOpen(false)}
        onTextReceived={handleVoiceTextReceived}
      />

      {/* Floating Cat Button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(!isOpen)}
        className="w-16 h-16 rounded-full shadow-2xl flex items-center justify-center text-3xl hover:shadow-3xl transition-all duration-300 relative overflow-hidden"
        style={{
          background: 'linear-gradient(135deg, #A8E6A3 0%, #F8E473 100%)',
        }}
      >
        {/* Glowing effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-green-400/30 to-yellow-400/30 rounded-full blur-lg animate-pulse"></div>
        <span className="relative z-10">🐾</span>
      </motion.button>
    </div>
  );
};

export default ChatPopup;