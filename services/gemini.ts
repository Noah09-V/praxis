
import { GoogleGenAI, Type } from "@google/genai";
import { QuizQuestion } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function generateQuiz(category: string, count: number = 3): Promise<QuizQuestion[]> {
  const prompt = `Generate ${count} professional-grade Praxis Core ${category} (5713/5723) practice questions. 
  
  Content Focus:
  - If Reading: Focus on passage-based questions that require identifying the central argument or synthesizing information from two sources.
  - If Writing: Focus on complex sentence structure, logical organization in context, and specific mechanical errors like parallel structure or modifier placement.
  
  Format:
  - Provide realistic passage text for Reading.
  - Explanation must follow the "Strategic Analysis" format: State why the correct answer is logically sound based on the text/grammar rule, and explicitly explain why the most tempting "trap" answer is out-of-scope or logically flawed.
  
  Target Audience: Professional teachers in training who need high-rigor practice.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              question: { type: Type.STRING, description: "The quiz question or passage followed by a question." },
              options: { 
                type: Type.ARRAY, 
                items: { type: Type.STRING },
                description: "Four possible answer choices."
              },
              correctAnswer: { type: Type.INTEGER, description: "The index (0-3) of the correct choice." },
              explanation: { type: Type.STRING, description: "The strategic analysis of the question." }
            },
            required: ["question", "options", "correctAnswer", "explanation"]
          }
        }
      }
    });

    const text = response.text;
    if (!text) return [];
    return JSON.parse(text);
  } catch (error) {
    console.error("Failed to generate quiz:", error);
    return [];
  }
}
