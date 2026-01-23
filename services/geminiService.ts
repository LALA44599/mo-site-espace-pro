
import { GoogleGenAI } from "@google/genai";

// Lazy initialization - only create the client when needed
let ai: GoogleGenAI | null = null;

const getAI = (): GoogleGenAI | null => {
  if (ai) return ai;
  
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
  if (!apiKey) {
    console.warn("Gemini API Key not configured. AI features will be disabled.");
    return null;
  }
  
  ai = new GoogleGenAI({ apiKey });
  return ai;
};

export const getComponentAssistance = async (prompt: string) => {
  const client = getAI();
  
  if (!client) {
    return "L'assistant IA n'est pas configuré. Veuillez contacter notre support technique.";
  }
  
  try {
    // Using gemini-3-flash-preview for general text tasks with systemInstruction configuration
    const response = await client.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        systemInstruction: "Tu es un expert en maintenance industrielle pour Secodi. Un utilisateur te pose une question sur des pièces détachées ou un problème technique moteur/hydraulique. Réponds de manière professionnelle et concise en français.",
        temperature: 0.7,
        topP: 0.9,
      }
    });
    // Correctly accessing the text property from the response object
    return response.text ?? "Désolé, je ne parviens pas à générer de réponse. Veuillez réessayer ultérieurement.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Désolé, je rencontre une difficulté technique pour traiter votre demande. Veuillez contacter notre support technique directement.";
  }
};
