'use client';
import { useState } from 'react';
import GameModal from './GameModal';

export default function Hero() {
  const [open, setOpen] = useState(false);
  return (
    <section className="grid md:grid-cols-2 gap-8 items-center">
      <div>
        <h1 className="text-5xl font-extrabold">
          <span className="text-neonGreen">Aman</span> <span className="text-neonBlue">Hooda</span>
        </h1>
        <p className="mt-4 text-slate-300 max-w-xl">
          B.Tech CSE — I build secure, fast systems. Explore my projects, or play the neon mini-game.
        </p>
        <div className="mt-6 flex gap-3">
          <a href="#projects" className="px-5 py-2 rounded bg-gradient-to-r from-neonBlue to-neonGreen text-black font-medium">View Projects</a>
          <button onClick={()=>setOpen(true)} className="px-5 py-2 rounded border border-slate-700">Play Game</button>
        </div>
      </div>
      <div className="flex items-center justify-center">
        <div className="w-full max-w-md bg-[#02121a] p-4 rounded-lg border border-slate-800">
          <p className="text-sm text-slate-400">Live demo of the game (open modal)</p>
          <div className="mt-4 h-44 bg-black rounded" />
        </div>
      </div>
      <GameModal open={open} setOpen={setOpen} />
    </section>
  );
}
