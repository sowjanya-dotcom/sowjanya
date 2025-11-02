
import React, { useState, useCallback } from 'react';
import { Language } from './types';
import WelcomeScreen from './components/WelcomeScreen';
import ChatScreen from './components/ChatScreen';

const App: React.FC = () => {
  const [language, setLanguage] = useState<Language | null>(null);

  const handleLanguageSelect = useCallback((lang: Language) => {
    setLanguage(lang);
  }, []);

  const handleLanguageChange = useCallback(() => {
    setLanguage(null);
  }, []);

  return (
    <div className="font-sans">
      {language === null ? (
        <WelcomeScreen onLanguageSelect={handleLanguageSelect} />
      ) : (
        <ChatScreen language={language} onLanguageChange={handleLanguageChange} />
      )}
    </div>
  );
};

export default App;
