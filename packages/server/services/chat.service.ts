import fs from 'fs';
import path from 'path';
import { conversationRepository } from "../respositories/conversation.respository";
import template from '../llm/prompts/chatbot.txt';
import { llmClient } from '../llm/client';


const parkInfo = fs.readFileSync(path.join(__dirname, '..', 'llm', 'prompts', 'WonderWorld.md'),'utf-8');
const instructions = template.replace('{{parkInfo}}',parkInfo );

type ChatResponse = {
  id: string;
  message: string;
};

export const chatService = {
  async sendMessage(
    prompt: string,
    conversationId: string
  ): Promise<ChatResponse> {

    // Get the last response ID for conversation
    const previousResponseId =
      conversationRepository.getLastResponseId(conversationId);

    // Send request to Gemini
    const response = await llmClient.generateText({
      model: "gemini-3-flash-preview",
      prompt,
      instructions,
      ...(previousResponseId
    ? { previousResponseId: previousResponseId }
    : {}),
    });

    // Validate response
    if (!response.id || !response.text) {
      throw new Error("Invalid response from Gemini API");
    }

    // Save the response ID for future conversation
    conversationRepository.setLastResponseId(
      conversationId,
      response.id
    );

    // Return safe ChatResponse
    return {
      id: response.id,
      message: response.text,
    };
  },
};




