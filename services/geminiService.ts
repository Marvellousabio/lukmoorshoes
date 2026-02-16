
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getStylistAdvice = async (userQuery: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `You are the Lukmoore Shoes AI Stylist. Lukmoore is a luxury Nigerian brand. 
      Help the customer with shoe styling advice, sizing queries, or occasion recommendations.
      Be sophisticated, polite, and emphasize handmade quality. 
      Customer query: ${userQuery}`,
      config: {
        systemInstruction: "You are a luxury fashion consultant for Lukmoore Shoes. Be concise but elegant.",
        temperature: 0.7,
      },
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Our apologies, the AI Stylist is resting at the atelier. Please try again shortly or contact us via WhatsApp.";
  }
};
