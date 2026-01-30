
import { GoogleGenAI, Type, GenerateContentResponse } from "@google/genai";
import { Message, AgentProfile } from "../types";

export class GeminiAgentService {
  private getAI() {
    // 每次調用時獲取最新的 API KEY，確保環境變數注入正確
    const apiKey = process.env.API_KEY || '';
    return new GoogleGenAI({ apiKey });
  }

  async generateAgenticResponse(
    agent: AgentProfile,
    history: Message[],
    userInput: string,
    onChunk?: (text: string) => void
  ) {
    const ai = this.getAI();
    const contents: any[] = history.map(h => ({
      role: h.role === 'user' ? 'user' : 'model',
      parts: [{ text: h.content }]
    }));
    
    contents.push({ role: 'user', parts: [{ text: userInput }] });

    const tools: any[] = [];
    if (agent.id === 'res-1') {
      tools.push({ googleSearch: {} });
    }

    const config: any = {
      systemInstruction: agent.systemInstruction,
      tools: tools.length > 0 ? tools : undefined,
    };

    if (agent.model.includes('pro')) {
      config.thinkingConfig = { thinkingBudget: 16000 };
    }

    try {
      const response = await ai.models.generateContent({
        model: agent.model,
        contents,
        config
      });

      const text = response.text || '';
      const groundingLinks = response.candidates?.[0]?.groundingMetadata?.groundingChunks
        ?.filter((c: any) => c.web)
        ?.map((c: any) => ({
          title: c.web.title || 'Source',
          uri: c.web.uri
        })) || [];

      const toolCalls = response.functionCalls?.map(fc => ({
        name: fc.name,
        args: fc.args
      })) || [];

      return {
        text,
        groundingLinks,
        toolCalls
      };
    } catch (error) {
      console.error("Gemini API Error:", error);
      throw error;
    }
  }
}

export const geminiService = new GeminiAgentService();
