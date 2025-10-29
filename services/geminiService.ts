
import { GoogleGenAI, Type } from "@google/genai";
import { FormData, PredictionResult } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const responseSchema = {
    type: Type.OBJECT,
    properties: {
        riskLevel: {
            type: Type.STRING,
            description: "The calculated risk level. Can be 'Low', 'Medium', 'High', or 'Very High'.",
        },
        riskScore: {
            type: Type.NUMBER,
            description: "A numerical risk score from 0 to 100.",
        },
        summary: {
            type: Type.STRING,
            description: "A concise, 2-3 sentence summary explaining the risk assessment based on the provided data."
        },
        recommendations: {
            type: Type.ARRAY,
            items: {
                type: Type.STRING,
            },
            description: "A list of 3-5 actionable recommendations to improve or maintain cardiovascular health."
        },
    },
    required: ["riskLevel", "riskScore", "summary", "recommendations"],
};

function calculateBMI(weight: number, height: number): number {
    if (height <= 0) return 0;
    const heightInMeters = height / 100;
    return parseFloat((weight / (heightInMeters * heightInMeters)).toFixed(1));
}

function createPrompt(data: FormData): string {
    const bmi = calculateBMI(data.weight, data.height);
    return `
    Analyze the following health data to assess the risk of cardiovascular disease.
    Provide a risk assessment in JSON format according to the provided schema.

    The analysis should be based on established cardiovascular risk factors. Be professional, reassuring, and avoid definitive medical diagnoses. The output is for informational purposes only.

    Health Data:
    - Age: ${data.age} years
    - Gender: ${data.gender}
    - Height: ${data.height} cm
    - Weight: ${data.weight} kg
    - Calculated BMI: ${bmi}
    - Blood Pressure (Systolic/Diastolic): ${data.systolic_bp} / ${data.diastolic_bp} mmHg
    - Cholesterol Level: ${data.cholesterol.replace('_', ' ')}
    - Glucose Level: ${data.glucose.replace('_', ' ')}
    - Smoker: ${data.smoker ? 'Yes' : 'No'}
    - Regular Alcohol Consumer: ${data.alcoholic ? 'Yes' : 'No'}
    - Physically Active: ${data.active ? 'Yes' : 'No'}

    Based on this data, provide a JSON object with the risk level, a risk score (0-100), a brief summary, and a list of actionable recommendations.
    `;
}


export const getPrediction = async (formData: FormData): Promise<PredictionResult> => {
    try {
        const prompt = createPrompt(formData);

        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: responseSchema,
                temperature: 0.5,
            },
        });

        const jsonText = response.text.trim();
        const result = JSON.parse(jsonText) as PredictionResult;

        return result;

    } catch (error) {
        console.error("Error calling Gemini API:", error);
        throw new Error("Failed to get prediction from AI. Please check the input data and try again.");
    }
};
