import React from 'react';
import { motion } from 'framer-motion';

interface QuickReplyButtonsProps {
  buttons: string[];
  onButtonClick: (buttonText: string) => void;
}

const QuickReplyButtons: React.FC<QuickReplyButtonsProps> = ({ buttons, onButtonClick }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      className="flex flex-wrap gap-2 mt-2 ml-12"
    >
      {buttons.map((button, index) => (
        <motion.button
          key={index}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4 + index * 0.1 }}
          whileHover={{ 
            scale: 1.05, 
            y: -2,
            boxShadow: '0 8px 25px rgba(0,0,0,0.15)'
          }}
          whileTap={{ scale: 0.95 }}
          onClick={() => onButtonClick(button)}
          className="px-4 py-2 bg-gradient-to-r from-green-100 to-yellow-100 hover:from-green-200 hover:to-yellow-200 text-gray-700 text-sm font-medium rounded-full border border-green-200/50 shadow-sm hover:shadow-md transition-all duration-200 backdrop-blur-sm"
        >
          {button}
        </motion.button>
      ))}
    </motion.div>
  );
};

export default QuickReplyButtons;
