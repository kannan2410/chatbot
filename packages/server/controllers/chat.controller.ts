import type { Request, Response } from 'express';
import { z } from 'zod';
import { chatService } from '../services/chat.service';

const chatSchema = z.object({
  prompt: z
    .string()
    .trim()
    .min(1, 'Prompt is required')
    .max(1000, 'Prompt is too long (max 1000 characters)'),
  conversationId: z.string().uuid().optional()
});


export const chatController = {
    async sendMessage(req:Request, res:Response){
    const parsed = chatSchema.safeParse(req.body);

  if (!parsed.success) {
    return res.status(400).json(parsed.error.format());
  }

  try {
    const {prompt, conversationId} = req.body;
    const response = await chatService.sendMessage(prompt,conversationId)

    res.json({message:response.message});
  } catch (error) {
    console.error("Gemini error:", error);
    res.status(500).json({ error: 'Failed to generate a response.' });
  }
    }
}

