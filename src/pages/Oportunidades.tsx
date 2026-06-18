import React from 'react';
import { Briefcase, Search } from 'lucide-react';

const mockJobs = [
  { id: 1, title: 'Desenvolvedor Frontend React', company: 'TechWave', type: 'Remoto', location: 'Portugal', tags: ['React', 'TypeScript', 'Tailwind'] },
  { id: 2, title: 'Desenvolvedor Fullstack', company: 'NovaCode', type: 'Híbrido', location: 'Lisboa', tags: ['Node.js', 'React', 'SQL'] },
  { id: 3, title: 'Engenheiro de Software Jr.', company: 'StartX', type: 'Presencial', location: 'Porto', tags: ['JavaScript', 'Git', 'APIs'] },
];

const Oportunidades: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      <div className="max-w-7xl mx-auto px-6 py-8">
        <header className="mb-6 flex items-center gap-3">
          <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-emerald-500 to-cyan-500 grid place-items-center text-white">
            <Briefcase className="h-5 w-5" />
          </div>
          <h1 className="text-2xl font-bold text-slate-800">Oportunidades</h1>
        </header>

        <div className="mb-6 flex gap-3 items-center">
          <div className="relative w-full max-w-xl">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              className="w-full h-10 rounded-full border border-slate-200 bg-white pl-10 pr-4 outline-none focus:ring-2 focus:ring-emerald-400"
              placeholder="Pesquisar vagas, tecnologias, empresas..."
            />
          </div>
          <button className="px-4 h-10 rounded-full bg-emerald-600 text-white hover:bg-emerald-700">Pesquisar</button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {mockJobs.map((job) => (
            <article key={job.id} className="rounded-xl border border-white/20 bg-white/80 backdrop-blur shadow-sm p-4">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-slate-800">{job.title}</h3>
                  <p className="text-sm text-slate-600">{job.company} • {job.type} • {job.location}</p>
                </div>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {job.tags.map((t) => (
                  <span key={t} className="px-2 py-1 rounded-full border border-slate-200 text-xs text-slate-700">{t}</span>
                ))}
              </div>
              <div className="mt-4 flex gap-2">
                <button className="px-3 py-1.5 rounded-md bg-emerald-600 text-white hover:bg-emerald-700">Candidatar</button>
                <button className="px-3 py-1.5 rounded-md border border-slate-200 hover:bg-slate-50">Salvar</button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Oportunidades;
