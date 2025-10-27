import { GoogleGenAI, Type } from "@google/genai";
import type { TechStack } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const responseSchema = {
  type: Type.OBJECT,
  properties: {
    frontend: {
      type: Type.OBJECT,
      properties: {
        name: {
          type: Type.STRING,
          description: "Name of the frontend technology (e.g., React, Vue, Svelte).",
        },
        reason: {
          type: Type.STRING,
          description: "A concise reason for suggesting this frontend technology.",
        },
      },
      required: ["name", "reason"],
    },
    backend: {
      type: Type.OBJECT,
      properties: {
        name: {
          type: Type.STRING,
          description: "Name of the backend technology (e.g., Node.js, Python/Django, Go).",
        },
        reason: {
          type: Type.STRING,
          description: "A concise reason for suggesting this backend technology.",
        },
      },
      required: ["name", "reason"],
    },
    database: {
      type: Type.OBJECT,
      properties: {
        name: {
          type: Type.STRING,
          description: "Name of the database technology (e.g., PostgreSQL, MongoDB, Firebase).",
        },
        reason: {
          type: Type.STRING,
          description: "A concise reason for suggesting this database technology.",
        },
      },
      required: ["name", "reason"],
    },
  },
  required: ["frontend", "backend", "database"],
};


export const getTechStackSuggestion = async (projectDescription: string): Promise<TechStack> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-pro",
      contents: `Analyze the following project description and suggest an appropriate technology stack.
      
      Project Description: "${projectDescription}"`,
      config: {
        systemInstruction: `You are an expert software architect. Your task is to generate a technology blueprint by suggesting a technology stack (frontend, backend, and database) based on a user's project description. Provide only one technology for each category and a concise, compelling reason for your choice. Respond only in the specified JSON format.`,
        responseMimeType: "application/json",
        responseSchema: responseSchema,
      },
    });

    const jsonText = response.text.trim();
    const parsedData = JSON.parse(jsonText);
    return parsedData as TechStack;

  } catch (error) {
    console.error("Error fetching tech stack suggestion:", error);
    if (error instanceof Error) {
        throw new Error(`Failed to get suggestion from Gemini API: ${error.message}`);
    }
    throw new Error("An unknown error occurred while fetching suggestions.");
  }
};