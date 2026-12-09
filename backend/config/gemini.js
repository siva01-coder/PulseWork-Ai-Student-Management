import "dotenv/config";
import { GoogleGenAI } from "@google/genai";

let ai;

const getGeminiAI = () => {
    if (!process.env.GEMINI_API_KEY) {
        throw new Error("GEMINI_API_KEY is missing in .env");
    }

    if (!ai) {
        ai = new GoogleGenAI({
            apiKey: process.env.GEMINI_API_KEY
        });
    }

    return ai;
};

export default getGeminiAI;