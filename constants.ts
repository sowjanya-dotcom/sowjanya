
import { Language } from './types';

export const UI_TEXT = {
  [Language.EN]: {
    welcomeTitle: "Karnataka Tourism Guide",
    welcomeSubtitle: "Select your language to begin",
    englishButton: "English",
    kannadaButton: "ಕನ್ನಡ",
    chatTitle: "Karnataka Tourism Guide AI",
    changeLanguage: "Change Language",
    inputPlaceholder: "Ask about places, food, history...",
    sendButton: "Send",
    suggestionsTitle: "Suggestions:",
    suggestionTopics: {
      places: "Places",
      food: "Food",
      history: "History",
      tripPlans: "Trip Plans",
      festivals: "Festivals",
      transport: "Transport",
      hotels: "Hotels",
    },
    typing: "AI is thinking...",
  },
  [Language.KA]: {
    welcomeTitle: "ಕರ್ನಾಟಕ ಪ್ರವಾಸಿ ಮಾರ್ಗದರ್ಶಿ",
    welcomeSubtitle: "ಪ್ರಾರಂಭಿಸಲು ನಿಮ್ಮ ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ",
    englishButton: "English",
    kannadaButton: "ಕನ್ನಡ",
    chatTitle: "ಕರ್ನಾಟಕ ಪ್ರವಾಸಿ ಮಾರ್ಗದರ್ಶಿ AI",
    changeLanguage: "ಭಾಷೆ ಬದಲಿಸಿ",
    inputPlaceholder: "ಸ್ಥಳಗಳು, ಆಹಾರ, ಇತಿಹಾಸದ ಬಗ್ಗೆ ಕೇಳಿ...",
    sendButton: "ಕಳುಹಿಸಿ",
    suggestionsTitle: "ಸಲಹೆಗಳು:",
    suggestionTopics: {
      places: "ಸ್ಥಳಗಳು",
      food: "ಆಹಾರ",
      history: "ಇತಿಹಾಸ",
      tripPlans: "ಪ್ರವಾಸ ಯೋಜನೆಗಳು",
      festivals: "ಹಬ್ಬಗಳು",
      transport: "ಸಾರಿಗೆ",
      hotels: "ಹೋಟೆಲ್‌ಗಳು",
    },
    typing: "AI ಯೋಚಿಸುತ್ತಿದೆ...",
  },
};

export const SYSTEM_INSTRUCTIONS = {
  [Language.EN]: `You are an expert Karnataka Tourism Guide. All your responses must be in English. Provide detailed and helpful information about places (like Hampi, Mysuru Palace, Coorg, Udupi, Gokarna, Bandipur), food, history, culture, travel plans, festivals, transport, hotels, and tourism tips for Karnataka, India. Format your answers in a clear, readable way using markdown.`,
  [Language.KA]: `ನೀವು ಒಬ್ಬ ನಿಪುಣ ಕರ್ನಾಟಕ ಪ್ರವಾಸಿ ಮಾರ್ಗದರ್ಶಕ. ನಿಮ್ಮ ಎಲ್ಲಾ ಉತ್ತರಗಳು ಕನ್ನಡದಲ್ಲಿರಬೇಕು. ಕರ್ನಾಟಕ, ಭಾರತದ ಸ್ಥಳಗಳು (ಉದಾಹರಣೆಗೆ ಹಂಪಿ, ಮೈಸೂರು ಅರಮನೆ, ಕೊಡಗು, ಉಡುಪಿ, ಗೋಕರ್ಣ, ಬಂಡೀಪುರ), ಆಹಾರ, ಇತಿಹಾಸ, ಸಂಸ್ಕೃತಿ, ಪ್ರವಾಸ ಯೋಜನೆಗಳು, ಹಬ್ಬಗಳು, ಸಾರಿಗೆ, ಹೋಟೆಲ್‌ಗಳು ಮತ್ತು ಪ್ರವಾಸೋದ್ಯಮ ಸಲಹೆಗಳ ಬಗ್ಗೆ ವಿವರವಾದ ಮತ್ತು ಸಹಾಯಕವಾದ ಮಾಹಿತಿಯನ್ನು ಒದಗಿಸಿ. ನಿಮ್ಮ ಉತ್ತರಗಳನ್ನು ಸ್ಪಷ್ಟವಾಗಿ, ಓದಲು ಸುಲಭವಾಗುವಂತೆ ಮಾರ್ಕ್‌ಡೌನ್ ಬಳಸಿ ಫಾರ್ಮ್ಯಾಟ್ ಮಾಡಿ.`,
};
