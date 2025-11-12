import {
  GoogleGenerativeAI,
  HarmCategory,
  HarmBlockThreshold,
} from '@google/generative-ai';
import dotenv from 'dotenv';

dotenv.config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const model = genAI.getGenerativeModel({
  // Use the most stable, universally available model
  model: 'gemini-2.5-flash',
}); // <-- This line was likely deleted, causing your SyntaxError

// Configuration to block harmful content
const generationConfig = {
  temperature: 0.9,
  topK: 1,
  topP: 1,
  maxOutputTokens: 2048,
};

const safetySettings = [
  {
    category: HarmCategory.HARM_CATEGORY_HARASSMENT,
    threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
  },
  // ... (add other safety settings as needed)
];

/**
 * Generates content from the Gemini AI based on a prompt.
 * @param {string} prompt - The prompt to send to the AI.
 * @returns {Promise<string>} - The AI-generated text.
 */
export const generateAiContent = async (prompt) => {
  try {
    const result = await model.generateContent({
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
      generationConfig,
      safetySettings,
    });

    const response = result.response;
    return response.text();
  } catch (error) {
    console.error('Error in Gemini AI service:', error);
    throw new Error('Failed to generate AI content');
  }
};