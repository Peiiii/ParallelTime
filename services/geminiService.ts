
import { GoogleGenAI, Type, Schema } from "@google/genai";
import { ParallelMoment } from "../types";

const SYSTEM_INSTRUCTION = `
你是一位风趣幽默、擅长讲故事的历史向导。
你的任务是展示指定年份在“全球范围”内发生的平行历史。

核心要求：
1. **趣味性**：使用生动、通俗的语言，拒绝枯燥的学术腔。
2. **画面感**：描述要能让人脑海中浮现画面。
3. **全球视野**：找出该年份 2 到 4 个最具对比性的区域（如：东亚 vs 西欧 vs 美洲）。
4. **视觉锚点**：为每个事件选择一个最贴切的 Emoji。

请用中文（简体）回答。
`;

const RESPONSE_SCHEMA: Schema = {
  type: Type.OBJECT,
  properties: {
    year: { type: Type.INTEGER },
    summary: { type: Type.STRING, description: "一句富有哲理且引人入胜的开场白，连接全球各地的局势。" },
    events: {
      type: Type.ARRAY,
      description: "2 to 4 distinctive historical events from different regions.",
      items: {
        type: Type.OBJECT,
        properties: {
          region: { type: Type.STRING, description: "具体的政权或地点，如'唐帝国'、'玛雅城邦'。" },
          tag: { type: Type.STRING, description: "大区域标签，如'东亚'、'美洲'。" },
          headline: { type: Type.STRING, description: "吸引眼球的事件标题。" },
          description: { type: Type.STRING, description: "2-3句生动的叙事性描述，讲清楚发生了什么以及它的有趣之处或影响。" },
          culturalNote: { type: Type.STRING, description: "一个有趣的历史冷知识、文化现象或社会氛围。" },
          emoji: { type: Type.STRING, description: "A single representative emoji for this event, e.g., ⚔️, 📜, 👑, 🌊." },
          keywords: { 
            type: Type.ARRAY, 
            items: { type: Type.STRING },
            description: "2个简短的关键词，用于快速扫描，如['军事', '发明']。" 
          }
        },
        required: ["region", "tag", "headline", "description", "emoji"]
      }
    }
  },
  required: ["year", "summary", "events"]
};

export const fetchParallelHistory = async (year: number): Promise<ParallelMoment | null> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `公元 ${year} 年，全球各地（如亚洲、欧洲、美洲、非洲等）正在发生什么有趣或关键的事情？请提供全球视角的平行历史对比。`,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        responseMimeType: "application/json",
        responseSchema: RESPONSE_SCHEMA,
        temperature: 0.7, // Slightly higher creativity for fun descriptions
      }
    });

    const text = response.text;
    if (!text) return null;
    
    return JSON.parse(text) as ParallelMoment;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return null;
  }
};
