import type { NextApiRequest, NextApiResponse } from 'next';
import formidable from 'formidable';
import fs from 'fs';
import pdfParse from 'pdf-parse';
import { generateFromPrompt } from '../../../src/lib/ai/hf';

export const config = { api: { bodyParser: false } };

async function parsePdf(buffer: Buffer){
  const data = await pdfParse(buffer);
  return data.text;
}

export default async function handler(req: NextApiRequest, res: NextApiResponse){
  if(req.method !== 'POST') return res.status(405).end();
  const form = formidable({ multiples: false });
  form.parse(req as any, async (err, fields, files: any) => {
    if(err) return res.status(500).json({ error: 'parse error' });
    try {
      const file = files.file;
      const buffer = fs.readFileSync(file.filepath);
      const text = await parsePdf(buffer);
      const prompt = `You are an expert resume writer. Rewrite this resume text into ATS-optimized bullet points and short summary. Respond in JSON with keys: summary, bullets.\n\nResumeText:\n${text.slice(0,3000)}`;
      const model = 'gpt2'; // change to an available HF model if you have a specific one
      const out = await generateFromPrompt(prompt, model);
      // simple ATS scoring by keyword overlap
      const desiredKeywords = (fields.jobDescription || 'python,java,c++').split(',').map((s:any)=>s.trim());
      const lower = text.toLowerCase();
      let matched = 0;
      for(const k of desiredKeywords) if(lower.includes(k.toLowerCase())) matched++;
      const score = Math.round(40 + 60*(matched / Math.max(1, desiredKeywords.length)));
      return res.status(200).json({ ai: out, atsScore: score });
    } catch(e){
      console.error(e);
      return res.status(500).json({ error: 'internal' });
    }
  });
}
