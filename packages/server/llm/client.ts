// import { GoogleGenAI } from "@google/genai";

// const client = new GoogleGenAI({
//   apiKey: process.env.GEMINIAI_API_KEY!,
// });

// type GenerateTextOptions = {
//     model?: string;
//     prompt:string;
//     instructions?:string;
//     previousResponseId?:string;
// }

// type GenerateTextResult = {
//     id:string;
//     text:string
// }

// export const llmClient = {
//     async generateText({
//         model = 'gemini-3-flash-preview',
//         prompt,
//         instructions,
//         previousResponseId
//     }: GenerateTextOptions):Promise<GenerateTextResult> {
//         const response = await client.models.generateContent({
//             model,
//             contents: [
//                 {
//       role: "system",
//       parts: [{ text: instructions }], 
//     },
//       {
//         role: "user",
//         parts: [{ text: prompt }],
//       },
//     ],...(previousResponseId
//         ? { previous_response_id: previousResponseId }
//         : {})

//     });
//    return {
//   id: response.responseId ?? "",
//   text: response.candidates?.[0]?.content?.parts?.[0]?.text ?? "",
// };
//     }
// }

import { GoogleGenAI } from "@google/genai";

const client = new GoogleGenAI({
  apiKey: process.env.GEMINIAI_API_KEY!,
});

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
    model = "gemini-3-flash-preview",
    prompt,
    instructions,
    previousResponseId,
  }: GenerateTextOptions): Promise<GenerateTextResult> {

    const contents = [
      ...(instructions
        ? [
            {
              role: "system",
              parts: [{ text: instructions }],
            },
          ]
        : []),
      {
        role: "user",
        parts: [{ text: prompt }],
      },
    ];

    const response = await client.models.generateContent({
      model,
      contents,
      ...(previousResponseId
        ? { previousResponseId }
        : {}),
    });

    return {
      id: response.responseId ?? "",
      text:
        response.candidates?.[0]?.content?.parts?.[0]?.text ?? "",
    };
  },
};
