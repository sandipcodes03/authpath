
import OpenAI from "openai";

export function getOpenAIClient() {
  const apiKey = process.env.OPENAI_API_KEY;

  if (!apiKey) {
    throw new Error(
      "OPENAI_API_KEY is missing. Check your .env.local file."
    );
  }

  return new OpenAI({
    apiKey,
  });
}
