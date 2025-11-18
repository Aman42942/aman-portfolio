import type { NextApiRequest, NextApiResponse } from 'next';
import prisma from '../../../src/lib/prisma';

export default async function handler(req: NextApiRequest, res: NextApiResponse){
  if(req.method === 'GET'){
    const projects = await prisma.project.findMany({ orderBy:{ createdAt: 'desc' }});
    return res.status(200).json({ projects });
  }
  if(req.method === 'POST'){
    const body = req.body;
    const created = await prisma.project.create({ data: {
      title: body.title,
      slug: body.slug,
      shortDesc: body.shortDesc,
      longDesc: body.longDesc || '',
      tech: body.tech || [],
      imageUrl: body.imageUrl || ''
    }});
    return res.status(201).json({ project: created });
  }
  res.status(405).end();
}
