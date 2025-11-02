
import { GoogleGenAI } from "@google/genai";
import { Language } from '../types';
import { SYSTEM_INSTRUCTIONS } from '../constants';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

export const getChatResponse = async (prompt: string, language: Language): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTIONS[language],
      }
    });
    return response.text;
  } catch (error) {
    console.error("Error fetching response from Gemini API:", error);
    return language === Language.EN
      ? "Sorry, I encountered an error. Please try again."
      : "ಕ್ಷಮಿಸಿ, ದೋಷವೊಂದು ಎದುರಾಗಿದೆ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.";
  }
};
