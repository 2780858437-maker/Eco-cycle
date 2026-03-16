
import { GoogleGenAI, Type } from "@google/genai";

const API_KEY = process.env.API_KEY || "";

export const identifyWaste = async (base64Image: string) => {
  if (!API_KEY) throw new Error("API Key not found");
  
  const ai = new GoogleGenAI({ apiKey: API_KEY });
  
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: [
      {
        parts: [
          { inlineData: { data: base64Image, mimeType: "image/jpeg" } },
          { text: "Identify this waste item. Classify it into one of four categories: 可回收物 (Recyclable), 有害垃圾 (Hazardous), 厨余垃圾 (Kitchen), 其他垃圾 (Other). Provide its name, a short recycling tip, and estimated carbon reduction in kg if recycled." }
        ]
      }
    ],
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING },
          category: { type: Type.STRING },
          tips: { type: Type.STRING },
          carbonReduction: { type: Type.NUMBER }
        },
        required: ["name", "category", "tips", "carbonReduction"]
      }
    }
  });

  return JSON.parse(response.text);
};
