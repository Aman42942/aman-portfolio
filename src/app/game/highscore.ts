import type { NextApiRequest, NextApiResponse } from 'next';
import prisma from '../../../src/lib/prisma';

export default async function handler(req: NextApiRequest, res: NextApiResponse){
  if(req.method === 'POST'){
    const { player, score } = req.body;
    const rec = await prisma.gameScore.create({ data: { player: player || 'Guest', score: Number(score) }});
    return res.status(201).json({ saved: true, rec });
  }
  if(req.method === 'GET'){
    const top = await prisma.gameScore.findMany({ orderBy:{ score: 'desc' }, take: 10 });
    return res.status(200).json({ top });
  }
  res.status(405).end();
}
