import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { Language } from '../types';

interface LanguageCardProps {
  language: Language;
  isSelected?: boolean;
  onClick?: () => void;
}

export const LanguageCard: React.FC<LanguageCardProps> = ({ 
  language, 
  isSelected = false,
  onClick 
}) => {
  return (
    <div
      onClick={onClick}
      className={`relative p-6 rounded-2xl cursor-pointer transition-all duration-300 group ${
        isSelected
          ? 'bg-gradient-to-br from-primary-100 to-primary-50 border-2 border-primary-500 shadow-lg'
          : 'bg-white border-2 border-transparent hover:border-primary-200 hover:shadow-md'
      }`}
    >
      {isSelected && (
        <div className="absolute top-4 right-4">
          <CheckCircle2 className="text-primary-500" size={24} />
        </div>
      )}
      
      <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${language.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
        <span className="text-3xl">{language.flagEmoji}</span>
      </div>
      
      <h3 className={`text-xl font-bold mb-2 ${isSelected ? 'text-primary-600' : 'text-accent-500'}`}>
        {language.name}
      </h3>
      
      <p className="text-gray-600 text-sm">
        {language.description}
      </p>
    </div>
  );
};
