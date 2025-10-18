import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';

interface VoiceModalProps {
  isOpen: boolean;
  onClose: () => void;
  onTextReceived: (text: string) => void;
}

type VoiceState = 'idle' | 'listening' | 'processing' | 'speaking' | 'error';

const VoiceModal: React.FC<VoiceModalProps> = ({ isOpen, onClose, onTextReceived }) => {
  const [voiceState, setVoiceState] = useState<VoiceState>('idle');
  const [recording, setRecording] = useState<MediaRecorder | null>(null);
  const [audioChunks, setAudioChunks] = useState<Blob[]>([]);
  const [errorMessage, setErrorMessage] = useState<string>('');
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Handle ESC key
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    if (isOpen) {
      document.addEventListener('keydown', handleEsc);
      return () => document.removeEventListener('keydown', handleEsc);
    }
  }, [isOpen, onClose]);

  const startRecording = async () => {
    try {
      setVoiceState('listening');
      setErrorMessage('');
      
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      
      const chunks: Blob[] = [];
      
      mediaRecorder.ondataavailable = (event) => {
        chunks.push(event.data);
      };
      
      mediaRecorder.onstop = () => {
        const audioBlob = new Blob(chunks, { type: 'audio/webm' });
        setAudioChunks([audioBlob]);
        processAudio(audioBlob);
      };
      
      mediaRecorder.start();
      setRecording(mediaRecorder);
      
      // Auto-stop after 10 seconds
      setTimeout(() => {
        if (mediaRecorder.state === 'recording') {
          stopRecording();
        }
      }, 10000);
      
    } catch (error) {
      console.error('Error starting recording:', error);
      setVoiceState('error');
      setErrorMessage('Не удалось получить доступ к микрофону 🎤');
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state === 'recording') {
      mediaRecorderRef.current.stop();
      mediaRecorderRef.current.stream.getTracks().forEach(track => track.stop());
      setRecording(null);
    }
  };

  const processAudio = async (audioBlob: Blob) => {
    setVoiceState('processing');
    
    try {
      // Transcribe audio
      const formData = new FormData();
      formData.append('file', audioBlob, 'recording.webm');
      
      const transcribeResponse = await axios.post('http://localhost:3001/api/transcribe', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      
      const transcribedText = transcribeResponse.data.text;
      onTextReceived(transcribedText);
      
      // Get Zaman's response
      const chatResponse = await axios.post('http://localhost:3001/api/chat', {
        message: transcribedText
      });
      
      const replyText = chatResponse.data.reply;
      
      // Generate speech
      await speakText(replyText);
      
    } catch (error) {
      console.error('Error processing audio:', error);
      setVoiceState('error');
      setErrorMessage('Zaman не расслышал... попробуйте снова 🐾');
    }
  };

  const speakText = async (text: string) => {
    try {
      setVoiceState('speaking');
      
      const speechResponse = await axios.post('http://localhost:3001/api/speech', {
        text: text
      }, {
        responseType: 'blob'
      });
      
      const audioBlob = speechResponse.data;
      const audioUrl = URL.createObjectURL(audioBlob);
      
      const audio = new Audio(audioUrl);
      audioRef.current = audio;
      
      audio.volume = 0;
      await audio.play();
      
      // Fade in effect
      const fadeIn = setInterval(() => {
        if (audio.volume < 0.8) {
          audio.volume += 0.1;
        } else {
          clearInterval(fadeIn);
        }
      }, 100);
      
      audio.onended = () => {
        setVoiceState('idle');
        URL.revokeObjectURL(audioUrl);
      };
      
    } catch (error) {
      console.error('Error generating speech:', error);
      setVoiceState('error');
      setErrorMessage('Ошибка воспроизведения голоса 🐾');
    }
  };

  const handleClose = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    if (mediaRecorderRef.current?.state === 'recording') {
      stopRecording();
    }
    setVoiceState('idle');
    setErrorMessage('');
    onClose();
  };

  const isListening = voiceState === 'listening';
  const isProcessing = voiceState === 'processing';
  const isSpeaking = voiceState === 'speaking';
  const isError = voiceState === 'error';

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center"
        >
          {/* Full-screen blur background */}
          <motion.div
            initial={{ backdropFilter: 'blur(0px)' }}
            animate={{ backdropFilter: 'blur(20px)' }}
            exit={{ backdropFilter: 'blur(0px)' }}
            className="absolute inset-0 bg-black/30"
            onClick={handleClose}
          />
          
          {/* Voice Modal */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            className="relative bg-white/10 backdrop-blur-xl rounded-3xl p-12 mx-4 max-w-md w-full"
            style={{
              background: 'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(248,228,115,0.1) 100%)',
              border: '1px solid rgba(255,255,255,0.2)',
              boxShadow: '0 25px 50px rgba(0,0,0,0.25)'
            }}
          >
            {/* Close button */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={handleClose}
              className="absolute top-4 right-4 w-8 h-8 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-all duration-200"
            >
              <svg className="w-4 h-4 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </motion.button>

            <div className="text-center">
              {/* Main microphone animation */}
              <div className="relative mb-8">
                <motion.div
                  className="mx-auto w-48 h-48 rounded-full flex items-center justify-center relative"
                  animate={isListening ? {
                    scale: [1, 1.1, 1],
                  } : isSpeaking ? {
                    scale: [1, 1.05, 1],
                  } : {}}
                  transition={{
                    duration: 1,
                    repeat: isListening || isSpeaking ? Infinity : 0,
                    ease: "easeInOut"
                  }}
                  style={{
                    background: isListening 
                      ? 'linear-gradient(135deg, #ef4444, #dc2626)' 
                      : isSpeaking 
                      ? 'linear-gradient(135deg, #10b981, #059669)'
                      : 'linear-gradient(135deg, #A8E6A3, #F8E473)'
                  }}
                >
                  {/* Glowing effect */}
                  <motion.div
                    className="absolute inset-0 rounded-full"
                    animate={isListening || isSpeaking ? {
                      boxShadow: [
                        '0 0 20px rgba(239, 68, 68, 0.5)',
                        '0 0 40px rgba(239, 68, 68, 0.8)',
                        '0 0 20px rgba(239, 68, 68, 0.5)'
                      ]
                    } : {}}
                    transition={{ duration: 2, repeat: Infinity }}
                    style={{
                      background: isSpeaking 
                        ? 'linear-gradient(135deg, rgba(16, 185, 129, 0.3), rgba(5, 150, 105, 0.3))'
                        : 'linear-gradient(135deg, rgba(239, 68, 68, 0.3), rgba(220, 38, 38, 0.3))'
                    }}
                  />
                  
                  <motion.div
                    className="relative z-10 text-white text-6xl"
                    animate={isSpeaking ? { scale: [1, 1.1, 1] } : {}}
                    transition={{ duration: 0.5, repeat: Infinity }}
                  >
                    {isListening || isProcessing ? '🎤' : isSpeaking ? '🔊' : '🐾'}
                  </motion.div>
                </motion.div>

                {/* Waveform animation for listening */}
                {isListening && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="flex space-x-1">
                      {[...Array(5)].map((_, i) => (
                        <motion.div
                          key={i}
                          className="w-1 bg-white rounded-full"
                          animate={{
                            height: [20, 60, 20],
                            opacity: [0.5, 1, 0.5]
                          }}
                          transition={{
                            duration: 0.8,
                            repeat: Infinity,
                            delay: i * 0.1
                          }}
                        />
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Status text */}
              <motion.div
                key={voiceState}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-8"
              >
                {isListening && (
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">Слушаю...</h3>
                )}
                {isProcessing && (
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">Думаю...</h3>
                )}
                {isSpeaking && (
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">Говорю...</h3>
                )}
                {isError && (
                  <div className="text-red-600">
                    <h3 className="text-xl font-bold mb-2">Ошибка</h3>
                    <p className="text-sm">{errorMessage}</p>
                  </div>
                )}
                {voiceState === 'idle' && (
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">Голосовой режим</h3>
                )}
              </motion.div>

              {/* Action button */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={voiceState === 'idle' ? startRecording : voiceState === 'listening' ? stopRecording : undefined}
                disabled={isProcessing || isSpeaking}
                className={`px-8 py-4 rounded-full text-white font-semibold text-lg shadow-lg transition-all duration-200 ${
                  isListening
                    ? 'bg-red-500 hover:bg-red-600'
                    : voiceState === 'idle'
                    ? 'bg-gradient-to-r from-green-400 to-emerald-500 hover:from-green-500 hover:to-emerald-600'
                    : 'bg-gray-400 cursor-not-allowed'
                }`}
              >
                {voiceState === 'idle' ? 'Нажмите, чтобы говорить' : 
                 voiceState === 'listening' ? 'Остановить запись' : 
                 voiceState === 'processing' ? 'Обрабатываю...' :
                 voiceState === 'speaking' ? 'Говорю...' : 'Попробовать снова'}
              </motion.button>

              {/* Instructions */}
              {voiceState === 'idle' && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className="text-gray-600 text-sm mt-4"
                >
                  Нажмите кнопку и начните говорить. ESC для выхода.
                </motion.p>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default VoiceModal;
