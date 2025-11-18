import Hero from '../components/Hero';
import ParticleField from '../components/ParticleField';
import ProjectsList from '../components/ProjectsList';

export default function Home() {
  return (
    <main className="relative overflow-hidden min-h-screen">
      <ParticleField />
      <div className="relative z-10 container mx-auto px-6 py-20">
        <Hero />
        <section className="mt-16">
          <h2 className="text-2xl font-semibold mb-6">Projects</h2>
          <ProjectsList />
        </section>
      </div>
    </main>
  );
}
