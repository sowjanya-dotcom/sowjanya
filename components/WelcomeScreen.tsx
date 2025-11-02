
import React from 'react';
import { Language } from '../types';
import { UI_TEXT } from '../constants';

interface WelcomeScreenProps {
  onLanguageSelect: (language: Language) => void;
}

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onLanguageSelect }) => {
  return (
    <div
      className="h-screen w-screen flex items-center justify-center bg-cover bg-center"
      style={{ backgroundImage: `url(https://picsum.photos/seed/hampi/1920/1080)` }}
    >
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm"></div>
      <div className="relative z-10 text-center p-8 bg-cream/90 rounded-2xl shadow-2xl max-w-lg mx-4">
        <h1 className="text-3xl md:text-4xl font-bold text-royal-blue">
          {UI_TEXT[Language.EN].welcomeTitle}
        </h1>
        <h2 className="text-3xl md:text-4xl font-bold text-royal-blue mt-2">
          {UI_TEXT[Language.KA].welcomeTitle}
        </h2>
        <p className="text-royal-blue/80 mt-4 mb-8 text-lg">
          {UI_TEXT[Language.EN].welcomeSubtitle} / {UI_TEXT[Language.KA].welcomeSubtitle}
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={() => onLanguageSelect(Language.EN)}
            className="w-full sm:w-auto bg-karnataka-gold text-royal-blue font-bold py-3 px-8 rounded-lg text-xl transition-transform duration-300 hover:scale-105 hover:shadow-lg"
          >
            {UI_TEXT[Language.EN].englishButton}
          </button>
          <button
            onClick={() => onLanguageSelect(Language.KA)}
            className="w-full sm:w-auto bg-karnataka-gold text-royal-blue font-bold py-3 px-8 rounded-lg text-xl transition-transform duration-300 hover:scale-105 hover:shadow-lg"
          >
            {UI_TEXT[Language.KA].kannadaButton}
          </button>
        </div>
      </div>
    </div>
  );
};

export default WelcomeScreen;
