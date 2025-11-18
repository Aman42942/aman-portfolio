'use client';
import GameCanvas from './GameCanvas';
import { Dispatch, SetStateAction } from 'react';

export default function GameModal({ open, setOpen }: { open: boolean, setOpen: Dispatch<SetStateAction<boolean>> }) {
  if(!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70">
      <div className="w-[92%] max-w-3xl bg-[#02121a] rounded p-4 border border-slate-800">
        <div className="flex justify-between items-center mb-2">
          <h3 className="text-lg">Neon Space Shooter</h3>
          <button onClick={()=>setOpen(false)} className="text-slate-400">Close</button>
        </div>
        <div className="h-[520px]">
          <GameCanvas />
        </div>
      </div>
    </div>
  );
}
