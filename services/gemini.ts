
import { GoogleGenAI, Type } from "@google/genai";
import { WebsiteContent } from "../types";

// Always use const ai = new GoogleGenAI({apiKey: process.env.API_KEY});
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateWebsiteTemplate = async (businessName: string, businessType: string, vibe: string): Promise<WebsiteContent> => {
  const prompt = `Buat konten website landing page untuk bisnis bernama "${businessName}" di sektor "${businessType}" dengan suasana "${vibe}". Jawab dalam format JSON.`;

  // Using gemini-3-pro-preview for complex structured JSON generation tasks
  const response = await ai.models.generateContent({
    model: "gemini-3-pro-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          heroHeadline: { type: Type.STRING },
          heroSubheadline: { type: Type.STRING },
          aboutText: { type: Type.STRING },
          services: { 
            type: Type.ARRAY, 
            items: { type: Type.STRING } 
          },
          contactInfo: {
            type: Type.OBJECT,
            properties: {
              whatsapp: { type: Type.STRING },
              address: { type: Type.STRING }
            },
            required: ["whatsapp", "address"]
          },
          themeColor: { type: Type.STRING, description: "hex code color relevant to the business vibe" }
        },
        required: ["title", "heroHeadline", "heroSubheadline", "aboutText", "services", "contactInfo", "themeColor"]
      }
    }
  });

  const text = response.text;
  if (!text) {
    throw new Error("Failed to generate content from Gemini API");
  }

  return JSON.parse(text) as WebsiteContent;
};

export const generateMarketingCopy = async (product: string, promoType: string): Promise<string> => {
  const prompt = `Buat pesan promosi WhatsApp yang menarik untuk ${product} dengan jenis promo "${promoType}". Gunakan Bahasa Indonesia yang kasual namun persuasif untuk pelanggan UMKM.`;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
  });

  // response.text is a property, returning empty string if undefined
  return response.text || "";
};
