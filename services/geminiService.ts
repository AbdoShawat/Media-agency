import { GoogleGenAI } from "@google/genai";
import { SocialPostResult, CopyTone } from "../types";

const apiKey = process.env.API_KEY;

// Initialize the client only if the key is available.
const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

export const generateSocialCopy = async (
  topic: string,
  tone: CopyTone
): Promise<SocialPostResult[]> => {
  if (!ai) {
    console.warn("API Key is missing");
    return [
      { platform: 'twitter', content: "API Key missing. Configure your environment." },
      { platform: 'instagram', content: "API Key missing." },
      { platform: 'linkedin', content: "API Key missing." }
    ];
  }

  const model = 'gemini-2.5-flash';
  
  const prompt = `
    You are a Lead Creative at "The Majlis Studio", a boutique agency in Dubai Design District.
    Your clients are high-end, niche local brands (perfumers, specialty coffee, luxury real estate, modern art).
    
    Language Style:
    - Write in flawless, punchy English.
    - INFUSE it with the "Arab Modern" vibe. Use cultural references (oud, hospitality, late nights, dates, AC, desert calm).
    - Occasionally drop a transliterated word if it adds flavor (e.g., "Yalla", "Khalas", "Habibi", "Vibe", "Shabab").
    - Avoid corporate speak. Sound like a cool, well-traveled creative from the region.

    Topic: "${topic}"
    Tone: ${tone}

    Requirements:
    1. Twitter/X: Very short. Witty. Maybe one hashtag.
    2. Instagram: Aesthetic caption. Focus on the visual/feeling. 3-5 curated hashtags.
    3. LinkedIn: Professional but visionary. Focus on "Regional Growth" or "Cultural Impact".

    Output Format: Return ONLY a raw JSON array (no markdown blocks) with the following structure:
    [{"platform": "twitter", "content": "..."}, {"platform": "instagram", "content": "..."}, {"platform": "linkedin", "content": "..."}]
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        responseMimeType: "application/json"
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from Gemini");

    return JSON.parse(text) as SocialPostResult[];
  } catch (error) {
    console.error("Error generating copy:", error);
    return [
      { platform: 'twitter', content: "System overload, Habibi. Try again." },
      { platform: 'instagram', content: "Creative block. Refresh needed." },
      { platform: 'linkedin', content: "Out of office." }
    ];
  }
};