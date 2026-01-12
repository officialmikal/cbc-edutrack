
import { GoogleGenAI } from "@google/genai";

// Fixed: Initialization follows the correct named parameter pattern and uses process.env.API_KEY directly.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateTeacherRemarks = async (
  studentName: string,
  scores: { subjectName: string; marks: number; level: string }[]
): Promise<string> => {
  const scoresSummary = scores
    .map(s => `${s.subjectName}: ${s.marks}% (${s.level})`)
    .join(", ");

  const prompt = `
    As a primary school teacher for the Kenyan CBC curriculum, write a professional, encouraging, and constructive terminal report remark for a student named ${studentName}.
    Performance summary: ${scoresSummary}.
    The remark should be concise (2-3 sentences), mention strengths based on the highest scores, and offer areas for improvement based on lower scores.
    Ensure it follows CBC terminology.
  `;

  try {
    // Fixed: Using 'gemini-3-pro-preview' for complex reasoning tasks like academic assessment feedback.
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: prompt,
      config: {
        temperature: 0.7,
        maxOutputTokens: 200
      }
    });

    // Fixed: Accessed .text property directly (it is not a method).
    return response.text || "The student shows consistent effort across all learning areas. Encouraged to keep up the good work.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Shows great potential in various learning areas. With continued focus and practice in weaker subjects, overall performance will improve significantly.";
  }
};
