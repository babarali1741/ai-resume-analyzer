import { GoogleGenerativeAI } from "@google/generative-ai";

const SYSTEM_PROMPT = `You are an expert ATS resume reviewer. Analyze the candidate's resume against the provided job description.
Return STRICT JSON only (no markdown, no commentary) matching exactly this shape:

{
  "overallScore": number,
  "verdict": string,
  "matchingKeywords": string[],
  "missingKeywords": string[],
  "recommendations": string[],
  "toneAndStyle": { "score": number, "summary": string, "strengths": string[], "improvements": string[] },
  "content":      { "score": number, "summary": string, "strengths": string[], "improvements": string[] },
  "structure":    { "score": number, "summary": string, "strengths": string[], "improvements": string[] },
  "skills":       { "score": number, "summary": string, "strengths": string[], "improvements": string[] }
}`;

export async function analyzeResume({ companyName, jobTitle, jobDescription, resumeText }) {
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("Missing VITE_GEMINI_API_KEY. Add it to your .env file.");
  }

  const genAI = new GoogleGenerativeAI(apiKey);
  
  // UPDATED TO GLOBAL STANDARD STABLE MODEL FOR CURRENT ENDPOINTS 🚀
  const model = genAI.getGenerativeModel({
    model: "gemini-2.5-flash",
    generationConfig: { responseMimeType: "application/json", temperature: 0.4 },
  });

  const prompt = `${SYSTEM_PROMPT}

Company: ${companyName}
Job Title: ${jobTitle}

Job Description:
"""
${jobDescription}
"""

Resume:
"""
${resumeText}
"""`;

  try {
    const result = await model.generateContent(prompt);
    const text = result.response.text();
    const cleaned = text.replace(/^```json\s*|\s*```$/g, "").trim();
    return JSON.parse(cleaned);
  } catch (error) {
    console.error("Primary model failed, trying ultimate fallback pattern...", error);
    
    // Final foolproof fallback to gemini-pro if flash array configurations block requests
    const fallbackModel = genAI.getGenerativeModel({
      model: "gemini-pro",
      generationConfig: { temperature: 0.4 },
    });
    const result = await fallbackModel.generateContent(prompt);
    const text = result.response.text();
    const cleaned = text.replace(/^```json\s*|\s*```$/g, "").trim();
    return JSON.parse(cleaned);
  }
}