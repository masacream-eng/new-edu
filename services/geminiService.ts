import { GoogleGenAI, Type } from "@google/genai";
import { SearchParams, UniversitySearchResult, StudentProfile, RecommendationResponse } from "../types";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

/**
 * Searches for specific university details using Google Search Grounding.
 * Returns detailed info including QS rankings, deadlines, and requirements.
 */
export const searchUniversityInfo = async (params: SearchParams): Promise<UniversitySearchResult> => {
  const { country, university, major } = params;
  
  const searchContext = `
    University: ${university || "Top University"} 
    Region: ${country || "Global"}
    Program/Major: ${major || "General"}
  `;

  const prompt = `
    I am a data analyst for "Juanwang Education". Perform a structured data retrieval for:
    ${searchContext}

    I need a VALID JSON object.
    If the user did not specify a university, find a top-tier university that best matches the Region and Major.
    
    Required Fields in JSON:
    {
      "universityName": "Official Name (Bilingual if possible)",
      "qsRanking": "Latest QS World University Ranking (e.g., #5)",
      "location": "City, Country",
      "description": "A sophisticated, professional description focusing on academic excellence and campus environment.",
      "officialWebsite": "Main homepage URL",
      "backgroundImageUrl": "A direct URL to a high-resolution, scenic landscape photo of the university campus or iconic building. Must be a valid image URL.",
      "collegeName": "Name of the specific Faculty/School",
      "collegeUrl": "URL for the Faculty/School",
      "professors": [
        { 
          "name": "Professor Name", 
          "specialty": "Research Area", 
          "bio": "Professional short bio", 
          "profileUrl": "Link to profile",
          "imageUrl": "Link to professor photo (optional)"
        }
      ],
      "programName": "Specific Program Name",
      "programUrl": "Direct URL to the program page",
      "curriculumHighlights": ["Course 1", "Unique Feature 2", "Lab 3"],
      "admissionRequirements": "Summary of GPA, Language scores, Standardized tests.",
      "applicationDeadline": "Next upcoming deadline."
    }

    Use Google Search to find accurate data.
    Language: Traditional Chinese (繁體中文).
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash', 
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
        temperature: 0.3, 
      },
    });

    const text = response.text || '';
    const jsonString = text.replace(/```json/g, '').replace(/```/g, '').trim();
    
    try {
      return JSON.parse(jsonString) as UniversitySearchResult;
    } catch (e) {
      console.warn("JSON Parse failed", e);
      throw new Error("數據解析錯誤");
    }
  } catch (error) {
    console.error("Error searching university:", error);
    throw new Error("未能檢索到相關資訊，請檢查您的輸入。");
  }
};

/**
 * Generates global study recommendations.
 */
export const getRecommendations = async (profile: StudentProfile): Promise<RecommendationResponse> => {
  
  const prompt = `
    Act as a senior education consultant at "Juanwang".
    Analyze the student profile and provide a strategic recommendation report.
    
    Profile:
    - Target: ${profile.intendedRegion || "Global"}
    - Background: ${profile.highestDegree} (${profile.currentSchool})
    - Stats: GPA ${profile.gpa}, Age: ${profile.age}
    - Nationality: ${profile.nationality}
    - Work: ${profile.workExperience}
    - Interest: ${profile.interests}

    Task:
    1. Recommend 3 global university programs.
    2. Provide professional reasoning.
    3. Return strictly VALID JSON.

    Response Language: Traditional Chinese (繁體中文).
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            recommendations: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  universityName: { type: Type.STRING },
                  qsRanking: { type: Type.STRING },
                  location: { type: Type.STRING },
                  recommendedMajor: { type: Type.STRING },
                  matchReasoning: { type: Type.STRING },
                  admissionProbability: { type: Type.STRING, enum: ["High", "Medium", "Low"] },
                  websiteUrl: { type: Type.STRING }
                },
                required: ["universityName", "location", "matchReasoning", "admissionProbability", "qsRanking", "websiteUrl"]
              }
            },
            advice: {
              type: Type.STRING,
              description: "Professional advice."
            }
          },
          required: ["recommendations", "advice"]
        }
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response");

    return JSON.parse(text) as RecommendationResponse;

  } catch (error) {
    console.error("Error getting recommendations:", error);
    throw new Error("無法生成報告，請稍後再試。");
  }
};