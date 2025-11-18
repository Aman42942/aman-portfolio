'use client';
import React, { useRef, useEffect, useState } from 'react';
import axios from 'axios';

type Enemy = { x:number,y:number,r:number,speed:number,hue:number };
type Bullet = { x:number,y:number,vy:number };

export default function GameCanvas(){
  const canvasRef = useRef<HTMLCanvasElement|null>(null);
  const [score,setScore] = useState(0);
  useEffect(()=>{
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext('2d')!;
    let w = canvas.width = canvas.clientWidth;
    let h = canvas.height = canvas.clientHeight;
    const player = { x: w/2, y: h-40, r: 10 };
    const bullets:Bullet[] = [];
    const enemies:Enemy[] = [];
    let frame=0, raf=0;
    function spawn() { enemies.push({ x: 40 + Math.random()*(w-80), y:-20, r:14, speed:1+Math.random()*1.4, hue: Math.random()*360 }); }
    function draw(){
      // background
      ctx.fillStyle = '#001219';
      ctx.fillRect(0,0,w,h);
      // player
      ctx.save();
      ctx.shadowColor = '#00ffd0';
      ctx.shadowBlur = 18;
      ctx.fillStyle = '#fff';
      ctx.beginPath(); ctx.arc(player.x,player.y,player.r,0,Math.PI*2); ctx.fill();
      ctx.restore();
      // bullets
      for(let i=bullets.length-1;i>=0;i--){
        const b=bullets[i]; b.y += b.vy;
        ctx.beginPath(); ctx.fillStyle = '#00f0ff'; ctx.arc(b.x,b.y,3,0,Math.PI*2); ctx.fill();
        if(b.y < -10) bullets.splice(i,1);
      }
      // enemies
      for(let i=enemies.length-1;i>=0;i--){
        const e=enemies[i]; e.y += e.speed;
        ctx.save();
        ctx.fillStyle = `hsl(${e.hue} 80% 60%)`;
        ctx.shadowColor = `hsl(${e.hue} 80% 60%)`;
        ctx.shadowBlur = 14;
        ctx.beginPath(); ctx.rect(e.x-e.r,e.y-e.r,e.r*2,e.r*2); ctx.fill(); ctx.restore();
        // collisions
        for(let j=bullets.length-1;j>=0;j--){
          const b = bullets[j];
          const dx=b.x-e.x, dy=b.y-e.y;
          if(dx*dx+dy*dy < (e.r+4)*(e.r+4)){ bullets.splice(j,1); enemies.splice(i,1); setScore(s=>s+10); break; }
        }
        if(e.y > h+50) enemies.splice(i,1);
      }
      // HUD
      ctx.fillStyle = '#cfe';
      ctx.font = '16px Inter, sans-serif';
      ctx.fillText(`Score: ${score}`, 12, 22);
    }
    function loop(){
      frame++;
      if(frame % 80 === 0) spawn();
      draw();
      raf = requestAnimationFrame(loop);
    }
    loop();
    function onMove(e:PointerEvent){ const rect = canvas.getBoundingClientRect(); player.x = e.clientX - rect.left; }
    function onDown(){ bullets.push({ x:player.x, y:player.y-14, vy:-6 }); }
    canvas.addEventListener('pointermove', onMove);
    canvas.addEventListener('pointerdown', onDown);
    return ()=>{ cancelAnimationFrame(raf); canvas.removeEventListener('pointermove', onMove); canvas.removeEventListener('pointerdown', onDown); };
  }, [score]);
  async function saveScore(){
    try{ await axios.post('/api/game/highscore',{ player:'Guest', score }); alert('Saved'); } catch(e){ alert('Save failed'); }
  }
  return (
    <div className="w-full h-full flex flex-col">
      <div className="flex-1"><canvas ref={canvasRef} className="w-full h-full block" /></div>
      <div className="p-2 flex items-center justify-between">
        <div>Score: <strong>{score}</strong></div>
        <div className="flex gap-2">
          <button onClick={()=>setScore(0)} className="px-3 py-1 bg-white/5 rounded">Reset</button>
          <button onClick={saveScore} className="px-3 py-1 bg-gradient-to-r from-neonBlue to-neonGreen rounded">Save</button>
        </div>
      </div>
    </div>
  );
}
