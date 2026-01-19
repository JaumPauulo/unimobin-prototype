
import React from 'react';
import { Page, Course } from '../types';

interface DashboardProps {
  onNavigate: (page: Page, params?: any) => void;
  savedIds: string[];
  likedIds: string[];
  onToggleSave: (id: string) => void;
  onToggleLike: (id: string) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ onNavigate, savedIds, likedIds, onToggleSave, onToggleLike }) => {
  const trilhas = [
    { 
      id: 't1',
      title: 'Direção Defensiva & Segurança', 
      courses: 8, 
      comp: 45, 
      level: 'Iniciante',
      img: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=1200',
      tag: 'Segurança'
    },
    { 
      id: 't2',
      title: 'Logística de Pátio Avançada', 
      courses: 12, 
      comp: 0, 
      level: 'Intermediário',
      img: 'https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&q=80&w=1200',
      tag: 'Operacional'
    },
    { 
      id: 't3',
      title: 'Liderança e Gestão de Pessoas', 
      courses: 6, 
      comp: 15, 
      level: 'Avançado', 
      img: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=1200', 
      tag: 'Liderança' 
    },
    { 
      id: 't4',
      title: 'Manutenção Preventiva de Frota', 
      courses: 10, 
      comp: 0, 
      level: 'Intermediário', 
      img: 'https://images.unsplash.com/photo-1486006396193-47103689e604?auto=format&fit=crop&q=80&w=1200', 
      tag: 'Manutenção' 
    },
    { 
      id: 't5',
      title: 'Gestão de Resíduos e Sustentabilidade', 
      courses: 5, 
      comp: 0, 
      level: 'Iniciante', 
      img: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&q=80&w=1200', 
      tag: 'Ambiental' 
    },
    { 
      id: 't6',
      title: 'Tecnologia Aplicada a Terminais', 
      courses: 14, 
      comp: 0, 
      level: 'Avançado', 
      img: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=1200', 
      tag: 'Tecnologia' 
    },
  ];

  const cursosIndividuais: Course[] = [
    { 
      id: 'c1', 
      title: 'Primeiros Socorros no Trânsito', 
      duration: '2h', 
      progress: 80, 
      icon: 'fa-kit-medical', 
      img: 'https://images.unsplash.com/photo-1516550893923-42d28e5677af?auto=format&fit=crop&q=80&w=1000',
      category: 'Segurança',
      description: 'Procedimentos básicos para situações de emergência.',
    },
    { 
      id: 'c2', 
      title: 'Ética e Atendimento ao Cliente', 
      duration: '1h 30min', 
      progress: 30, 
      icon: 'fa-hands-helping', 
      img: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&q=80&w=1000', 
      category: 'Relacionamento', 
      description: 'Desenvolvendo empatia e profissionalismo.' 
    },
    { 
      id: 'c3', 
      title: 'Manutenção de Pneus e Suspensão', 
      duration: '3h', 
      progress: 0, 
      icon: 'fa-gears', 
      category: 'Técnico', 
      img: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&q=80&w=1000', 
      description: 'Como identificar desgastes e prevenir falhas.' 
    },
    { 
      id: 'c4', 
      title: 'Economia de Combustível', 
      duration: '1h', 
      progress: 0, 
      icon: 'fa-gas-pump', 
      category: 'Operacional', 
      img: 'https://images.unsplash.com/photo-1591768793355-74d7c8696518?auto=format&fit=crop&q=80&w=1000', 
      description: 'Técnicas de condução eficiente.' 
    },
  ];

  const proximosEventos = [
    { id: 'ev1', dia: '20', mes: 'JAN', titulo: 'Workshop de Segurança', local: 'Online', bgColor: 'bg-blue-50 dark:bg-blue-900/20', textColor: 'text-blue-500', borderColor: 'border-blue-100 dark:border-blue-800/50' },
    { id: 'ev2', dia: '22', mes: 'JAN', titulo: 'Feedback Mensal', local: 'Auditório', bgColor: 'bg-purple-50 dark:bg-purple-900/20', textColor: 'text-purple-500', borderColor: 'border-purple-100 dark:border-purple-800/50' },
  ];

  const ultimosComentarios = [
    { id: 'com1', author: 'Maria Silva', text: 'Aula excelente sobre Direção Defensiva!', time: 'há 2h', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=100' },
    { id: 'com2', author: 'Carlos Alberto', text: 'A nova trilha de logística está sensacional.', time: 'há 5h', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100' },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-in fade-in duration-500">
      {/* Coluna Principal */}
      <div className="lg:col-span-9 flex flex-col gap-6 md:gap-10 w-full">
        
        {/* Banner Hero Restaurado - Estilo Card Único */}
        <div className="relative min-h-[340px] md:h-[420px] rounded-[32px] md:rounded-[48px] overflow-hidden shadow-2xl bg-[#10B981] dark:bg-emerald-900 p-6 md:p-12 flex flex-col justify-between group transition-colors duration-300">
          <div className="absolute top-0 right-0 w-full md:w-1/2 h-full opacity-10 pointer-events-none">
            <i className="fa-solid fa-route text-[200px] md:text-[400px] absolute -right-10 md:-right-20 -top-10 md:-top-20"></i>
          </div>

          <div className="relative z-10">
            <p className="text-white text-base md:text-lg font-medium mb-1 opacity-90">Bem-vindo de volta,</p>
            <h1 className="text-3xl md:text-5xl font-black text-white flex items-center gap-2 md:gap-4">
              João! <span className="inline-block animate-bounce-slow">👋</span>
            </h1>
          </div>

          <div className="relative z-10 w-full max-w-2xl bg-white/10 dark:bg-black/30 backdrop-blur-md rounded-[24px] md:rounded-[32px] p-6 md:p-10 border border-white/20">
            <p className="text-white/80 text-[8px] md:text-xs font-bold uppercase tracking-widest mb-1 md:mb-2">Continue de onde parou</p>
            <h2 className="text-xl md:text-2xl font-black text-white mb-4 md:mb-6">Direção Defensiva</h2>
            
            <div className="flex items-center justify-between gap-4 md:gap-6 mb-2">
              <div className="flex-grow h-2 bg-white/20 rounded-full overflow-hidden">
                <div className="h-full bg-white shadow-[0_0_15px_rgba(255,255,255,0.5)] transition-all duration-1000" style={{ width: '60%' }}></div>
              </div>
              <span className="text-white font-black text-sm md:text-lg">60%</span>
            </div>
            
            <p className="text-white/60 text-[8px] md:text-[10px] font-bold uppercase tracking-widest">Trilha: Operador de Mobilidade</p>
          </div>

          <div className="relative z-10 flex flex-wrap items-center gap-4 md:gap-8">
            <button 
              onClick={() => onNavigate('trilhas')}
              className="bg-white text-[#10B981] px-8 md:px-12 py-4 md:py-5 rounded-2xl font-black text-sm md:text-base hover:translate-y-[-4px] hover:shadow-xl transition-all flex items-center gap-3 active:scale-95 shadow-lg"
            >
              <i className="fa-solid fa-play text-[10px] md:text-xs"></i> Continuar
            </button>
            <button 
              onClick={() => onNavigate('trilhas')}
              className="text-white font-black text-sm md:text-base hover:opacity-80 transition-opacity flex items-center gap-2"
            >
              Ver trilhas <i className="fa-solid fa-chevron-right text-[10px] md:text-xs"></i>
            </button>
          </div>
        </div>

        {/* Cursos em Andamento */}
        <section className="w-full">
          <div className="flex items-center justify-between mb-6 md:mb-8">
            <h2 className="text-xs md:text-sm font-bold text-gray-400 dark:text-zinc-500 uppercase tracking-[0.2em] flex items-center gap-3">
              <span className="w-6 md:w-8 h-1 bg-emerald-500 rounded-full"></span>
              Cursos Recentes
            </h2>
            <button onClick={() => onNavigate('trilhas')} className="text-[10px] md:text-xs font-bold text-[#10B981] hover:underline flex items-center gap-2">
              Ver Catálogo <i className="fa-solid fa-arrow-right text-[8px] md:text-[10px]"></i>
            </button>
          </div>
          
          <div className="w-full grid grid-cols-1 xl:grid-cols-2 gap-4 md:gap-6">
            {cursosIndividuais.map((c) => (
              <div key={c.id} className="bg-white dark:bg-zinc-900 border border-[#EAECEF] dark:border-zinc-800 hover:border-emerald-200 dark:hover:border-emerald-500/50 hover:shadow-2xl transition-all group flex flex-col sm:flex-row overflow-hidden min-h-[240px] sm:h-60 rounded-[24px] md:rounded-[32px]">
                <div className="w-full sm:w-1/3 relative shrink-0 overflow-hidden bg-gray-100 dark:bg-zinc-800 h-32 sm:h-full">
                   <img src={c.img} alt={c.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                   <div className="absolute inset-0 bg-black/5 dark:bg-black/20"></div>
                </div>
                <div className="p-6 md:p-8 flex flex-col justify-between flex-grow">
                  <div>
                    <div className="flex justify-between items-start mb-2">
                      <span className="text-[8px] md:text-[9px] font-black text-[#10B981] uppercase tracking-widest">{c.category}</span>
                      <div className="flex gap-2">
                         <button onClick={(e) => { e.stopPropagation(); onToggleSave(c.id); }} className={`text-sm ${savedIds.includes(c.id) ? 'text-[#10B981]' : 'text-gray-300 dark:text-zinc-600 hover:text-emerald-400'}`}>
                           <i className={`fa-${savedIds.includes(c.id) ? 'solid' : 'regular'} fa-bookmark`}></i>
                         </button>
                      </div>
                    </div>
                    <h4 className="text-sm md:text-base font-bold text-gray-800 dark:text-white leading-tight mb-2 line-clamp-2">{c.title}</h4>
                  </div>
                  <div className="space-y-2 md:space-y-3">
                    <div className="flex justify-between text-[8px] md:text-[9px] font-bold text-gray-400 uppercase">
                      <span>Progresso</span>
                      <span className="text-[#10B981] font-black">{c.progress}%</span>
                    </div>
                    <div className="h-1.5 bg-gray-50 dark:bg-zinc-800 rounded-full overflow-hidden">
                      <div className="h-full bg-[#10B981] transition-all duration-500 shadow-[0_0_8px_rgba(16,185,129,0.3)]" style={{ width: `${c.progress}%` }}></div>
                    </div>
                    <button 
                      onClick={() => onNavigate('learning', { course: c })}
                      className="w-full mt-2 py-3 bg-emerald-50 dark:bg-zinc-800/50 text-[#10B981] font-black text-[9px] md:text-[10px] uppercase tracking-widest rounded-xl hover:bg-[#10B981] hover:text-white transition-all active:scale-95 border border-transparent dark:border-emerald-500/20"
                    >
                      Continuar Aula
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Trilhas de Carreira */}
        <section className="w-full">
          <div className="flex items-center justify-between mb-6 md:mb-8">
            <h2 className="text-xs md:text-sm font-bold text-gray-400 dark:text-zinc-500 uppercase tracking-[0.2em] flex items-center gap-3">
              <span className="w-6 md:w-8 h-1 bg-emerald-500 rounded-full"></span>
              Minha Carreira
            </h2>
          </div>
          <div className="w-full grid gap-6" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))' }}>
            {trilhas.map((t) => (
              <div key={t.id} className="relative bg-white dark:bg-zinc-900 rounded-[32px] md:rounded-[40px] border border-[#EAECEF] dark:border-zinc-800 hover:shadow-2xl transition-all group overflow-hidden h-[320px] md:h-[360px] cursor-pointer" onClick={() => onNavigate('trilhas')}>
                <div className="absolute inset-0 bg-gray-200 dark:bg-zinc-800">
                  <img src={t.img} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" alt={t.title} />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-900/40 to-transparent dark:from-black dark:via-black/40"></div>
                
                <div className="absolute top-4 md:top-6 left-4 md:left-6 flex gap-2">
                   <span className="px-3 py-1 bg-white/90 dark:bg-zinc-800/90 backdrop-blur-md text-[8px] md:text-[9px] font-black rounded-lg uppercase text-gray-800 dark:text-white shadow-sm border border-transparent dark:border-zinc-700">{t.level}</span>
                   <span className="px-3 py-1 bg-emerald-500/90 dark:bg-emerald-600/90 backdrop-blur-md text-[8px] md:text-[9px] font-black rounded-lg uppercase text-white shadow-sm">{t.tag}</span>
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 flex flex-col gap-4 md:gap-6">
                  <div>
                    <h3 className="font-black text-white text-lg md:text-xl leading-tight mb-1 md:mb-2 group-hover:text-emerald-300 transition-colors">{t.title}</h3>
                    <p className="text-[9px] md:text-[10px] text-emerald-300/80 font-bold uppercase tracking-widest">{t.courses} Módulos Especializados</p>
                  </div>
                  
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex-grow">
                      <div className="h-2 bg-white/10 rounded-full overflow-hidden border border-white/5">
                        <div className="h-full bg-emerald-400 shadow-[0_0_15px_rgba(52,211,153,0.5)] transition-all duration-700" style={{ width: `${t.comp}%` }}></div>
                      </div>
                    </div>
                    <button 
                      className="bg-white text-gray-900 w-10 md:w-12 h-10 md:h-12 rounded-xl md:rounded-2xl flex items-center justify-center hover:bg-emerald-500 hover:text-white transition-all shadow-xl active:scale-95 shrink-0"
                    >
                      <i className="fa-solid fa-arrow-right text-sm"></i>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Coluna Lateral */}
      <div className="lg:col-span-3 flex flex-col gap-6 md:gap-8 pb-10 lg:pb-0">
        
        {/* Próximos Eventos */}
        <div className="bg-white dark:bg-zinc-900 rounded-[24px] md:rounded-[32px] border border-[#EAECEF] dark:border-zinc-800 p-6 md:p-8 shadow-sm">
           <h4 className="text-[10px] font-black text-gray-400 dark:text-zinc-500 uppercase tracking-[0.2em] mb-6 md:mb-8 italic">Próximos Eventos</h4>
           <div className="space-y-6 md:space-y-8">
              {proximosEventos.map((ev) => (
                <div key={ev.id} className="flex gap-4 group cursor-pointer items-center">
                  <div className={`w-12 h-12 rounded-xl md:rounded-2xl ${ev.bgColor} ${ev.textColor} flex flex-col items-center justify-center font-black text-[10px] shrink-0 border ${ev.borderColor} group-hover:scale-110 transition-transform`}>
                    <span className="leading-none text-xs">{ev.dia}</span>
                    <span className="leading-none mt-0.5 uppercase">{ev.mes}</span>
                  </div>
                  <div>
                    <h5 className="text-xs font-black text-gray-800 dark:text-white group-hover:text-[#10B981] transition-colors line-clamp-1">{ev.titulo}</h5>
                    <p className="text-[10px] text-gray-400 dark:text-zinc-500 font-bold">{ev.local}</p>
                  </div>
                </div>
              ))}
           </div>
        </div>

        {/* Prévia da Comunidade */}
        <div className="bg-white dark:bg-zinc-900 rounded-[24px] md:rounded-[32px] border border-[#EAECEF] dark:border-zinc-800 p-6 md:p-8 shadow-sm">
           <div className="flex items-center justify-between mb-6 md:mb-8">
              <h4 className="text-[10px] font-black text-gray-400 dark:text-zinc-500 uppercase tracking-[0.2em] italic">Comunidade</h4>
              <button onClick={() => onNavigate('comunidade')} className="text-[10px] font-black text-emerald-500 hover:underline uppercase tracking-tighter">Ver tudo</button>
           </div>
           <div className="space-y-6">
              {ultimosComentarios.map((c) => (
                <div key={c.id} className="flex gap-3 pb-6 border-b border-gray-50 dark:border-zinc-800 last:border-0 last:pb-0">
                  <div className="w-9 h-9 rounded-xl overflow-hidden shrink-0 shadow-sm border border-gray-100 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-800">
                    <img src={c.avatar} className="w-full h-full object-cover" alt={c.author} />
                  </div>
                  <div className="flex-grow">
                    <p className="text-[11px] font-black text-gray-800 dark:text-white">{c.author}</p>
                    <p className="text-[10px] text-gray-500 dark:text-zinc-400 line-clamp-2 italic leading-tight mt-1 font-medium">"{c.text}"</p>
                    <span className="text-[9px] text-gray-300 dark:text-zinc-600 font-bold uppercase block mt-2">{c.time}</span>
                  </div>
                </div>
              ))}
           </div>
        </div>

        {/* Banner CTA Comunidade */}
        <div className="bg-emerald-950 dark:bg-[#121214] rounded-[24px] md:rounded-[32px] p-6 md:p-8 text-white relative overflow-hidden group shadow-lg shadow-emerald-50/10 transition-colors duration-300 border border-transparent dark:border-zinc-800">
           <div className="relative z-10">
             <h4 className="text-base md:text-lg font-black mb-2 tracking-tight">Game On! 🏆</h4>
             <p className="text-[10px] md:text-[11px] text-emerald-100/60 font-bold leading-relaxed mb-6 uppercase tracking-wider">MANTENHA SUA SEQUÊNCIA PARA SUBIR NO RANKING.</p>
             <button 
              onClick={() => onNavigate('ranking')}
              className="bg-[#10B981] text-white w-full py-4 rounded-xl md:rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] hover:bg-emerald-600 transition-all shadow-lg active:scale-95"
             >
               VER MEU RANKING
             </button>
           </div>
           <i className="fa-solid fa-trophy absolute -bottom-6 -right-6 text-white/5 text-8xl md:text-9xl pointer-events-none transition-transform group-hover:scale-110"></i>
        </div>

        {/* Precisa de Ajuda? */}
        <div className="bg-white dark:bg-[#121214] rounded-[24px] md:rounded-[32px] border border-[#EAECEF] dark:border-zinc-800 p-8 md:p-10 shadow-sm text-center flex flex-col items-center justify-center">
            <div className="w-12 md:w-16 h-12 md:h-16 rounded-[20px] md:rounded-3xl bg-gray-50 dark:bg-zinc-800 flex items-center justify-center text-gray-300 dark:text-zinc-600 mb-4 md:mb-6 border border-gray-100 dark:border-zinc-700 shadow-inner">
              <i className="fa-solid fa-headset text-xl md:text-2xl"></i>
            </div>
            <p className="text-sm font-black text-gray-600 dark:text-zinc-400 mb-2">Precisa de Ajuda?</p>
            <button className="text-sm font-black text-[#10B981] hover:underline hover:text-emerald-600 transition-all">Falar com Suporte</button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
