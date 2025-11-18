'use client';
import useSWR from 'swr';
import axios from 'axios';
const fetcher = (url:string)=>axios.get(url).then(r=>r.data);
export default function ProjectsList(){
  const { data } = useSWR('/api/projects', fetcher);
  const projects = data?.projects ?? [];
  return (
    <div className="grid md:grid-cols-2 gap-6">
      {projects.map((p:any)=>(
        <div key={p.id} className="bg-[#04121a] border border-slate-800 p-4 rounded">
          <h3 className="font-semibold text-neonBlue">{p.title}</h3>
          <p className="text-sm text-slate-300">{p.shortDesc}</p>
          <div className="mt-2 flex gap-2">{p.tech?.map((t:string)=><span key={t} className="text-xs px-2 py-1 rounded bg-black/30">{t}</span>)}</div>
        </div>
      ))}
    </div>
  );
}
