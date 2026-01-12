
import { GoogleGenAI, Type } from "@google/genai";

const API_KEY = process.env.API_KEY || "";

const ai = new GoogleGenAI({ apiKey: API_KEY });

export const getGeminiConsultation = async (prompt: string) => {
  if (!API_KEY) return "API Key not configured. Please contact support.";
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        systemInstruction: `You are an expert Digital Business Consultant for DevEmpire. 
        A user is visiting our portfolio. Your goal is to help them choose the right service 
        (Web Development, Shopify Stores, App Development, Video Editing, or Social Media Management).
        Be professional, concise, and persuasive. Suggest how our services can grow their ROI.
        Always refer to prices in Indian Rupees (INR) using the ₹ symbol. Use Lakhs (L) and Crores (Cr) for large numbers.`,
        temperature: 0.7,
      },
    });
    return response.text || "I'm having trouble thinking right now. How can I help you grow your business?";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Error connecting to AI consultant. Please try again.";
  }
};

export const generateAIConcept = async (category: string, userPrompt: string) => {
  if (!API_KEY) throw new Error("API Key not configured");

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Category: ${category}. User Idea: ${userPrompt}`,
      config: {
        systemInstruction: `You are a high-end UI/UX Architect and Product Manager. 
        Generate a detailed product concept in JSON format.
        The output must be a JSON object with: 
        name (string), 
        description (string, catchy), 
        features (array of strings), 
        techStack (array of strings), 
        visualVibe (string, describing the design language).
        Make it sound extremely professional and modern.`,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            name: { type: Type.STRING },
            description: { type: Type.STRING },
            features: { type: Type.ARRAY, items: { type: Type.STRING } },
            techStack: { type: Type.ARRAY, items: { type: Type.STRING } },
            visualVibe: { type: Type.STRING }
          },
          required: ["name", "description", "features", "techStack", "visualVibe"]
        }
      }
    });
    return JSON.parse(response.text);
  } catch (error) {
    console.error("Gemini Concept Gen Error:", error);
    throw error;
  }
};
