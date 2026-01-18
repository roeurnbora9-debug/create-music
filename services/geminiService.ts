
import { GoogleGenAI, Type } from "@google/genai";
import { GenerationResponse } from "../types";

const API_KEY = process.env.API_KEY;

export const generateMusicPrompts = async (instrument: string): Promise<GenerationResponse> => {
  if (!API_KEY) {
    throw new Error("API Key is missing");
  }

  const ai = new GoogleGenAI({ apiKey: API_KEY });
  
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Generate 5 high-quality, professional music prompts for SUNO AI based on the musical instrument: "${instrument}". 
    Each prompt must be unique and explore different genres (e.g., Cinematic, Lofi, EDM, Jazz, Classical). 
    Focus on how the "${instrument}" is used in the arrangement. 
    Ensure the descriptions are vivid and use musical terminology that SUNO AI understands (tempo, mood, specific sub-genres, instrumentation balance).`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          prompts: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                id: { type: Type.STRING },
                title: { type: Type.STRING },
                genre: { type: Type.STRING },
                mood: { type: Type.STRING },
                description: { type: Type.STRING },
                fullPrompt: { type: Type.STRING, description: "The optimized string to copy-paste into Suno AI's prompt box." }
              },
              required: ["id", "title", "genre", "mood", "description", "fullPrompt"]
            }
          }
        },
        required: ["prompts"]
      }
    }
  });

  try {
    const data = JSON.parse(response.text);
    return data as GenerationResponse;
  } catch (error) {
    console.error("Failed to parse Gemini response:", error);
    throw new Error("Failed to generate musical prompts. Please try again.");
  }
};
