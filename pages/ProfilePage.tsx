
import React, { useState } from 'react';

interface ProfilePageProps {
  savedIds: string[];
  onToggleSave: (id: string) => void;
}

const ProfilePage: React.FC<ProfilePageProps> = ({ savedIds, onToggleSave }) => {
  const [activeProfileTab, setActiveProfileTab] = useState<'perfil' | 'salvos'>('perfil');

  const allAvailableContent = [
    { id: 'c1', title: 'Primeiros Socorros no Trânsito', type: 'Curso', progress: 80, img: 'https://images.unsplash.com/photo-1516550893923-42d28e5677af?auto=format&fit=crop&q=80&w=400' },
    { id: 'c2', title: 'Ética e Atendimento ao Cliente', type: 'Curso', progress: 30, img: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&q=80&w=400' },
    { id: 't1', title: 'Direção Defensiva & Segurança', type: 'Trilha', progress: 45, img: 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&q=80&w=400' },
    { id: 't2', title: 'Logística de Pátio Avançada', type: 'Trilha', progress: 0, img: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=400' },
    { id: 't3', title: 'Liderança e Gestão', type: 'Trilha', progress: 15, img: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=400' },
  ];

  const savedItems = allAvailableContent.filter(item => savedIds.includes(item.id));

  const stats = [
    { label: 'Pontos Totais', val: '2.340', icon: 'fa-star', color: 'amber' },
    { label: 'Cursos Concluídos', val: '12', icon: 'fa-check-circle', color: 'emerald' },
    { label: 'Horas Acadêmicas', val: '24h', icon: 'fa-clock', color: 'blue' },
  ];

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20">
      <div className="flex bg-white p-1 rounded-2xl border border-[#EAECEF] w-fit mb-10 shadow-sm">
        <button 
          onClick={() => setActiveProfileTab('perfil')}
          className={`px-8 py-2.5 rounded-xl text-xs font-bold transition-all ${activeProfileTab === 'perfil' ? 'bg-[#10B981] text-white shadow-md' : 'text-gray-400 hover:text-gray-600'}`}
        >
          Resumo da Performance
        </button>
        <button 
          onClick={() => setActiveProfileTab('salvos')}
          className={`px-8 py-2.5 rounded-xl text-xs font-bold transition-all ${activeProfileTab === 'salvos' ? 'bg-[#10B981] text-white shadow-md' : 'text-gray-400 hover:text-gray-600'}`}
        >
          Meus Salvos ({savedItems.length})
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-4 flex flex-col gap-8">
          <div className="bg-white rounded-[40px] border border-[#EAECEF] p-10 flex flex-col items-center text-center shadow-sm">
            <div className="relative mb-6">
              <div className="w-32 h-32 rounded-[40px] overflow-hidden bg-emerald-50 border-8 border-gray-50 flex items-center justify-center shadow-xl">
                <img src="https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&q=80&w=200" className="w-full h-full object-cover" alt="João Paulo" />
              </div>
              <div className="absolute -bottom-2 -right-2 w-12 h-12 bg-amber-400 rounded-2xl flex items-center justify-center text-white border-4 border-white shadow-lg animate-pulse">
                 <i className="fa-solid fa-medal text-xl"></i>
              </div>
            </div>
            <h1 className="text-xl font-black text-gray-800 mb-1">João Paulo Silva</h1>
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-8 italic">Administrador Master</p>
            <div className="w-full space-y-4 py-6 border-y border-gray-50 mb-8">
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="text-gray-400 uppercase tracking-tighter">Unidade</span>
                <span className="text-gray-800 font-black">Paraíba (TNPB)</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-[32px] border border-[#EAECEF] p-8 shadow-sm">
            <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-6 italic">Performance</h3>
            <div className="space-y-6">
               {stats.map((s, i) => (
                 <div key={i} className="flex items-center gap-4">
                    <div className={`w-11 h-11 rounded-2xl bg-${s.color}-50 flex items-center justify-center text-${s.color}-500 text-lg border border-${s.color}-100 shadow-sm`}>
                      <i className={`fa-solid ${s.icon}`}></i>
                    </div>
                    <div>
                       <p className="text-[10px] font-black text-gray-400 uppercase tracking-tight">{s.label}</p>
                       <p className="text-xl font-black text-gray-800 tabular-nums">{s.val}</p>
                    </div>
                 </div>
               ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-8 flex flex-col gap-10">
          {activeProfileTab === 'perfil' ? (
            <div className="bg-white rounded-[40px] border border-[#EAECEF] p-12 shadow-sm animate-in fade-in slide-in-from-right-2">
              <h2 className="text-2xl font-black text-gray-800 tracking-tight mb-8">Cofre de Conquistas</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
                {['fa-award', 'fa-bolt', 'fa-fire', 'fa-crown', 'fa-star', 'fa-shield-heart'].map((icon, i) => (
                  <div key={i} className="flex flex-col items-center p-8 rounded-[32px] bg-emerald-50/20 border border-emerald-100/50 group hover:bg-emerald-50 transition-all cursor-pointer">
                    <div className="w-16 h-16 rounded-[20px] mb-4 flex items-center justify-center text-2xl bg-white text-[#10B981] shadow-md border border-emerald-100 group-hover:scale-110 group-hover:rotate-6 transition-transform">
                      <i className={`fa-solid ${icon}`}></i>
                    </div>
                    <h4 className="text-[10px] font-black text-gray-700 uppercase tracking-widest text-center">Conquista Elite #{i+1}</h4>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-[40px] border border-[#EAECEF] p-12 shadow-sm animate-in fade-in slide-in-from-left-2">
              <h2 className="text-2xl font-black text-gray-800 tracking-tight mb-2">Meus Salvos</h2>
              <p className="text-sm text-gray-400 font-medium mb-10 italic">Conteúdo salvo para acesso rápido.</p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {savedItems.map((item) => (
                  <div key={item.id} className="flex items-center gap-5 p-5 rounded-[28px] border border-gray-50 hover:bg-gray-50 transition-all group relative">
                     <div className="w-20 h-20 rounded-2xl overflow-hidden shrink-0 shadow-sm border border-gray-100">
                        <img src={item.img} className="w-full h-full object-cover" alt={item.title} />
                     </div>
                     <div className="flex-grow">
                        <span className={`text-[8px] font-black uppercase px-2.5 py-1 rounded-lg ${item.type === 'Trilha' ? 'bg-indigo-50 text-indigo-500' : 'bg-emerald-50 text-emerald-500'}`}>{item.type}</span>
                        <h4 className="text-sm font-black text-gray-800 line-clamp-1 mb-2 mt-1">{item.title}</h4>
                        <div className="w-full h-1 bg-gray-200 rounded-full overflow-hidden mb-1">
                           <div className="h-full bg-[#10B981]" style={{ width: `${item.progress}%` }}></div>
                        </div>
                        <span className="text-[9px] font-black text-[#10B981]">{item.progress}% concluído</span>
                     </div>
                     <button 
                      onClick={() => onToggleSave(item.id)}
                      className="p-3 text-[#10B981] hover:text-red-500 transition-colors bg-white rounded-xl shadow-sm border border-gray-100"
                      title="Remover"
                     >
                        <i className="fa-solid fa-bookmark text-xs"></i>
                     </button>
                  </div>
                ))}
                {savedItems.length === 0 && (
                  <div className="col-span-full py-16 text-center">
                    <i className="fa-regular fa-bookmark text-4xl text-gray-100 mb-4 block"></i>
                    <p className="text-gray-400 text-sm font-black italic uppercase tracking-widest">Nenhum conteúdo salvo.</p>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
