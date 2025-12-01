import { GoogleGenAI, Type, GenerateContentResponse } from "@google/genai";
import { ExamQuestion } from '../types';

// Initialize the Gemini API client
// The API key is obtained exclusively from the environment variable process.env.API_KEY
// This ensures compatibility with Node.js environments and secure build pipelines.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

/**
 * A centralized error handler for Gemini API calls.
 * It inspects the error and throws a more user-friendly message.
 * @param error The original error caught.
 * @param context A string describing the action that failed (e.g., "generating exam").
 */
const handleGeminiError = (error: unknown, context: string): never => {
    console.error(`Error ${context}:`, error);
    if (error instanceof Error) {
        const errorMessage = error.message.toLowerCase();
        if (errorMessage.includes('api key') || errorMessage.includes('403')) {
            throw new Error("Authentication Error: Your API Key is missing or invalid.\n\nTo fix this:\n1. Ensure you have an API key from Google AI Studio.\n2. Set the 'API_KEY' environment variable (e.g., in a .env file).\n3. Restart your development server to apply changes.");
        }
        if (errorMessage.includes('quota') || errorMessage.includes('429')) {
            throw new Error("You have exceeded your API quota. Please check your Google AI Studio project limits and billing status.");
        }
    }
    throw new Error(`Failed to ${context}. The AI model may be busy or unavailable. Please try again later.`);
};

/**
 * Parses the JSON response from the model.
 * Handles potential markdown code block wrapping.
 */
const parseExamQuestions = (text: string): ExamQuestion[] => {
  try {
    // Attempt to parse JSON directly
    let cleanText = text.trim();
    
    // Check if the model wrapped the JSON in markdown code blocks
    const jsonMatch = cleanText.match(/```json\n([\s\S]*?)\n```/) || cleanText.match(/```([\s\S]*?)```/);
    if (jsonMatch && jsonMatch[1]) {
        cleanText = jsonMatch[1].trim();
    }

    const parsed = JSON.parse(cleanText);
    
    if (Array.isArray(parsed)) {
        return parsed as ExamQuestion[];
    } else if (parsed && typeof parsed === 'object' && Array.isArray(parsed.questions)) {
        // Handle case where model returns { questions: [...] }
        return parsed.questions as ExamQuestion[];
    }
    
    throw new Error("Response structure was not an array of questions.");
  } catch (e) {
    console.error("Failed to parse JSON:", e);
    console.debug("Raw text received:", text);
    throw new Error("Could not parse exam questions. The model response was not valid JSON.");
  }
};

export const generateExam = async (subject: string, topic: string): Promise<ExamQuestion[]> => {
  const prompt = `Generate a 3-question multiple-choice quiz on the topic of '${topic}' for a high school ${subject} class. For each question, provide a brief explanation for why the correct answer is correct, and if relevant, include a URL to a helpful YouTube video in the explanation.`;
  
  try {
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              question: { type: Type.STRING },
              options: {
                type: Type.ARRAY,
                items: { type: Type.STRING }
              },
              answer: { type: Type.STRING, description: "The correct option text, not the letter." },
              explanation: { type: Type.STRING, description: "A brief explanation for the correct answer. May include a YouTube URL on its own line." }
            },
            required: ["question", "options", "answer", "explanation"]
          }
        }
      }
    });
    
    const textResponse = response.text;
    if (!textResponse) {
        throw new Error("The AI model returned an empty response.");
    }
    return parseExamQuestions(textResponse);
  } catch (error) {
    handleGeminiError(error, "generating exam");
  }
};

export const generateMultipleQuestions = async (subject: string, topic: string, existingQuestions: ExamQuestion[], count: number): Promise<ExamQuestion[]> => {
    // To save tokens and avoid context limit, we only send the question text of existing questions
    const existingQuestionText = existingQuestions.map((q, i) => `${i + 1}. ${q.question}`).join('\n');
    
    const prompt = `You are a quiz generation assistant.
    Subject: ${subject}
    Topic: ${topic}
    
    Existing Questions (DO NOT REPEAT THESE):
    ${existingQuestionText}

    Task: Generate ${count} new, unique, multiple-choice questions about '${topic}'.
    - Target Audience: High School.
    - Format: JSON.
    - Include explanation and YouTube link if relevant.`;

    try {
        const response: GenerateContentResponse = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.ARRAY,
                    items: {
                        type: Type.OBJECT,
                        properties: {
                            question: { type: Type.STRING },
                            options: {
                                type: Type.ARRAY,
                                items: { type: Type.STRING }
                            },
                            answer: { type: Type.STRING, description: "The correct option text, not the letter." },
                            explanation: { type: Type.STRING, description: "A brief explanation for the correct answer. May include a YouTube URL on its own line." }
                        },
                        required: ["question", "options", "answer", "explanation"]
                    }
                }
            }
        });
        
        const textResponse = response.text;
        if (!textResponse) {
             throw new Error("The AI model returned an empty response.");
        }
        return parseExamQuestions(textResponse);
    } catch (error) {
        handleGeminiError(error, `generating ${count} new questions`);
    }
}

export const generateNotes = async (subject: string, topic: string): Promise<string> => {
  const prompt = `Generate concise and easy-to-understand study notes on the topic of '${topic}' for a high school ${subject} class. 
  
  Formatting Requirements:
  - Use markdown.
  - Use headings (## Sub-topic).
  - Use bullet points (* point).
  - Use bold text for key terms (**key term**).
  - Embed Media: Include at least one helpful YouTube video URL and one relevant image URL (from a reliable source like Wikimedia or similar public domain if possible). Place URLs on their own lines.`;
  
  try {
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    
    const textResponse = response.text;
    if (!textResponse) {
        throw new Error("The AI model returned an empty response.");
    }
    return textResponse;
  } catch (error) {
    handleGeminiError(error, "generating notes");
  }
};
