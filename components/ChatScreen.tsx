
import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Language, Message, Sender } from '../types';
import { UI_TEXT } from '../constants';
import { getChatResponse } from '../services/geminiService';

interface ChatScreenProps {
  language: Language;
  onLanguageChange: () => void;
}

const BotMessage: React.FC<{ text: string }> = ({ text }) => {
    // A simple markdown-to-html renderer
    const renderText = (txt: string) => {
        const boldRegex = /\*\*(.*?)\*\*/g;
        const listRegex = /^\s*[\*\-]\s(.*)/gm;

        let html = txt
            .replace(boldRegex, '<strong>$1</strong>')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;');
            
        const lines = html.split('\n');
        let inList = false;
        html = lines.map(line => {
            if (listRegex.test(line)) {
                const item = line.replace(/^\s*[\*\-]\s/, '');
                if (!inList) {
                    inList = true;
                    return `<ul><li>${item}</li>`;
                }
                return `<li>${item}</li>`;
            } else {
                if (inList) {
                    inList = false;
                    return `</ul><p>${line}</p>`;
                }
                return `<p>${line}</p>`;
            }
        }).join('');

        if (inList) {
            html += '</ul>';
        }

        return html.replace(/<p><\/p>/g, '<br/>'); // Preserve line breaks
    };

    return (
        <div className="col-start-1 col-end-12 p-3 rounded-lg">
            <div className="flex flex-row items-start">
                <div className="flex items-center justify-center h-10 w-10 rounded-full bg-karnataka-gold text-royal-blue font-bold flex-shrink-0">
                    AI
                </div>
                <div className="relative ml-3 text-sm bg-white py-2 px-4 shadow-md rounded-xl">
                    <div className="prose prose-sm max-w-none" dangerouslySetInnerHTML={{ __html: renderText(text) }}></div>
                </div>
            </div>
        </div>
    );
};


const UserMessage: React.FC<{ text: string }> = ({ text }) => (
    <div className="col-start-2 col-end-13 p-3 rounded-lg">
        <div className="flex items-center justify-start flex-row-reverse">
             <div className="flex items-center justify-center h-10 w-10 rounded-full bg-royal-blue text-white font-bold flex-shrink-0">
                You
            </div>
            <div className="relative mr-3 text-sm bg-karnataka-gold text-royal-blue py-2 px-4 shadow-md rounded-xl">
                <div>{text}</div>
            </div>
        </div>
    </div>
);


const ChatScreen: React.FC<ChatScreenProps> = ({ language, onLanguageChange }) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [userInput, setUserInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);
  const T = UI_TEXT[language];

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleSendMessage = useCallback(async (text: string) => {
    if (!text.trim() || isLoading) return;

    const userMessage: Message = { id: Date.now().toString(), text, sender: Sender.USER };
    setMessages(prev => [...prev, userMessage]);
    setUserInput('');
    setIsLoading(true);

    try {
        const botResponseText = await getChatResponse(text, language);
        const botMessage: Message = {
            id: (Date.now() + 1).toString(),
            text: botResponseText,
            sender: Sender.BOT,
        };
        setMessages(prev => [...prev, botMessage]);
    } catch (error) {
        console.error("Failed to get response:", error);
        const errorMessage: Message = {
            id: (Date.now() + 1).toString(),
            text: "An error occurred. Please try again.",
            sender: Sender.BOT,
        };
        setMessages(prev => [...prev, errorMessage]);
    } finally {
        setIsLoading(false);
    }
  }, [isLoading, language]);


  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSendMessage(userInput);
  };
  
  const handleSuggestionClick = (suggestionKey: keyof typeof T.suggestionTopics) => {
      const suggestionText = T.suggestionTopics[suggestionKey];
      let prompt = suggestionText;
      if (language === Language.EN) {
        prompt = `Tell me about ${suggestionText.toLowerCase()} in Karnataka.`;
      } else {
        prompt = `ಕರ್ನಾಟಕದಲ್ಲಿನ ${suggestionText} ಬಗ್ಗೆ ನನಗೆ ತಿಳಿಸಿ.`;
      }
      handleSendMessage(prompt);
  };


  return (
    <div className="flex h-screen antialiased text-gray-800">
      <div className="flex flex-col h-full w-full">
        {/* Header */}
        <header className="flex-shrink-0 flex justify-between items-center p-4 bg-royal-blue text-white shadow-md">
          <h1 className="text-xl font-semibold">{T.chatTitle}</h1>
          <button onClick={onLanguageChange} className="text-sm py-1 px-3 bg-white/20 rounded-md hover:bg-white/30 transition-colors">
            {T.changeLanguage}
          </button>
        </header>
        
        {/* Chat area */}
        <div className="flex-grow p-4 overflow-y-auto bg-cream">
            <div className="grid grid-cols-12 gap-y-2">
                {messages.map(msg => 
                    msg.sender === Sender.BOT ? <BotMessage key={msg.id} text={msg.text} /> : <UserMessage key={msg.id} text={msg.text} />
                )}
                {isLoading && (
                    <div className="col-start-1 col-end-12 p-3 rounded-lg">
                        <div className="flex flex-row items-center">
                            <div className="flex items-center justify-center h-10 w-10 rounded-full bg-karnataka-gold text-royal-blue font-bold flex-shrink-0">
                                AI
                            </div>
                            <div className="relative ml-3 text-sm bg-white py-2 px-4 shadow-md rounded-xl">
                               <div className="flex items-center space-x-1">
                                    <span className="w-2 h-2 bg-royal-blue rounded-full animate-pulse [animation-delay:-0.3s]"></span>
                                    <span className="w-2 h-2 bg-royal-blue rounded-full animate-pulse [animation-delay:-0.15s]"></span>
                                    <span className="w-2 h-2 bg-royal-blue rounded-full animate-pulse"></span>
                               </div>
                            </div>
                        </div>
                    </div>
                )}
                <div ref={chatEndRef} />
            </div>
        </div>

        {/* Suggestions & Input */}
        <div className="p-4 bg-gray-100 border-t">
          {messages.length === 0 && (
             <div className="mb-2 text-center">
                 <p className="text-sm font-medium text-gray-600 mb-2">{T.suggestionsTitle}</p>
                 <div className="flex flex-wrap gap-2 justify-center">
                    {(Object.keys(T.suggestionTopics) as Array<keyof typeof T.suggestionTopics>).map(key => (
                         <button key={key} onClick={() => handleSuggestionClick(key)} className="px-3 py-1 bg-white border border-royal-blue/50 text-royal-blue rounded-full text-sm hover:bg-royal-blue hover:text-white transition-colors">
                             {T.suggestionTopics[key]}
                         </button>
                    ))}
                 </div>
             </div>
          )}

          <form onSubmit={handleSubmit} className="w-full">
            <div className="relative flex">
              <input
                type="text"
                value={userInput}
                onChange={(e) => setUserInput(e.target.value)}
                placeholder={T.inputPlaceholder}
                className="w-full focus:outline-none focus:placeholder-gray-400 text-gray-600 placeholder-gray-600 pl-4 bg-white rounded-l-md py-3 border border-r-0 border-gray-300 focus:ring-2 focus:ring-karnataka-gold"
                disabled={isLoading}
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center rounded-r-md px-4 py-3 transition duration-300 ease-in-out text-white bg-royal-blue hover:bg-opacity-90 focus:outline-none disabled:bg-gray-400"
                disabled={isLoading || !userInput.trim()}
              >
                <span className="font-bold">{T.sendButton}</span>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-6 w-6 ml-2 transform rotate-90">
                    <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z"></path>
                </svg>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ChatScreen;
