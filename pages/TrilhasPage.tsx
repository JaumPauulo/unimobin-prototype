
import React, { useState } from 'react';
import { Trilha, Course, Page } from '../types';

interface TrilhasPageProps {
  onNavigate: (page: Page, params?: any) => void;
  savedIds: string[];
  likedIds: string[];
  onToggleSave: (id: string) => void;
  onToggleLike: (id: string) => void;
}

const TrilhasPage: React.FC<TrilhasPageProps> = ({ onNavigate, savedIds, likedIds, onToggleSave, onToggleLike }) => {
  const [activeTab, setActiveTab] = useState<'trilhas' | 'cursos'>('trilhas');
  const [search, setSearch] = useState('');
  const [activeFilter, setActiveFilter] = useState('Todos');

  const trilhas: Trilha[] = [
    { id: 't1', title: 'Direção Defensiva & Segurança', courseCount: 8, completion: 45, level: 'Iniciante', img: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=800', category: 'Operacional' },
    { id: 't2', title: 'Logística de Pátio Avançada', courseCount: 12, completion: 0, level: 'Intermediário', img: 'https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&q=80&w=800', category: 'Logística' },
    { id: 't3', title: 'Liderança e Gestão de Pessoas', courseCount: 6, completion: 15, level: 'Avançado', img: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=800', category: 'Liderança' },
    { id: 't4', title: 'Manutenção Preventiva de Frota', courseCount: 10, completion: 0, level: 'Intermediário', img: 'https://images.unsplash.com/photo-1486006396193-47103689e604?auto=format&fit=crop&q=80&w=800', category: 'Manutenção' },
    { id: 't5', title: 'Gestão de Resíduos e Sustentabilidade', courseCount: 5, completion: 0, level: 'Iniciante', img: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&q=80&w=800', category: 'Ambiental' },
    { id: 't6', title: 'Tecnologia Aplicada a Terminais', courseCount: 14, completion: 0, level: 'Avançado', img: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800', category: 'Tecnologia' },
  ];

  const cursos: Course[] = [
    { 
      id: 'c1', title: 'Primeiros Socorros no Trânsito', duration: '2h', progress: 80, icon: 'fa-kit-medical', category: 'Segurança', 
      img: 'https://images.unsplash.com/photo-1516550893923-42d28e5677af?auto=format&fit=crop&q=80&w=400', description: 'Procedimentos básicos para situações de emergência.',
      modules: [{ id: 'm1', title: 'Introdução', lessons: [{ id: 'l1', title: 'Primeiros Passos', duration: '10:00', completed: true, type: 'video' }]}]
    },
    { id: 'c2', title: 'Ética e Atendimento ao Cliente', duration: '1h 30min', progress: 30, icon: 'fa-hands-helping', category: 'Relacionamento', img: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&q=80&w=400', description: 'Desenvolvendo empatia e profissionalismo.' },
    { id: 'c3', title: 'Manutenção de Pneus e Suspensão', duration: '3h', progress: 0, icon: 'fa-gears', category: 'Técnico', img: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&q=80&w=400', description: 'Como identificar desgastes e prevenir falhas.' },
    { id: 'c4', title: 'Economia de Combustível', duration: '1h', progress: 0, icon: 'fa-gas-pump', category: 'Operacional', img: 'https://images.unsplash.com/photo-1591768793355-74d7c8696518?auto=format&fit=crop&q=80&w=400', description: 'Técnicas de condução eficiente.' },
  ];

  const categories = ['Todos', 'Operacional', 'Logística', 'Liderança', 'Manutenção', 'Segurança', 'Técnico', 'Ambiental', 'Tecnologia'];

  const filteredTrilhas = trilhas.filter(t => 
    (activeFilter === 'Todos' || t.category === activeFilter) &&
    t.title.toLowerCase().includes(search.toLowerCase())
  );

  const filteredCursos = cursos.filter(c => 
    (activeFilter === 'Todos' || c.category === activeFilter) &&
    c.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20">
      {/* Banner de Trilhas com Imagem de Mobility Moderna */}
      <div className="relative h-[280px] rounded-[48px] overflow-hidden mb-12 shadow-2xl border border-white">
        <img 
          src="https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=2000" 
          className="absolute inset-0 w-full h-full object-cover" 
          alt="Banner Mobilidade UniMobin" 
        />
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-950/90 via-emerald-900/60 to-transparent backdrop-blur-[1px]"></div>
        <div className="absolute inset-0 p-16 flex flex-col justify-center">
          <span className="text-[10px] font-black text-emerald-400 uppercase tracking-[0.3em] mb-3">Catálogo de Conhecimento</span>
          <h1 className="text-4xl font-black text-white mb-3 tracking-tighter">Central de Aprendizado</h1>
          <p className="text-emerald-50 text-sm max-w-md opacity-90 leading-relaxed">
            Evolua sua carreira com trilhas personalizadas para o futuro da mobilidade urbana.
          </p>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        <div className="lg:w-72 shrink-0 space-y-8">
          <div className="bg-white dark:bg-zinc-900 p-6 rounded-[32px] border border-[#EAECEF] dark:border-zinc-800 shadow-sm">
            <h3 className="text-[10px] font-black text-gray-400 dark:text-zinc-500 uppercase tracking-widest mb-6">Categorias</h3>
            <div className="space-y-2">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveFilter(cat)}
                  className={`w-full text-left px-5 py-3 rounded-2xl text-xs font-bold transition-all ${activeFilter === cat ? 'bg-emerald-50 dark:bg-emerald-900/20 text-[#10B981] shadow-sm' : 'text-gray-500 dark:text-zinc-400 hover:bg-gray-50 dark:hover:bg-zinc-800'}`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="flex-grow flex flex-col gap-8">
          <div className="bg-white dark:bg-zinc-900 p-4 rounded-[32px] border border-[#EAECEF] dark:border-zinc-800 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex bg-gray-50 dark:bg-zinc-800 p-1 rounded-2xl w-full md:w-auto">
              <button onClick={() => setActiveTab('trilhas')} className={`flex-grow md:flex-none px-10 py-3 rounded-xl text-xs font-bold transition-all ${activeTab === 'trilhas' ? 'bg-white dark:bg-zinc-700 text-gray-800 dark:text-white shadow-md' : 'text-gray-400'}`}>Trilhas</button>
              <button onClick={() => setActiveTab('cursos')} className={`flex-grow md:flex-none px-10 py-3 rounded-xl text-xs font-bold transition-all ${activeTab === 'cursos' ? 'bg-white dark:bg-zinc-700 text-gray-800 dark:text-white shadow-md' : 'text-gray-400'}`}>Cursos</button>
            </div>
            <div className="relative w-full md:max-w-xs">
              <i className="fa-solid fa-magnifying-glass absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 text-sm"></i>
              <input type="text" placeholder="Buscar no catálogo..." className="w-full pl-12 pr-6 py-3 bg-gray-50 dark:bg-zinc-800 border-none rounded-2xl text-sm outline-none focus:ring-2 focus:ring-emerald-100 dark:focus:ring-emerald-900 transition-all dark:text-white" value={search} onChange={(e) => setSearch(e.target.value)} />
            </div>
          </div>

          <div className="w-full grid gap-8" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))' }}>
            {activeTab === 'trilhas' ? (
              filteredTrilhas.map(t => (
                <div key={t.id} className="bg-white dark:bg-zinc-900 border border-[#EAECEF] dark:border-zinc-800 overflow-hidden group hover:shadow-2xl transition-all flex flex-col h-full hover:-translate-y-1 rounded-[40px]">
                  <div className="h-48 relative overflow-hidden">
                    <img src={t.img} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt={t.title} />
                    <div className="absolute inset-0 bg-black/10"></div>
                    <div className="absolute top-5 right-5">
                       <button 
                        onClick={() => onToggleSave(t.id)}
                        className={`w-10 h-10 rounded-2xl backdrop-blur-md flex items-center justify-center transition-all ${savedIds.includes(t.id) ? 'bg-[#10B981] text-white shadow-lg' : 'bg-white/40 text-white hover:bg-white/60'}`}
                       >
                         <i className={`fa-${savedIds.includes(t.id) ? 'solid' : 'regular'} fa-bookmark text-sm`}></i>
                       </button>
                    </div>
                  </div>
                  <div className="p-8 flex flex-col flex-grow">
                    <span className="text-[9px] font-black text-[#10B981] uppercase tracking-widest mb-3">{t.category}</span>
                    <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-6 leading-tight line-clamp-2">{t.title}</h3>
                    <div className="mt-auto flex items-center justify-between">
                      <div className="flex flex-col">
                        <span className="text-[10px] text-gray-400 dark:text-zinc-500 font-bold uppercase">{t.courseCount} cursos</span>
                        <span className="text-xs font-bold text-gray-700 dark:text-zinc-300">{t.level}</span>
                      </div>
                      <button className="bg-gray-50 dark:bg-zinc-800 text-[#10B981] px-6 py-3 rounded-2xl font-bold text-[10px] uppercase tracking-widest hover:bg-[#10B981] hover:text-white transition-all shadow-sm">Explorar</button>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              filteredCursos.map(c => (
                <div key={c.id} className="bg-white dark:bg-zinc-900 border border-[#EAECEF] dark:border-zinc-800 overflow-hidden group hover:shadow-2xl transition-all flex flex-col h-full hover:-translate-y-1 rounded-[40px]">
                  <div className="h-48 relative overflow-hidden">
                    <img src={c.img} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt={c.title} />
                    <div className="absolute inset-0 bg-black/10"></div>
                    <div className="absolute top-5 right-5 flex gap-2">
                       <button 
                        onClick={() => onToggleLike(c.id)}
                        className={`w-10 h-10 rounded-2xl backdrop-blur-md flex items-center justify-center transition-all ${likedIds.includes(c.id) ? 'bg-red-500 text-white shadow-lg' : 'bg-white/40 text-white hover:bg-white/60'}`}
                       >
                         <i className={`fa-${likedIds.includes(c.id) ? 'solid' : 'regular'} fa-heart text-sm`}></i>
                       </button>
                       <button 
                        onClick={() => onToggleSave(c.id)}
                        className={`w-10 h-10 rounded-2xl backdrop-blur-md flex items-center justify-center transition-all ${savedIds.includes(c.id) ? 'bg-[#10B981] text-white shadow-lg' : 'bg-white/40 text-white hover:bg-white/60'}`}
                       >
                         <i className={`fa-${savedIds.includes(c.id) ? 'solid' : 'regular'} fa-bookmark text-sm`}></i>
                       </button>
                    </div>
                  </div>
                  <div className="p-8 flex flex-col flex-grow">
                    <span className="text-[9px] font-black text-emerald-500 uppercase tracking-widest mb-3">{c.category}</span>
                    <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-2 leading-tight line-clamp-1">{c.title}</h3>
                    <p className="text-xs text-gray-500 dark:text-zinc-400 font-medium mb-8 line-clamp-2">{c.description}</p>
                    <div className="mt-auto">
                      <button 
                        onClick={() => onNavigate('learning', { course: c })}
                        className="w-full py-4 bg-emerald-50 dark:bg-emerald-900/20 text-[#10B981] group-hover:bg-[#10B981] group-hover:text-white rounded-2xl font-bold text-[10px] uppercase tracking-widest transition-all shadow-sm border border-transparent dark:border-emerald-500/10"
                      >
                        Iniciar Treinamento
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrilhasPage;
