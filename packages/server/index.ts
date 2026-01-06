import express from 'express';
import dotenv from 'dotenv';
import router from './routes';


dotenv.config();

const app = express();
app.use(express.json());
app.use(router);
const port = process.env.PORT || 3000;

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});



import { GoogleGenAI } from "@google/genai";

const client = new GoogleGenAI({
  apiKey:process.env.GEMINIAI_API_KEY
});

async function name() {
  const response = await client.models.generateContent({
    model:"gemini-2.5-flash",
    contents:"Find the race condition in this multi-threaded C++ snippet: [code here]",
  });
  console.log(response.text);
}
name();