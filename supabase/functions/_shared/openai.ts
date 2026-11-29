import OpenAI from "jsr:@openai/openai";

const apiKey = Deno.env.get("OPENAI_API_KEY");

if (!apiKey) {
  throw new Error("OPENAI_API_KEY is not set.");
}

const openai = new OpenAI({
  apiKey,
});

export default openai;