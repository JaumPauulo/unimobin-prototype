
import React, { useState } from 'react';

interface UserRankingDetail {
  pos: number;
  id: string;
  name: string;
  role: string;
  unit: string;
  sector: string;
  pts: string | number;
  img: string;
  efficiency: number;
  level: number;
  achievements: string[];
  totalCourses: number;
  top3Finishes: number;
  lastComments: string[];
  memberSince: string;
  trend?: 'up' | 'down' | 'stable';
  highlight?: boolean;
}

const RankingPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState('Colaboradores');
  const [selectedUser, setSelectedUser] = useState<UserRankingDetail | null>(null);

  const tabs = [
    { id: 'Colaboradores', icon: 'fa-user-tie' },
    { id: 'Unidades', icon: 'fa-location-dot' },
    { id: 'Setores', icon: 'fa-building-columns' },
  ];

  const hallOfFame: UserRankingDetail[] = [
    { 
      pos: 1, 
      id: 'h1',
      name: 'Carlos Alberto Silva', 
      role: 'Condutor Especialista', 
      unit: 'TNPB - Paraíba', 
      sector: 'Operações',
      pts: '2.850', 
      img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200', 
      efficiency: 98,
      level: 42,
      achievements: ['Mestre do Volante', 'Instrutor Elite', 'Zero Sinistro'],
      totalCourses: 28,
      top3Finishes: 12,
      lastComments: ['Excelente técnica de economia!', 'Obrigado pelo feedback, time.'],
      memberSince: '3 anos'
    },
    { 
      pos: 2, 
      id: 'h2',
      name: 'Ana Carolina Santos', 
      role: 'Gestora de Operações', 
      unit: 'SEDE - Adm', 
      sector: 'Administrativo',
      pts: '2.420', 
      img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200', 
      efficiency: 96,
      level: 38,
      achievements: ['Liderança Ágil', 'Destaque Trimestral'],
      totalCourses: 34,
      top3Finishes: 8,
      lastComments: ['Precisamos focar no módulo 4.', 'Meta batida!'],
      memberSince: '2 anos'
    },
    { 
      pos: 3, 
      id: 'h3',
      name: 'Roberto J. Lima', 
      role: 'Supervisor Técnico', 
      unit: 'TNPE - Pernambuco', 
      sector: 'Manutenção',
      pts: '2.180', 
      img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200', 
      efficiency: 94,
      level: 35,
      achievements: ['Mestre Mecânico', 'Eficiência Energética'],
      totalCourses: 22,
      top3Finishes: 5,
      lastComments: ['Peça trocada com sucesso.', 'Vídeo muito explicativo.'],
      memberSince: '1 ano'
    },
  ];

  const individualRanking: UserRankingDetail[] = [
    { 
      pos: 4, 
      id: 'u4',
      name: 'João Paulo (Você)', 
      sector: 'Financeiro', 
      unit: 'TNPB - Paraíba',
      role: 'Analista Pleno',
      efficiency: 91, 
      pts: 2340, 
      highlight: true, 
      trend: 'up',
      img: 'https://unimobin.s3.amazonaws.com/public/avatar_placeholder.png', // Placeholder ou seu avatar
      level: 28,
      achievements: ['Economista Ouro', 'Rápido no Gatilho'],
      totalCourses: 15,
      top3Finishes: 2,
      lastComments: ['Vou revisar os custos.', 'Tudo certo para o fechamento.'],
      memberSince: '2 anos'
    },
    { 
      pos: 5, 
      id: 'u5',
      name: 'Maria Souza', 
      sector: 'RH', 
      unit: 'TNRN - Natal',
      role: 'Consultora Interna',
      efficiency: 89, 
      pts: 2200, 
      trend: 'stable',
      img: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=200',
      level: 25,
      achievements: ['Conectora de Talentos'],
      totalCourses: 19,
      top3Finishes: 1,
      lastComments: ['Vagas abertas para condutores!', 'Parabéns pela promoção.'],
      memberSince: '1 ano'
    },
    { 
      pos: 6, 
      id: 'u6',
      name: 'Marcos Oliveira', 
      sector: 'Operações', 
      unit: 'TNPE - Pernambuco',
      role: 'Condutor Nível 2',
      efficiency: 87, 
      pts: 2150, 
      trend: 'down',
      img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200',
      level: 22,
      achievements: ['Pontualidade Britânica'],
      totalCourses: 12,
      top3Finishes: 0,
      lastComments: ['Trânsito pesado na BR hoje.', 'Cuidado nas curvas.'],
      memberSince: '4 anos'
    }
  ];

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20">
      {/* Header com Navegação Interativa */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16">
        <div className="max-w-xl">
          <span className="text-[10px] font-black text-emerald-500 uppercase tracking-[0.4em] mb-3 block">Gamificação & Desempenho</span>
          <h1 className="text-4xl font-black text-[#1E293B] tracking-tight mb-4">Arena de Performance</h1>
          <p className="text-sm text-gray-500 font-medium leading-relaxed max-w-sm">
            Os melhores talentos UniMobin em destaque. Clique no perfil para ver o dossiê completo do colaborador.
          </p>
        </div>

        <div className="flex bg-white border border-[#EAECEF] p-1.5 rounded-[24px] shadow-sm h-fit">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-8 py-3 rounded-2xl text-[10px] font-black uppercase tracking-wider transition-all ${
                  activeTab === tab.id 
                  ? 'bg-[#10B981] text-white shadow-xl shadow-emerald-100' 
                  : 'text-gray-400 hover:text-[#10B981] hover:bg-emerald-50'
                }`}
              >
                <i className={`fa-solid ${tab.icon} text-[12px]`}></i>
                {tab.id}
              </button>
            ))}
        </div>
      </div>

      {/* Arena do Pódio */}
      {activeTab === 'Colaboradores' && (
        <div className="mb-20">
          <div className="flex flex-col md:flex-row items-end justify-center gap-4 md:gap-0 mt-20">
            
            {/* 2º LUGAR */}
            <div 
              className="flex flex-col items-center w-full md:w-64 order-2 md:order-1 cursor-pointer group"
              onClick={() => setSelectedUser(hallOfFame[1])}
            >
              <div className="relative mb-6">
                <div className="w-24 h-24 rounded-[28px] overflow-hidden border-4 border-white shadow-xl group-hover:scale-105 transition-transform">
                  <img src={hallOfFame[1].img} className="w-full h-full object-cover" alt={hallOfFame[1].name} />
                </div>
                <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-slate-400 rounded-2xl flex items-center justify-center text-white text-lg shadow-lg border-4 border-white">
                  <i className="fa-solid fa-medal"></i>
                </div>
              </div>
              <div className="w-full bg-white border-x border-t border-slate-100 rounded-t-[32px] p-8 pb-4 text-center shadow-sm h-32 flex flex-col justify-end group-hover:bg-slate-50 transition-colors">
                <h3 className="text-sm font-black text-gray-800 line-clamp-1">{hallOfFame[1].name}</h3>
                <p className="text-[10px] text-slate-400 font-bold uppercase mt-1">{hallOfFame[1].pts} PTS</p>
              </div>
            </div>

            {/* 1º LUGAR */}
            <div 
              className="flex flex-col items-center w-full md:w-72 z-10 order-1 md:order-2 transform md:-translate-y-8 cursor-pointer group"
              onClick={() => setSelectedUser(hallOfFame[0])}
            >
              <div className="relative mb-8 scale-110">
                <div className="w-32 h-32 rounded-[40px] overflow-hidden border-4 border-white shadow-[0_20px_50px_rgba(16,185,129,0.3)] animate-bounce-slow group-hover:scale-105 transition-transform">
                  <img src={hallOfFame[0].img} className="w-full h-full object-cover" alt={hallOfFame[0].name} />
                </div>
                <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-amber-400 text-4xl drop-shadow-lg">
                  <i className="fa-solid fa-crown"></i>
                </div>
                <div className="absolute -bottom-3 -right-3 w-14 h-14 bg-amber-400 rounded-[20px] flex items-center justify-center text-white text-2xl shadow-xl border-4 border-white">
                   <i className="fa-solid fa-trophy"></i>
                </div>
              </div>
              <div className="w-full bg-[#10B981] rounded-t-[48px] p-10 pb-6 text-center shadow-2xl h-48 flex flex-col justify-end group-hover:bg-emerald-600 transition-colors">
                <h3 className="text-lg font-black text-white leading-tight">{hallOfFame[0].name}</h3>
                <p className="text-[11px] text-emerald-100 font-bold uppercase tracking-widest mt-2">{hallOfFame[0].pts} PTS</p>
              </div>
            </div>

            {/* 3º LUGAR */}
            <div 
              className="flex flex-col items-center w-full md:w-64 order-3 cursor-pointer group"
              onClick={() => setSelectedUser(hallOfFame[2])}
            >
              <div className="relative mb-6">
                <div className="w-24 h-24 rounded-[28px] overflow-hidden border-4 border-white shadow-xl group-hover:scale-105 transition-transform">
                   <img src={hallOfFame[2].img} className="w-full h-full object-cover" alt={hallOfFame[2].name} />
                </div>
                <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-orange-400 rounded-2xl flex items-center justify-center text-white text-lg shadow-lg border-4 border-white">
                  <i className="fa-solid fa-medal"></i>
                </div>
              </div>
              <div className="w-full bg-white border-x border-t border-orange-50 rounded-t-[32px] p-8 pb-4 text-center shadow-sm h-28 flex flex-col justify-end group-hover:bg-orange-50/30 transition-colors">
                <h3 className="text-sm font-black text-gray-800 line-clamp-1">{hallOfFame[2].name}</h3>
                <p className="text-[10px] text-orange-400 font-bold uppercase mt-1">{hallOfFame[2].pts} PTS</p>
              </div>
            </div>

          </div>
          <div className="w-full max-w-4xl mx-auto h-4 bg-gray-100 rounded-full shadow-inner mt-[-4px] opacity-50"></div>
        </div>
      )}

      {/* Tabela de Seguimento Individual */}
      {activeTab === 'Colaboradores' && (
        <div className="bg-white border border-[#EAECEF] rounded-[40px] shadow-sm overflow-hidden animate-in fade-in slide-in-from-bottom-2">
           <div className="px-10 py-6 border-b border-gray-50 flex items-center justify-between">
              <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.25em]">Ranking Geral</h3>
           </div>
           <div className="divide-y divide-gray-50">
              {individualRanking.map((user) => (
                <div 
                  key={user.id} 
                  onClick={() => setSelectedUser(user)}
                  className={`flex items-center gap-8 px-10 py-7 transition-all cursor-pointer ${user.highlight ? 'bg-emerald-50/40' : 'hover:bg-gray-50/50'}`}
                >
                  <div className="w-8 flex items-center justify-center">
                    <span className="text-sm font-black text-gray-400">{user.pos}º</span>
                  </div>
                  <div className="w-12 h-12 rounded-2xl overflow-hidden shrink-0 shadow-sm border-2 border-white">
                    <img src={user.img} className="w-full h-full object-cover" alt={user.name} />
                  </div>
                  <div className="flex-grow">
                    <p className={`text-sm font-black ${user.highlight ? 'text-[#10B981]' : 'text-gray-800'}`}>
                      {user.name} 
                      {user.highlight && <span className="ml-3 text-[8px] px-2 py-0.5 bg-[#10B981] text-white rounded-full uppercase tracking-tighter">VOCÊ</span>}
                    </p>
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-tight">{user.sector}</p>
                  </div>
                  <div className="hidden lg:flex flex-col items-end gap-2 w-40">
                      <div className="flex justify-between w-full text-[9px] font-black text-gray-300 uppercase">
                        <span>Eficiência</span>
                        <span className="text-gray-900">{user.efficiency}%</span>
                      </div>
                      <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                        <div className={`h-full ${user.efficiency > 90 ? 'bg-[#10B981]' : 'bg-gray-400'}`} style={{ width: `${user.efficiency}%` }}></div>
                      </div>
                  </div>
                  <div className="flex items-center gap-6 w-32 justify-end">
                    <div className="text-right">
                      <p className="text-base font-black text-gray-800 tabular-nums">{user.pts.toLocaleString('pt-BR')}</p>
                      <p className="text-[8px] font-bold text-gray-300 uppercase tracking-widest">PTS</p>
                    </div>
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${user.trend === 'up' ? 'bg-emerald-50 text-emerald-500' : user.trend === 'down' ? 'bg-red-50 text-red-500' : 'bg-gray-50 text-gray-400'}`}>
                      <i className={`fa-solid ${user.trend === 'up' ? 'fa-arrow-up' : user.trend === 'down' ? 'fa-arrow-down' : 'fa-minus'} text-[10px]`}></i>
                    </div>
                  </div>
                </div>
              ))}
           </div>
        </div>
      )}

      {/* Modal de Detalhes do Usuário */}
      {selectedUser && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
          <div className="absolute inset-0 bg-emerald-950/40 backdrop-blur-md animate-in fade-in duration-300" onClick={() => setSelectedUser(null)}></div>
          <div className="bg-white rounded-[48px] w-full max-w-3xl shadow-2xl relative z-10 animate-in zoom-in-95 duration-200 overflow-hidden">
            
            {/* Cabeçalho do Perfil (Glassmorphism) */}
            <div className="relative h-48 bg-emerald-900 overflow-hidden">
               <img src={selectedUser.img} className="absolute inset-0 w-full h-full object-cover opacity-20 blur-xl scale-150" alt="Back" />
               <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent"></div>
               <div className="absolute inset-0 p-10 flex items-center justify-between">
                  <div className="flex items-center gap-8">
                     <div className="w-24 h-24 rounded-[32px] overflow-hidden border-4 border-white shadow-2xl relative z-10">
                        <img src={selectedUser.img} className="w-full h-full object-cover" alt={selectedUser.name} />
                     </div>
                     <div className="z-10">
                        <h2 className="text-2xl font-black text-white drop-shadow-md">{selectedUser.name}</h2>
                        <p className="text-emerald-300 text-[10px] font-black uppercase tracking-[0.2em] mt-1">{selectedUser.role} • Nível {selectedUser.level}</p>
                        <span className="inline-block mt-3 px-3 py-1 bg-white/10 backdrop-blur-md rounded-lg text-[9px] font-bold text-white uppercase tracking-widest border border-white/10">Membro há {selectedUser.memberSince}</span>
                     </div>
                  </div>
                  <button onClick={() => setSelectedUser(null)} className="w-12 h-12 rounded-2xl bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-all z-10 border border-white/10">
                    <i className="fa-solid fa-xmark text-lg"></i>
                  </button>
               </div>
            </div>

            <div className="p-10 pt-4 grid grid-cols-1 md:grid-cols-2 gap-8">
               {/* Coluna de Estatísticas */}
               <div className="space-y-8">
                  <div className="grid grid-cols-2 gap-4">
                     <div className="bg-gray-50 p-6 rounded-[32px] border border-gray-100">
                        <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-1">Total Cursos</p>
                        <h4 className="text-2xl font-black text-gray-800">{selectedUser.totalCourses}</h4>
                     </div>
                     <div className="bg-emerald-50 p-6 rounded-[32px] border border-emerald-100">
                        <p className="text-[9px] font-black text-emerald-600 uppercase tracking-widest mb-1">Top 3 Pódios</p>
                        <h4 className="text-2xl font-black text-emerald-900">{selectedUser.top3Finishes}x</h4>
                     </div>
                  </div>

                  <div>
                    <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4 italic">Conquistas em Destaque</h4>
                    <div className="flex flex-wrap gap-3">
                       {selectedUser.achievements.map((ach, i) => (
                         <div key={i} className="flex items-center gap-2 px-4 py-2 bg-amber-50 text-amber-700 rounded-xl border border-amber-100 shadow-sm animate-in slide-in-from-left duration-300" style={{ animationDelay: `${i * 100}ms` }}>
                            <i className="fa-solid fa-trophy text-[10px]"></i>
                            <span className="text-[10px] font-black uppercase tracking-tight">{ach}</span>
                         </div>
                       ))}
                    </div>
                  </div>
               </div>

               {/* Coluna Social */}
               <div className="bg-gray-50/50 rounded-[40px] p-8 border border-gray-50">
                  <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-6 flex items-center gap-2">
                    <i className="fa-solid fa-comments text-emerald-500"></i> Últimos Comentários
                  </h4>
                  <div className="space-y-4">
                     {selectedUser.lastComments.map((comment, i) => (
                       <div key={i} className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm animate-in fade-in duration-500" style={{ animationDelay: `${i * 200}ms` }}>
                          <p className="text-xs text-gray-600 font-medium italic leading-relaxed">"{comment}"</p>
                       </div>
                     ))}
                     {selectedUser.lastComments.length === 0 && (
                       <p className="text-[10px] text-gray-300 font-bold italic text-center py-4">Nenhuma atividade recente.</p>
                     )}
                  </div>
                  
                  <button className="w-full mt-8 py-4 bg-white border border-gray-100 rounded-2xl text-[10px] font-black text-gray-400 uppercase tracking-widest hover:text-emerald-600 hover:border-emerald-100 transition-all flex items-center justify-center gap-2">
                    <i className="fa-solid fa-user-plus"></i> Seguir Colaborador
                  </button>
               </div>
            </div>
            
            <div className="px-10 py-8 bg-gray-50 border-t border-gray-100 flex justify-between items-center">
               <div className="flex items-center gap-3">
                  <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Eficiência Geral:</span>
                  <div className="w-32 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                     <div className="h-full bg-emerald-500" style={{ width: `${selectedUser.efficiency}%` }}></div>
                  </div>
                  <span className="text-[10px] font-black text-emerald-600">{selectedUser.efficiency}%</span>
               </div>
               <p className="text-[9px] font-bold text-gray-400 uppercase tracking-[0.2em]">ID: {selectedUser.id}</p>
            </div>
          </div>
        </div>
      )}

      {/* Em breve: Rankings de Unidades e Setores */}
      {activeTab !== 'Colaboradores' && (
        <div className="bg-white border border-[#EAECEF] rounded-[40px] p-20 text-center flex flex-col items-center">
            <div className="w-20 h-20 rounded-[32px] bg-gray-50 flex items-center justify-center text-gray-300 mb-8">
              <i className="fa-solid fa-hourglass-half text-3xl"></i>
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Processando Dados Corporativos</h3>
            <p className="text-sm text-gray-400 max-w-xs mx-auto">Estamos consolidando as métricas de {activeTab} para gerar o pódio dinâmico desta categoria.</p>
        </div>
      )}
    </div>
  );
};

export default RankingPage;
