import { Ollama } from 'ollama';
import { GoogleGenAI } from '@google/genai';
import { InferenceClient } from '@huggingface/inference';
import summarizePrompt from '../llm/prompts/summarize-reviews.txt';
const openAIClient = new GoogleGenAI({
   apiKey: process.env.GEMINIAI_API_KEY!,
});

const inferenceClient = new InferenceClient(process.env.HF_TOKEN);

const ollamaClient = new Ollama();

type GenerateTextOptions = {
   model?: string;
   prompt: string;
   instructions?: string;
   previousResponseId?: string;
};

type GenerateTextResult = {
   id: string;
   text: string;
};

export const llmClient = {
   async generateText({
      model = 'gemini-3-flash-preview',
      prompt,
      instructions,
      previousResponseId,
   }: GenerateTextOptions): Promise<GenerateTextResult> {
      const contents = [
         ...(instructions
            ? [
                 {
                    role: 'system',
                    parts: [{ text: instructions }],
                 },
              ]
            : []),
         {
            role: 'user',
            parts: [{ text: prompt }],
         },
      ];

      const response = await openAIClient.models.generateContent({
         model,
         contents,
         ...(previousResponseId ? { previousResponseId } : {}),
      });

      return {
         id: response.responseId ?? '',
         text: response.candidates?.[0]?.content?.parts?.[0]?.text ?? '',
      };
   },

   async summarizeReviews(reviews: string) {
      const response = await ollamaClient.chat({
         model: 'tinyllama',
         messages: [
          {
            role:'system',
            content: summarizePrompt
          },
            {
               role: 'user',
               content: reviews,
            },
         ],
      });

      return response.message.content;
   },
};
