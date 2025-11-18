'use client';
import { useEffect, useRef } from 'react';

export default function ParticleField() {
  const ref = useRef<HTMLCanvasElement | null>(null);
  useEffect(() => {
    const c = ref.current!;
    const ctx = c.getContext('2d')!;
    let w = c.width = window.innerWidth;
    let h = c.height = window.innerHeight;
    const pts = Array.from({length: 80}).map(()=>({
      x: Math.random()*w, y: Math.random()*h,
      r: Math.random()*1.6+0.4,
      vx: (Math.random()-0.5)*0.3, vy: (Math.random()-0.5)*0.3,
      hue: 180 + Math.random()*140
    }));
    let raf=0;
    function loop(){
      ctx.clearRect(0,0,w,h);
      for(const p of pts){
        p.x+=p.vx; p.y+=p.vy;
        if(p.x<0) p.x=w; if(p.x>w) p.x=0;
        if(p.y<0) p.y=h; if(p.y>h) p.y=0;
        ctx.beginPath();
        ctx.fillStyle = `hsla(${p.hue} 90% 60% / 0.06)`;
        ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
        ctx.fill();
      }
      raf = requestAnimationFrame(loop);
    }
    loop();
    const onResize=()=>{ w=c.width=window.innerWidth; h=c.height=window.innerHeight; };
    window.addEventListener('resize', onResize);
    return ()=>{ cancelAnimationFrame(raf); window.removeEventListener('resize', onResize); };
  }, []);
  return <canvas ref={ref} className="pointer-events-none fixed inset-0 -z-10" />;
}
