
import { GoogleGenAI, Chat } from "@google/genai";
import { EventDetails, Recommendation, LatLng } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
let chat: Chat | null = null;

export const getVenueRecommendations = async (
  details: EventDetails,
  location: LatLng
): Promise<{ text: string, recommendations: Recommendation[] }> => {
  const { eventType, guestCount, budget, date } = details;
  
  const prompt = `I'm planning a ${eventType} on ${date} for ${guestCount} people with a budget of $${budget}. Please find and recommend suitable venues near my current location. Provide a brief summary of why each is a good fit.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        tools: [{ googleMaps: {} }],
        toolConfig: {
          retrievalConfig: {
            latLng: location
          }
        }
      },
    });

    const text = response.text;
    const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
    
    const recommendations: Recommendation[] = groundingChunks
      .filter(chunk => chunk.maps)
      .map(chunk => ({
        title: chunk.maps.title,
        uri: chunk.maps.uri,
      }));

    return { text, recommendations };
  } catch (error) {
    console.error("Error fetching venue recommendations:", error);
    throw new Error("Failed to get recommendations from AI. Please check your API key and try again.");
  }
};

export const startChat = () => {
  chat = ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction: 'You are "Eva," a friendly and expert AI event planning assistant. Be concise, helpful, and use emojis to make the conversation engaging. Your goal is to help users with their event planning questions.',
    },
  });
};

export async function* sendChatMessage(message: string): AsyncGenerator<string> {
  if (!chat) {
    startChat();
  }

  try {
    const stream = await (chat as Chat).sendMessageStream({ message });
    for await (const chunk of stream) {
      yield chunk.text;
    }
  } catch (error) {
    console.error("Error sending chat message:", error);
    yield "I'm having trouble connecting right now. Please try again in a moment.";
  }
}
