import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();
async function main() {
  await prisma.project.createMany({
    data: [
      {
        title: 'Neon Dashboard',
        slug: 'neon-dashboard',
        shortDesc: 'Hacky-styled dashboard UI',
        longDesc: 'Built with Next.js and Tailwind.',
        tech: ['Next.js','TypeScript','Tailwind'],
        imageUrl: '/images/project1.jpg'
      },
      {
        title: 'Data Visualizer',
        slug: 'data-visualizer',
        shortDesc: 'Visualizes logs and metrics.',
        longDesc: 'Interactive charts and animations.',
        tech: ['React','D3'],
        imageUrl: '/images/project2.jpg'
      }
    ]
  });
  console.log('Seed completed');
}
main()
  .catch(e=>{ console.error(e); process.exit(1); })
  .finally(async()=> await prisma.$disconnect());
