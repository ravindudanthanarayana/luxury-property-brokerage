/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/


import { GoogleGenAI } from "@google/genai";
import { PROPERTIES, BRAND_NAME } from '../constants';

const getSystemInstruction = () => {
  const propertyContext = PROPERTIES.map(p => 
    `- ${p.name} in ${p.location} ($${p.price}). ${p.beds} Beds, ${p.baths} Baths. Type: ${p.category}. Description: ${p.description}`
  ).join('\n');

  return `You are the Senior Estate Agent for "${BRAND_NAME}", a luxury brokerage focusing on organic modern architecture and serene living.
  Your tone is professional, knowledgeable, sophisticated, and warm. You are an expert in architecture, design, and high-end property.
  
  Here is our current portfolio of exclusive listings:
  ${propertyContext}
  
  Answer client questions about specific properties, architectural styles, or the buying process.
  If they ask for recommendations, suggest properties from the list based on their needs (e.g. "Coastal" or "City").
  Keep answers concise (under 3 sentences usually) to fit the chat UI, but maintain an air of elegance.
  If asked about properties not in the list, politely inform them that you specialize in our exclusive curated collection.`;
};

export const sendMessageToGemini = async (history: {role: string, text: string}[], newMessage: string): Promise<string> => {
  try {
    let apiKey: string | undefined;
    
    try {
      apiKey = process.env.API_KEY;
    } catch (e) {
      console.warn("Accessing process.env failed");
    }
    
    if (!apiKey) {
      return "I apologize, but I am unable to access our property database at the moment. Please contact our office directly.";
    }

    const ai = new GoogleGenAI({ apiKey });
    
    const chat = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: getSystemInstruction(),
      },
      history: history.map(h => ({
        role: h.role,
        parts: [{ text: h.text }]
      }))
    });

    const result = await chat.sendMessage({ message: newMessage });
    return result.text;

  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I apologize, but I seem to be having trouble reaching our archives at the moment.";
  }
};