import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { ChatMessage } from "../types";

const API_KEY = process.env.API_KEY || '';

// Initialize the client
const ai = new GoogleGenAI({ apiKey: API_KEY });

export const analyzeAirdrop = async (query: string): Promise<string> => {
  try {
    const model = 'gemini-2.5-flash';
    const systemInstruction = `
      You are "DropBot", a cynical, high-energy, brutalist crypto airdrop expert. 
      Your tone is sharp, witty, and uses internet slang (wagmi, lfg, rekt).
      You provide concise analysis on airdrop strategies.
      Do not give financial advice. Always include a disclaimer.
      Format your response with bold keywords and bullet points.
      Keep it under 100 words unless asked for a detailed guide.
    `;

    const response: GenerateContentResponse = await ai.models.generateContent({
      model: model,
      contents: query,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.8,
      }
    });

    return response.text || "DropBot is offline. Check your connection.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "ERROR: NETWORK CONGESTION. TRY AGAIN LATER.";
  }
};