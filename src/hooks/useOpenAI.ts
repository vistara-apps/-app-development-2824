import { useState } from 'react';
import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: import.meta.env.VITE_OPENAI_API_KEY || '',
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
});

export function useOpenAI() {
  const [isGenerating, setIsGenerating] = useState(false);

  const generateImage = async (prompt: string): Promise<string> => {
    setIsGenerating(true);
    try {
      const response = await openai.images.generate({
        model: "google/gemini-2.0-flash-001",
        prompt: `Create a meme-style image: ${prompt}. Make it humorous and internet meme appropriate.`,
        n: 1,
        size: "512x512",
      });

      return response.data[0].url || '';
    } catch (error) {
      console.error('Image generation failed:', error);
      throw new Error('Failed to generate image');
    } finally {
      setIsGenerating(false);
    }
  };

  return {
    generateImage,
    isGenerating,
  };
}