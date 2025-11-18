import { HfInference } from "@huggingface/inference";
const hf = new HfInference(process.env.HUGGINGFACE_API_KEY || '');
export async function generateFromPrompt(prompt: string, model = "gpt2") {
  // use a small text-generation model; change to any hosted model
  const res = await hf.textGeneration({
    model,
    inputs: prompt,
    parameters: { max_new_tokens: 256 }
  });
  return Array.isArray(res) ? res[0].generated_text : (res as any).generated_text;
}
