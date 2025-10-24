import { GoogleGenAI, Modality, GenerateContentResponse, Chat, Content } from "@google/genai";
import { ChatMessage, GroundingSource } from "../types";

const API_KEY = process.env.API_KEY;
if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}
const ai = new GoogleGenAI({ apiKey: API_KEY });

// --- Utility Functions ---

function fileToGenerativePart(base64Data: string, mimeType: string) {
  return {
    inlineData: {
      data: base64Data,
      mimeType,
    },
  };
}

const getMimeType = (file: File) => {
    if (file.type) {
        return file.type;
    }
    const extension = file.name.split('.').pop()?.toLowerCase();
    switch (extension) {
        case 'pdf': return 'application/pdf';
        case 'docx': return 'application/vnd.openxmlformats-officedocument.wordprocessingml.document';
        case 'xlsx': return 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';
        case 'csv': return 'text/csv';
        case 'png': return 'image/png';
        case 'jpg':
        case 'jpeg': return 'image/jpeg';
        default: return 'application/octet-stream';
    }
};

const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      const result = reader.result as string;
      // remove 'data:*/*;base64,' prefix
      resolve(result.split(',')[1]);
    };
    reader.onerror = (error) => reject(error);
  });
};


// --- Main API Services ---

let chatInstance: Chat | null = null;

const mapMessagesToGeminiHistory = (messages: ChatMessage[]): Content[] => {
    // NOTE: This mapping is simplified and only includes text from previous messages.
    // A more robust implementation would need to handle storing and retrieving
    // base64 data for files/images from the message history.
    return messages.map(message => ({
        role: message.role,
        parts: [{ text: message.text }]
    })).filter(c => c.parts[0].text); // Filter out messages with no text content
};


export const startChat = (history: ChatMessage[] = []) => {
    const geminiHistory = mapMessagesToGeminiHistory(history);
    chatInstance = ai.chats.create({
        model: 'gemini-2.5-flash',
        history: geminiHistory,
    });
};

export async function* sendMessageStream(
  history: ChatMessage[],
  newMessage: string,
  file?: File
): AsyncGenerator<string | { sources: GroundingSource[] }> {
    if (!chatInstance) {
        startChat(history);
    }
    
    const parts: any[] = [{ text: newMessage }];

    if (file) {
        const base64Data = await fileToBase64(file);
        const mimeType = getMimeType(file);
        parts.unshift(fileToGenerativePart(base64Data, mimeType));
    }
    
    if(!chatInstance) throw new Error("Chat not initialized");

    const result = await chatInstance.sendMessageStream({ message: parts });

    let text = "";
    for await (const chunk of result) {
        const chunkText = chunk.text;
        text += chunkText;
        yield chunkText;

        if (chunk.candidates?.[0]?.groundingMetadata?.groundingChunks) {
            const sources: GroundingSource[] = chunk.candidates[0].groundingMetadata.groundingChunks
                .map((c: any) => ({
                    uri: c.web?.uri || '',
                    title: c.web?.title || '',
                }))
                .filter((s: GroundingSource) => s.uri);
            if(sources.length > 0) {
                 yield { sources };
            }
        }
    }
}


export const generateTitle = async (prompt: string): Promise<string> => {
    const result = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: `Generate a short, concise title (3-5 words) for the following user prompt: "${prompt}"`,
    });
    return result.text.replace(/"/g, '').trim();
};

export const runDeepResearch = async (topic: string): Promise<string> => {
    const result = await ai.models.generateContent({
        model: 'gemini-2.5-pro',
        contents: `Perform a deep and comprehensive research on the following topic: "${topic}". Provide a detailed summary, key findings, and different perspectives. Structure the output in clear, readable markdown.`,
        config: {
            temperature: 0.2,
        }
    });
    return result.text;
};

export const generateImage = async (prompt: string): Promise<string> => {
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: [{ parts: [{ text: prompt }] }],
        config: {
            responseModalities: [Modality.IMAGE],
        },
    });
    
    for (const part of response.candidates?.[0]?.content?.parts || []) {
        if (part.inlineData) {
            const base64ImageBytes: string = part.inlineData.data;
            return `data:image/png;base64,${base64ImageBytes}`;
        }
    }
    throw new Error("No image generated");
};

export async function* runWebSearch(query: string): AsyncGenerator<string | { sources: GroundingSource[] }> {
    const response = await ai.models.generateContentStream({
        model: "gemini-2.5-flash",
        contents: query,
        config: {
            tools: [{googleSearch: {}}],
        },
    });

    for await (const chunk of response) {
        yield chunk.text;
        if (chunk.candidates?.[0]?.groundingMetadata?.groundingChunks) {
            const sources: GroundingSource[] = chunk.candidates[0].groundingMetadata.groundingChunks
                .map((c: any) => ({
                    uri: c.web?.uri || '',
                    title: c.web?.title || '',
                }))
                .filter((s: GroundingSource) => s.uri);
            if(sources.length > 0) {
                yield { sources };
            }
        }
    }
}