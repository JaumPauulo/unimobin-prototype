import React, { useState, useMemo } from 'react';
import { Page, Course, Lesson, Module } from '../types';

interface LearningPageProps {
  onNavigate: (page: Page) => void;
  course: Course;
}

const LearningPage: React.FC<LearningPageProps> = ({ onNavigate, course }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [quality, setQuality] = useState('1080p');
  const [activeTab, setActiveTab] = useState<'info' | 'comentarios' | 'arquivos'>('info');
  const [showCertificate, setShowCertificate] = useState(false);

  const displayModules: Module[] = useMemo(() => {
    if (course.modules && course.modules.length > 0) return course.modules;
    return [
      {
        id: 'm1',
        title: 'Módulo 1: Introdução e Fundamentos',
        lessons: [
          { id: 'l1', title: '01. Boas-vindas e Visão Geral', duration: '05:00', completed: true, type: 'video' },
          { id: 'l2', title: '02. Primeiros Passos na Prática', duration: '12:45', completed: true, type: 'video' },
          { id: 'l3', title: '03. Equipamentos Necessários', duration: '08:20', completed: false, type: 'video' },
        ]
      },
      {
        id: 'm2',
        title: 'Módulo 2: Técnicas Avançadas',
        lessons: [
          { id: 'l4', title: '04. Procedimentos de Segurança', duration: '15:10', completed: false, type: 'video' },
          { id: 'l5', title: '05. Estudo de Caso Real', duration: '22:00', completed: false, type: 'video' },
          { id: 'l6', title: '06. Avaliação de Conhecimento', duration: '10:00', completed: false, type: 'quiz' },
        ]
      }
    ];
  }, [course.modules]);

  const allLessons = useMemo(() => displayModules.flatMap(m => m.lessons), [displayModules]);
  
  // Cálculos de progresso dinâmicos
  const completedCount = useMemo(() => allLessons.filter(l => l.completed).length, [allLessons]);
  const totalCount = useMemo(() => allLessons.length, [allLessons]);
  const progressValue = useMemo(() => Math.round((completedCount / totalCount) * 100), [completedCount, totalCount]);
  const remainingLessons = totalCount - completedCount;
  const percentLeft = 100 - progressValue;

  const [currentLessonId, setCurrentLessonId] = useState(allLessons[0]?.id);

  const currentLesson = useMemo(() => {
    return allLessons.find(l => l.id === currentLessonId) || allLessons[0];
  }, [currentLessonId, allLessons]);

  const [comments, setComments] = useState([
    { id: 1, user: 'Maria Silva', text: 'Aula excelente! Muito esclarecedora sobre os novos protocolos.', date: 'Há 2 horas', likes: 4, avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=100' },
    { id: 2, user: 'Carlos Souza', text: 'Tive uma dúvida na parte da manutenção preventiva, vou rever esse trecho.', date: 'Há 5 horas', likes: 1, avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100' },
  ]);
  const [newComment, setNewComment] = useState('');

  const handleAddComment = () => {
    if (!newComment.trim()) return;
    setComments([{ 
      id: Date.now(), 
      user: 'João Paulo', 
      text: newComment, 
      date: 'Agora mesmo', 
      likes: 0,
      avatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&q=80&w=100'
    }, ...comments]);
    setNewComment('');
  };

  const handleLikeComment = (id: number) => {
    setComments(prev => prev.map(c => c.id === id ? { ...c, likes: c.likes + 1 } : c));
  };

  const handleNextLesson = () => {
    const currentIndex = allLessons.findIndex(l => l.id === currentLessonId);
    if (currentIndex < allLessons.length - 1) {
      setCurrentLessonId(allLessons[currentIndex + 1].id);
    }
  };

  return (
    <div className="animate-in fade-in duration-500 pb-12">
      {/* Header Superior */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
        <div className="flex items-center gap-5">
          <button 
            onClick={() => onNavigate('trilhas')}
            className="w-12 h-12 flex items-center justify-center bg-white dark:bg-zinc-900 border border-[#EAECEF] dark:border-zinc-800 rounded-[18px] text-gray-400 hover:text-[#10B981] hover:border-emerald-200 transition-all shadow-sm group"
          >
            <i className="fa-solid fa-arrow-left group-hover:-translate-x-1 transition-transform"></i>
          </button>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[9px] font-black text-emerald-500 uppercase tracking-[0.2em]">{course.category}</span>
              <span className="text-gray-300">•</span>
              <span className="text-[9px] font-black text-gray-400 uppercase tracking-[0.2em]">Trilha de Carreira</span>
            </div>
            <h1 className="text-2xl font-black text-gray-800 dark:text-zinc-100 tracking-tight leading-none">{course.title}</h1>
          </div>
        </div>
        
        <div className="flex items-center gap-6">
           <div className="flex flex-col items-end">
              <span className="text-[9px] font-bold text-gray-400 dark:text-zinc-500 uppercase tracking-widest">Experiência acumulada</span>
              <span className="text-sm font-black text-emerald-600">850 XP</span>
           </div>
           <button 
            onClick={() => setShowCertificate(true)}
            className="bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 px-6 py-3.5 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-emerald-600 hover:text-white transition-all shadow-sm border border-emerald-100 dark:border-emerald-500/20 flex items-center gap-2 active:scale-95 group"
           >
             <i className="fa-solid fa-certificate group-hover:rotate-12 transition-transform"></i> Ver Certificado
           </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* ÁREA DO PLAYER */}
        <div className="lg:col-span-8 flex flex-col gap-8">
          <div className="relative aspect-video bg-black rounded-[48px] overflow-hidden group shadow-[0_32px_64px_-16px_rgba(0,0,0,0.3)] border border-white/5">
            <img 
              src={course.img} 
              className="absolute inset-0 w-full h-full object-cover opacity-40 blur-[4px] scale-105" 
              alt="Background" 
            />
            
            {!isPlaying && (
              <div className="absolute inset-0 flex items-center justify-center z-10">
                 <button 
                  onClick={() => setIsPlaying(true)}
                  className="w-24 h-24 bg-[#10B981] rounded-full flex items-center justify-center text-white text-4xl shadow-[0_0_50px_rgba(16,185,129,0.5)] hover:scale-110 active:scale-95 transition-all duration-300 group/play"
                 >
                   <div className="absolute inset-0 rounded-full border-4 border-white/20 animate-ping opacity-30"></div>
                   <i className="fa-solid fa-play ml-1 group-hover:scale-110 transition-transform"></i>
                 </button>
              </div>
            )}

            <div className="absolute top-0 left-0 right-0 p-8 flex justify-between items-start opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-b from-black/60 to-transparent">
              <div>
                <h2 className="text-white font-black text-lg drop-shadow-md">{currentLesson?.title}</h2>
                <p className="text-emerald-400 text-xs font-bold uppercase tracking-widest mt-1">Agora assistindo</p>
              </div>
              <div className="px-4 py-2 bg-black/40 backdrop-blur-xl rounded-2xl border border-white/10 text-white text-[10px] font-black uppercase tracking-widest">
                4K HDR Premium
              </div>
            </div>

            <div className="absolute bottom-0 left-0 right-0 p-8 pt-20 bg-gradient-to-t from-black/90 via-black/40 to-transparent translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500 z-20">
               <div className="w-full h-1.5 bg-white/20 rounded-full mb-8 cursor-pointer relative group/scrubber">
                  <div className="h-full bg-emerald-500 rounded-full transition-all duration-500 relative shadow-[0_0_15px_rgba(16,185,129,1)]" style={{ width: '62%' }}>
                    <div className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 bg-white rounded-full shadow-xl scale-0 group-hover/scrubber:scale-100 transition-transform border-4 border-emerald-500"></div>
                  </div>
               </div>

               <div className="flex items-center justify-between">
                  <div className="flex items-center gap-8">
                    <button onClick={() => setIsPlaying(!isPlaying)} className="text-white hover:text-emerald-400 transition-colors transform active:scale-90">
                      <i className={`fa-solid ${isPlaying ? 'fa-pause' : 'fa-play'} text-2xl`}></i>
                    </button>
                    <button onClick={handleNextLesson} className="text-white hover:text-emerald-400 transition-colors flex items-center gap-2 group/next">
                      <i className="fa-solid fa-forward-step text-xl group-hover:translate-x-1 transition-transform"></i>
                      <span className="text-[10px] font-black uppercase tracking-widest hidden sm:block opacity-0 group-hover/next:opacity-100 transition-opacity">Próxima Aula</span>
                    </button>
                    <span className="text-[11px] font-black text-white/70 tabular-nums">17:42 / 24:00</span>
                  </div>

                  <div className="flex items-center gap-6">
                    <div className="relative group/qual">
                      <button className="text-white text-[10px] font-black px-4 py-2 bg-white/10 backdrop-blur-md rounded-xl hover:bg-white/20 border border-white/10 transition-all">
                        {quality}
                      </button>
                    </div>
                    <button className="text-white hover:text-emerald-400 transition-colors">
                      <i className="fa-solid fa-expand text-xl"></i>
                    </button>
                  </div>
               </div>
            </div>
          </div>

          <div className="bg-white dark:bg-zinc-900 rounded-[40px] border border-[#EAECEF] dark:border-zinc-800 overflow-hidden shadow-sm">
            <div className="flex items-center gap-10 px-10 border-b border-gray-50 dark:border-zinc-800 overflow-x-auto no-scrollbar">
              {['info', 'comentarios', 'arquivos'].map(tab => (
                <button 
                  key={tab}
                  onClick={() => setActiveTab(tab as any)}
                  className={`py-6 text-[11px] font-black uppercase tracking-[0.2em] transition-all relative whitespace-nowrap ${activeTab === tab ? 'text-emerald-600' : 'text-gray-400 dark:text-zinc-500 hover:text-gray-600'}`}
                >
                  {tab === 'info' ? 'Detalhes da Aula' : tab === 'comentarios' ? `Feedback (${comments.length})` : 'Materiais Extra'}
                  {activeTab === tab && <div className="absolute bottom-0 left-0 right-0 h-1 bg-emerald-500 rounded-full animate-in slide-in-from-left duration-300"></div>}
                </button>
              ))}
            </div>

            <div className="p-10 min-h-[400px]">
              {activeTab === 'info' && (
                <div className="animate-in fade-in slide-in-from-bottom-4 duration-300">
                   <div className="flex items-start justify-between mb-8">
                      <div>
                        <h3 className="text-xl font-black text-gray-800 dark:text-white mb-2">{currentLesson?.title}</h3>
                        <p className="text-sm text-gray-400 dark:text-zinc-500 font-medium">Publicado pela equipe de Engenharia de Frota</p>
                      </div>
                   </div>
                   <p className="text-sm text-gray-500 dark:text-zinc-400 leading-loose font-medium mb-10 max-w-3xl">
                     Nesta aula abordaremos os fundamentos técnicos da manutenção de frota pesada, focando em sistemas de suspensão pneumática e segurança operacional. Os protocolos apresentados visam garantir a máxima durabilidade dos componentes e a integridade física dos operadores.
                   </p>
                </div>
              )}

              {activeTab === 'comentarios' && (
                <div className="animate-in fade-in slide-in-from-bottom-4 duration-300">
                  {/* Novo Comentário Input */}
                  <div className="flex gap-4 mb-10">
                    <div className="w-10 h-10 rounded-xl overflow-hidden shrink-0 shadow-sm border border-emerald-100 dark:border-zinc-700">
                      <img src="https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&q=80&w=100" className="w-full h-full object-cover" alt="Me" />
                    </div>
                    <div className="flex-grow flex flex-col gap-3">
                      <textarea
                        value={newComment}
                        onChange={(e) => setNewComment(e.target.value)}
                        placeholder="Adicione um comentário ou dúvida sobre esta aula..."
                        className="w-full p-4 bg-gray-50 dark:bg-zinc-800 border-none rounded-2xl text-sm font-medium outline-none focus:ring-2 focus:ring-emerald-100 dark:focus:ring-emerald-900 transition-all dark:text-white resize-none h-24"
                      ></textarea>
                      <button
                        onClick={handleAddComment}
                        disabled={!newComment.trim()}
                        className="self-end bg-[#10B981] text-white px-8 py-3 rounded-xl font-black text-[10px] uppercase tracking-widest shadow-lg hover:bg-emerald-600 transition-all active:scale-95 disabled:opacity-50"
                      >
                        Publicar Feedback
                      </button>
                    </div>
                  </div>

                  {/* Lista de Comentários */}
                  <div className="space-y-8">
                    {comments.map((c) => (
                      <div key={c.id} className="flex gap-4 group">
                        <div className="w-10 h-10 rounded-xl overflow-hidden shrink-0 border border-gray-100 dark:border-zinc-800 shadow-sm">
                          <img src={c.avatar} className="w-full h-full object-cover" alt={c.user} />
                        </div>
                        <div className="flex-grow">
                          <div className="flex items-center gap-3 mb-1">
                            <span className="text-xs font-black text-gray-800 dark:text-zinc-100">{c.user}</span>
                            <span className="text-[10px] text-gray-300 dark:text-zinc-600 font-bold uppercase">{c.date}</span>
                          </div>
                          <p className="text-sm text-gray-500 dark:text-zinc-400 font-medium leading-relaxed mb-3">{c.text}</p>
                          <div className="flex items-center gap-4">
                            <button 
                              onClick={() => handleLikeComment(c.id)}
                              className="flex items-center gap-2 text-[10px] font-black text-gray-400 dark:text-zinc-500 hover:text-emerald-500 transition-colors"
                            >
                              <i className="fa-solid fa-heart"></i> {c.likes}
                            </button>
                            <button className="text-[10px] font-black text-gray-400 dark:text-zinc-500 hover:text-emerald-500 transition-colors uppercase">Responder</button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'arquivos' && (
                <div className="animate-in fade-in slide-in-from-bottom-4 duration-300 flex flex-col items-center justify-center py-10 opacity-60">
                  <div className="w-20 h-20 rounded-3xl bg-gray-50 dark:bg-zinc-800 flex items-center justify-center text-gray-300 dark:text-zinc-700 mb-4">
                    <i className="fa-solid fa-folder-open text-3xl"></i>
                  </div>
                  <p className="text-sm font-black text-gray-400 dark:text-zinc-500 uppercase tracking-widest">Nenhum anexo disponível para esta aula.</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* COLUNA LATERAL */}
        <div className="lg:col-span-4 flex flex-col gap-8">
          
          {/* Card de Desempenho Aprimorado */}
          <div className="bg-[#09090b] rounded-[48px] p-10 text-white shadow-[0_32px_64px_-16px_rgba(0,0,0,0.5)] relative overflow-hidden group border border-[#1e1e24] flex flex-col items-center text-center">
             <div className="relative z-10 w-full flex flex-col items-center">
               
               <div className="flex items-center justify-between w-full mb-8">
                 <span className="text-[10px] font-black text-emerald-500 uppercase tracking-[0.4em] text-left">Meu Desempenho</span>
                 <div className="flex -space-x-2">
                    {[1,2,3].map(i => (
                      <div key={i} className="w-7 h-7 rounded-full border-2 border-zinc-900 bg-zinc-800 overflow-hidden shadow-lg">
                        <img src={`https://i.pravatar.cc/100?img=${i+12}`} className="w-full h-full object-cover grayscale opacity-60" />
                      </div>
                    ))}
                 </div>
               </div>
               
               <div className="flex flex-col items-center gap-6 mb-10 w-full">
                  {/* Círculo de progresso Aprimorado e Corrigido (Overflow Visible + Raio Reduzido) */}
                  <div className="relative w-32 h-32 shrink-0 group/circle">
                    <svg className="w-full h-full transform -rotate-90 overflow-visible" viewBox="0 0 128 128">
                      <circle cx="64" cy="64" r="52" stroke="currentColor" strokeWidth="6" fill="transparent" className="text-white/5" />
                      <circle 
                        cx="64" cy="64" r="52" stroke="currentColor" strokeWidth="10" fill="transparent" 
                        strokeDasharray={326.7} 
                        strokeDashoffset={326.7 - (326.7 * progressValue) / 100} 
                        className="text-[#10B981] transition-all duration-1000 ease-out drop-shadow-[0_0_12px_rgba(16,185,129,0.5)]" 
                        strokeLinecap="round"
                      />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center flex-col">
                       <span className="text-3xl font-black text-white tracking-tighter">{progressValue}%</span>
                       <span className="text-[9px] text-zinc-500 font-black uppercase tracking-[0.2em] -mt-1">{progressValue === 100 ? 'CONCLUÍDO' : 'DONE'}</span>
                    </div>
                    {/* Efeito de brilho externo ao redor do círculo */}
                    <div className="absolute inset-0 rounded-full border border-emerald-500/10 blur-xl opacity-0 group-hover/circle:opacity-100 transition-opacity"></div>
                  </div>

                  <div className="flex flex-col items-center">
                    <h4 className="text-2xl font-black leading-tight tracking-tight mb-2">
                      {progressValue === 100 ? 'Parabéns, você brilhou! 🏆' : `Faltam apenas ${percentLeft}%!`}
                    </h4>
                    <p className="text-[11px] text-zinc-400 font-bold uppercase tracking-widest leading-relaxed max-w-[200px]">
                      {progressValue === 100 
                        ? 'Você completou todos os módulos desta trilha estrategicamente.'
                        : `Mais ${remainingLessons} ${remainingLessons === 1 ? 'aula' : 'aulas'} para o próximo nível.`
                      }
                    </p>
                  </div>
               </div>

               {/* Barra Linear Inferior Estilizada */}
               <div className="w-full h-2.5 bg-white/5 rounded-full overflow-hidden mb-12 border border-white/5 relative shadow-inner">
                 <div 
                    className="h-full bg-emerald-500 shadow-[0_0_20px_rgba(16,185,129,0.7)] transition-all duration-1000 ease-in-out relative rounded-full" 
                    style={{ width: `${progressValue}%` }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-pulse"></div>
                  </div>
               </div>

               <button 
                onClick={() => onNavigate('ranking')}
                className="w-full py-6 bg-[#10B981] text-white rounded-[32px] font-black text-[11px] uppercase tracking-[0.3em] hover:bg-emerald-400 transition-all shadow-[0_24px_48px_-12px_rgba(16,185,129,0.4)] active:scale-[0.98] group/btn flex items-center justify-center gap-3"
               >
                  VER MEU RANKING <i className="fa-solid fa-arrow-right text-[10px] group-hover/btn:translate-x-1.5 transition-transform"></i>
               </button>
             </div>

             {/* Background Decoration Premium */}
             <div className="absolute -bottom-16 -right-16 opacity-[0.04] pointer-events-none group-hover:scale-125 transition-transform duration-[3000ms] group-hover:rotate-12 group-hover:text-emerald-500">
                <i className="fa-solid fa-award text-[320px]"></i>
             </div>
             
             {/* Subtle Radial Glows */}
             <div className="absolute top-[-20%] left-[-20%] w-[80%] h-[80%] bg-emerald-500/5 blur-[120px] rounded-full pointer-events-none"></div>
             <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-emerald-500/10 blur-[100px] rounded-full pointer-events-none"></div>
          </div>

          {/* Playlist */}
          <div className="bg-white dark:bg-zinc-900 rounded-[40px] border border-[#EAECEF] dark:border-zinc-800 shadow-sm flex flex-col h-full max-h-[800px] overflow-hidden">
            <div className="p-8 border-b border-gray-50 dark:border-zinc-800 flex items-center justify-between">
               <h3 className="text-[11px] font-black text-gray-400 dark:text-zinc-500 uppercase tracking-[0.3em]">Lista de Aulas</h3>
               <span className="text-[10px] font-black px-3 py-1 bg-white dark:bg-zinc-800 border border-gray-100 dark:border-zinc-700 rounded-xl text-emerald-600 uppercase tracking-tighter">
                  {allLessons.length} AULAS
               </span>
            </div>
            
            <div className="flex-grow overflow-y-auto custom-scrollbar p-6 space-y-8">
               {displayModules.map((module) => (
                 <div key={module.id}>
                    <div className="flex items-center gap-3 mb-6 pl-2">
                       <div className="w-2 h-2 bg-emerald-500 rounded-full shadow-[0_0_8px_rgba(16,185,129,0.5)]"></div>
                       <h4 className="text-[10px] font-black text-gray-800 dark:text-white uppercase tracking-[0.2em]">{module.title}</h4>
                    </div>
                    <div className="space-y-3">
                       {module.lessons.map((lesson) => {
                         const isCurrent = currentLessonId === lesson.id;
                         return (
                           <button 
                            key={lesson.id}
                            onClick={() => {
                              setCurrentLessonId(lesson.id);
                              window.scrollTo({ top: 0, behavior: 'smooth' });
                            }}
                            className={`w-full flex items-center gap-5 p-5 rounded-[28px] text-left transition-all border group relative ${
                              isCurrent 
                              ? 'bg-emerald-50 dark:bg-emerald-950/20 border-emerald-100 dark:border-emerald-500/30' 
                              : 'bg-white dark:bg-zinc-900 border-transparent hover:bg-gray-50 dark:hover:bg-zinc-800 hover:border-gray-100 dark:hover:border-zinc-700'
                            }`}
                           >
                              {isCurrent && <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1.5 h-10 bg-emerald-500 rounded-r-full shadow-lg"></div>}
                              <div className={`w-11 h-11 rounded-2xl flex items-center justify-center text-xs shrink-0 transition-all duration-300 ${
                                lesson.completed 
                                ? 'bg-[#10B981] text-white shadow-lg' 
                                : isCurrent ? 'bg-emerald-600 text-white shadow-lg' : 'bg-gray-100 dark:bg-zinc-800 text-gray-400'
                              }`}>
                                 {lesson.completed ? (
                                   <i className="fa-solid fa-check"></i>
                                 ) : (
                                   <i className={`fa-solid ${lesson.type === 'video' ? 'fa-play text-[10px]' : 'fa-file-lines'}`}></i>
                                 )}
                              </div>
                              <div className="flex-grow">
                                 <p className={`text-xs font-black leading-tight mb-1 transition-colors ${isCurrent ? 'text-emerald-900 dark:text-white' : 'text-gray-800 dark:text-zinc-100'}`}>{lesson.title}</p>
                                 <div className="flex items-center gap-3">
                                    <span className="text-[9px] text-gray-400 font-bold tracking-widest uppercase">{lesson.duration}</span>
                                    {lesson.completed && (
                                      <span className="text-[9px] text-emerald-500 font-black uppercase tracking-tighter">• CONCLUÍDA</span>
                                    )}
                                 </div>
                              </div>
                           </button>
                         );
                       })}
                    </div>
                 </div>
               ))}
            </div>
          </div>
        </div>
      </div>

      {/* Modal de Certificado */}
      {showCertificate && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 animate-in fade-in duration-300">
           <div className="absolute inset-0 bg-black/60 backdrop-blur-md" onClick={() => setShowCertificate(false)}></div>
           <div className="bg-white dark:bg-zinc-900 rounded-[48px] p-12 max-w-4xl w-full shadow-2xl relative z-10 border border-gray-100 dark:border-zinc-800 animate-in zoom-in-95 duration-500">
              <div className="flex justify-between items-start mb-10">
                 <div>
                    <h2 className="text-3xl font-black text-gray-800 dark:text-white tracking-tight">Certificado de Conclusão</h2>
                    <p className="text-gray-400 dark:text-zinc-500 font-medium mt-2 italic">Parabéns pela sua dedicação e conquista!</p>
                 </div>
                 <button onClick={() => setShowCertificate(false)} className="w-12 h-12 rounded-2xl bg-gray-50 dark:bg-zinc-800 text-gray-400 flex items-center justify-center hover:bg-red-50 hover:text-red-500 transition-all active:scale-95">
                    <i className="fa-solid fa-xmark text-xl"></i>
                 </button>
              </div>

              <div className="relative aspect-[1.414/1] bg-white border-[16px] border-emerald-900/5 dark:border-zinc-800 p-16 shadow-inner flex flex-col items-center justify-center text-center text-gray-900">
                 <div className="absolute top-10 left-10 w-24 h-24 opacity-20 pointer-events-none">
                    <img src="https://unimobin.com.br/brand/logo.png" alt="Logo" className="brightness-0" />
                 </div>
                 
                 <div className="space-y-6">
                    <h3 className="text-4xl font-serif text-emerald-900 uppercase tracking-[0.2em] font-light">Certificado</h3>
                    <div className="w-32 h-1 bg-[#10B981] mx-auto"></div>
                    <p className="text-sm text-gray-500 italic">Certificamos que</p>
                    <h4 className="text-5xl font-black text-gray-900 tracking-tight">João Paulo Silva</h4>
                    <p className="text-sm text-gray-500 max-w-md mx-auto leading-relaxed">
                       Concluiu com êxito o treinamento especializado em <br />
                       <span className="font-black text-emerald-800 uppercase text-lg">{course.title}</span> <br />
                       com aproveitamento de 100% nas avaliações.
                    </p>
                 </div>

                 <div className="mt-20 flex justify-between w-full max-w-2xl text-center px-10">
                    <div className="flex flex-col gap-2">
                       <div className="w-40 h-px bg-gray-300"></div>
                       <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Coordenador Pedagógico</p>
                    </div>
                    <div className="flex flex-col gap-2">
                       <div className="w-40 h-px bg-gray-300"></div>
                       <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Data: 20/01/2025</p>
                    </div>
                 </div>

                 <div className="absolute bottom-10 right-10">
                    <div className="w-20 h-20 border-4 border-amber-400 rounded-full flex items-center justify-center">
                       <i className="fa-solid fa-seal text-3xl text-amber-400"></i>
                    </div>
                 </div>
              </div>

              <div className="mt-10 flex justify-center gap-4">
                 <button className="bg-[#10B981] text-white px-10 py-5 rounded-[24px] font-black text-xs uppercase tracking-[0.2em] shadow-xl shadow-emerald-100 hover:bg-emerald-600 transition-all flex items-center gap-3">
                    <i className="fa-solid fa-download"></i> Baixar PDF
                 </button>
                 <button className="bg-white dark:bg-zinc-800 border border-gray-100 dark:border-zinc-700 text-gray-700 dark:text-zinc-300 px-10 py-5 rounded-[24px] font-black text-xs uppercase tracking-[0.2em] hover:bg-gray-50 transition-all flex items-center gap-3">
                    <i className="fa-solid fa-share-nodes"></i> Compartilhar
                 </button>
              </div>
           </div>
        </div>
      )}
    </div>
  );
};

export default LearningPage;
