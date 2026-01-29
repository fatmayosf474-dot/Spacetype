
import { GoogleGenAI, Type } from "@google/genai";
import { Language } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function getAIDynamicWords(lang: Language, wpm: number): Promise<string[]> {
  const difficulty = wpm < 30 ? "simple" : wpm < 60 ? "scientific" : "complex";
  const prompt = `Generate a JSON array of 15 unique, useful, and short sentences related to astronomy, science, or future technology. 
  Language: ${lang === Language.MIXED ? 'a mix of Arabic and English' : lang === Language.ARABIC ? 'Arabic' : 'English'}.
  Difficulty Level: ${difficulty}.
  Each sentence should be between 4 and 8 words long. Ensure the sentences are grammatically correct and meaningful.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: { type: Type.STRING }
        }
      }
    });

    return JSON.parse(response.text) || [];
  } catch (error) {
    console.error("Failed to fetch AI sentences:", error);
    return [];
  }
}
