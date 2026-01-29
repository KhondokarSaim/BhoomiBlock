
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzeLandDocument = async (text: string) => {
  const model = 'gemini-3-flash-preview';
  
  const prompt = `Analyze the following text from a land registration deed (Dalil) in the context of Bangladesh. 
  The analysis should focus on identifying standard fields: Mouza, Khatian, and Dag Numbers.
  
  Check for:
  1. Internal consistency (do the numbers stay consistent throughout the document?).
  2. Potential red flags for fraud (unexpected formatting or missing identification).
  3. Proper mentions of NID and owner details.
  
  Document Text:
  ${text}
  
  Provide a professional assessment in English.`;

  const response = await ai.models.generateContent({
    model,
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          isAuthentic: { type: Type.BOOLEAN },
          score: { type: Type.NUMBER, description: "Authenticity score from 0 to 100" },
          observations: { 
            type: Type.ARRAY, 
            items: { type: Type.STRING },
            description: "Findings regarding Mouza, Khatian, Dag consistency"
          }
        },
        required: ["isAuthentic", "score", "observations"]
      }
    }
  });

  return JSON.parse(response.text || '{}');
};
