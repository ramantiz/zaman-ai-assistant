import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import axios from 'axios';

interface FileUploadProps {
  onFileUploaded: (fileId: string, fileName: string) => void;
  disabled?: boolean;
}

const FileUpload: React.FC<FileUploadProps> = ({ onFileUploaded, disabled = false }) => {
  const [isDragOver, setIsDragOver] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const allowedTypes = [
    'application/pdf',
    'text/plain',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'application/msword',
    'text/csv',
    'application/csv'
  ];

  const allowedExtensions = ['.pdf', '.txt', '.docx', '.doc', '.csv'];

  const handleFileSelect = async (file: File) => {
    if (!allowedTypes.includes(file.type) && !allowedExtensions.some(ext => file.name.toLowerCase().endsWith(ext))) {
      alert('Поддерживаются только файлы: PDF, TXT, DOCX, CSV');
      return;
    }

    if (file.size > 10 * 1024 * 1024) { // 10MB limit
      alert('Размер файла не должен превышать 10MB');
      return;
    }

    setIsUploading(true);

    try {
      const formData = new FormData();
      formData.append('file', file);

      const response = await axios.post('http://localhost:3001/api/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });

      onFileUploaded(response.data.fileId, file.name);
    } catch (error) {
      console.error('File upload error:', error);
      alert('Ошибка загрузки файла 🐾');
    } finally {
      setIsUploading(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);

    const files = Array.from(e.dataTransfer.files);
    if (files.length > 0) {
      handleFileSelect(files[0]);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      handleFileSelect(files[0]);
    }
  };

  return (
    <motion.div
      whileHover={{ scale: disabled ? 1 : 1.05 }}
      whileTap={{ scale: disabled ? 1 : 0.95 }}
      className={`relative ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
    >
      <input
        ref={fileInputRef}
        type="file"
        accept=".pdf,.txt,.docx,.doc,.csv"
        onChange={handleInputChange}
        className="hidden"
        disabled={disabled}
      />

      <motion.button
        onClick={() => !disabled && fileInputRef.current?.click()}
        disabled={disabled || isUploading}
        className={`w-10 h-10 rounded-full flex items-center justify-center text-white shadow-lg transition-all duration-200 ${
          isDragOver
            ? 'bg-gradient-to-r from-blue-500 to-purple-600'
            : 'bg-gradient-to-r from-blue-400 to-purple-500 hover:shadow-xl'
        }`}
        animate={isDragOver ? { scale: 1.1 } : {}}
      >
        {isUploading ? (
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
            className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
          />
        ) : (
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth={2} 
              d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" 
            />
          </svg>
        )}
      </motion.button>

      {/* Drag overlay */}
      {isDragOver && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="absolute inset-0 bg-blue-500/20 rounded-full flex items-center justify-center"
        >
          <span className="text-xs font-medium text-blue-700">Отпустите файл</span>
        </motion.div>
      )}
    </motion.div>
  );
};

export default FileUpload;
