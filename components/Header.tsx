
import React, { useState } from 'react';
import { Page, Notification } from '../types';

interface HeaderProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
  notifications: Notification[];
  onMarkAsRead: () => void;
  onLogout: () => void;
  onOpenSidebar: () => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

const Header: React.FC<HeaderProps> = ({ 
  currentPage, 
  onNavigate, 
  notifications, 
  onMarkAsRead, 
  onLogout, 
  onOpenSidebar,
  theme,
  onToggleTheme
}) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);

  const menuItems = [
    { id: 'inicio', label: 'Início', icon: 'fa-house' },
    { id: 'trilhas', label: 'Trilhas', icon: 'fa-route' },
    { id: 'comunidade', label: 'Comunidade', icon: 'fa-comments' },
    { id: 'ranking', label: 'Ranking', icon: 'fa-trophy' },
    { id: 'configuracoes', label: 'Configurações', icon: 'fa-sliders' },
  ];

  const isActive = (id: string) => {
    if (id === 'inicio' && (currentPage === 'home' || currentPage === 'inicio')) return true;
    return currentPage === id;
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <header className="fixed top-0 left-0 right-0 h-16 bg-white/80 dark:bg-black/80 backdrop-blur-md border-b border-[#EAECEF] dark:border-zinc-800 z-[60] transition-colors duration-300">
      <div className="max-w-[1280px] mx-auto h-full flex items-center justify-between px-4 sm:px-6">
        <div className="flex items-center gap-2 sm:gap-4">
          <button 
            onClick={onOpenSidebar}
            className="lg:hidden w-10 h-10 flex items-center justify-center text-gray-500 dark:text-zinc-400 hover:text-[#10B981] hover:bg-emerald-50 dark:hover:bg-zinc-800 rounded-xl transition-all"
          >
            <i className="fa-solid fa-bars-staggered text-lg"></i>
          </button>
          <div 
            className="flex items-center cursor-pointer select-none group"
            onClick={() => onNavigate('inicio')}
          >
            <img src="https://unimobin.com.br/brand/logo.png" alt="UniMobin" className="h-6 sm:h-8 transition-transform group-hover:scale-105 dark:brightness-200" />
          </div>
        </div>

        <nav className="hidden lg:flex items-center gap-1 h-full">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id as Page)}
              className={`flex items-center gap-2 h-10 px-4 rounded-xl transition-all font-semibold text-xs uppercase tracking-wider ${
                isActive(item.id)
                ? 'bg-emerald-50 dark:bg-emerald-900/20 text-[#10B981]' 
                : 'text-gray-500 dark:text-zinc-400 hover:text-[#10B981] hover:bg-emerald-50/50 dark:hover:bg-zinc-800'
              }`}
            >
              <i className={`fa-solid ${item.icon} text-[14px]`}></i>
              {item.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <button 
            onClick={onToggleTheme}
            className="w-10 h-10 flex items-center justify-center text-gray-400 hover:text-[#10B981] hover:bg-emerald-50 dark:hover:bg-zinc-800 rounded-xl transition-all"
            title={theme === 'light' ? 'Ativar modo escuro' : 'Ativar modo claro'}
          >
            <i className={`fa-solid ${theme === 'light' ? 'fa-moon' : 'fa-sun'} text-lg`}></i>
          </button>

          <div className="hidden md:flex items-center bg-gray-50 dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 rounded-xl px-3 py-1.5 focus-within:ring-2 ring-emerald-100 dark:ring-emerald-900 transition-all">
            <i className="fa-solid fa-magnifying-glass text-gray-400 text-[12px]"></i>
            <input type="text" placeholder="Buscar..." className="bg-transparent border-none outline-none text-xs px-2 w-24 lg:w-32 font-medium dark:text-white" />
          </div>

          <div className="relative">
            <button 
              onClick={() => { setNotifOpen(!notifOpen); onMarkAsRead(); }}
              className={`relative w-10 h-10 flex items-center justify-center rounded-xl transition-colors ${notifOpen ? 'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600' : 'text-gray-400 dark:text-zinc-500 hover:text-[#10B981]'}`}
            >
              <i className="fa-solid fa-bell text-lg"></i>
              {unreadCount > 0 && (
                <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white dark:border-black"></span>
              )}
            </button>

            {notifOpen && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setNotifOpen(false)}></div>
                <div className="absolute right-0 mt-3 w-[calc(100vw-32px)] sm:w-80 bg-white dark:bg-zinc-900 rounded-3xl shadow-2xl border border-gray-100 dark:border-zinc-800 z-20 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
                   <div className="p-5 border-b border-gray-50 dark:border-zinc-800 flex items-center justify-between">
                      <h4 className="text-sm font-black text-gray-800 dark:text-white">Notificações</h4>
                      <span className="text-[10px] font-black text-emerald-600 uppercase">Recentes</span>
                   </div>
                   <div className="max-h-[360px] overflow-y-auto custom-scrollbar">
                      {notifications.length === 0 ? (
                        <div className="p-10 text-center text-gray-400 italic text-xs">Nenhuma notificação por enquanto.</div>
                      ) : (
                        notifications.map(n => (
                          <div key={n.id} className={`p-5 border-b border-gray-50 dark:border-zinc-800 last:border-0 hover:bg-gray-50 dark:hover:bg-zinc-800 transition-colors ${!n.read ? 'bg-emerald-50/20 dark:bg-emerald-900/10' : ''}`}>
                             <div className="flex gap-4">
                                <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${n.type === 'moderation' ? 'bg-red-50 dark:bg-red-900/20 text-red-500' : 'bg-blue-50 dark:bg-blue-900/20 text-blue-500'}`}>
                                   <i className={`fa-solid ${n.type === 'moderation' ? 'fa-circle-exclamation' : 'fa-info-circle'} text-xs`}></i>
                                </div>
                                <div>
                                   <p className="text-xs font-black text-gray-800 dark:text-white mb-1">{n.title}</p>
                                   <p className="text-[11px] text-gray-500 dark:text-zinc-400 leading-relaxed font-medium">{n.message}</p>
                                   <span className="text-[9px] text-gray-300 dark:text-zinc-600 font-bold uppercase mt-2 block">{n.time}</span>
                                </div>
                             </div>
                          </div>
                        ))
                      )}
                   </div>
                </div>
              </>
            )}
          </div>

          <div className="relative">
            <button 
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="w-10 h-10 rounded-xl overflow-hidden border-2 border-emerald-100 dark:border-zinc-800 shadow-sm hover:scale-105 transition-all"
            >
              <img src="https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&q=80&w=100" className="w-full h-full object-cover" alt="User Profile" />
            </button>

            {dropdownOpen && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setDropdownOpen(false)}></div>
                <div className="absolute right-0 mt-3 w-64 bg-white dark:bg-zinc-900 rounded-2xl shadow-xl border border-gray-100 dark:border-zinc-800 z-20 py-2 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
                  <div className="px-5 py-4 border-b border-gray-50 dark:border-zinc-800 mb-1 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl overflow-hidden shrink-0 border border-emerald-100 dark:border-zinc-700">
                      <img src="https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&q=80&w=100" className="w-full h-full object-cover" alt="João Paulo" />
                    </div>
                    <div>
                      <p className="font-bold text-[#1E293B] dark:text-white text-sm leading-none">João Paulo Silva</p>
                      <p className="text-[10px] text-[#10B981] font-bold uppercase tracking-widest mt-1">Administrador</p>
                    </div>
                  </div>
                  
                  <div className="py-1">
                    <button 
                      onClick={() => { onNavigate('perfil'); setDropdownOpen(false); }}
                      className="w-full flex items-center gap-3 px-5 py-2.5 text-xs font-semibold text-gray-600 dark:text-zinc-400 hover:bg-emerald-50 dark:hover:bg-zinc-800 hover:text-[#10B981] transition-colors"
                    >
                      <i className="fa-regular fa-circle-user text-sm"></i> Perfil
                    </button>
                    <button 
                      onClick={() => { onNavigate('seguranca'); setDropdownOpen(false); }}
                      className="w-full flex items-center gap-3 px-5 py-2.5 text-xs font-semibold text-gray-600 dark:text-zinc-400 hover:bg-emerald-50 dark:hover:bg-zinc-800 hover:text-[#10B981] transition-colors"
                    >
                      <i className="fa-solid fa-shield-halved text-sm"></i> Segurança
                    </button>
                  </div>
                  <div className="mt-1 pt-1 border-t border-gray-50 dark:border-zinc-800">
                    <button 
                      onClick={onLogout}
                      className="w-full flex items-center gap-3 px-5 py-3 text-xs font-bold text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                    >
                      <i className="fa-solid fa-power-off text-sm"></i> Sair
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
