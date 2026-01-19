
import React, { useState } from 'react';

interface LoginPageProps {
  onLogin: (email: string) => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLogin, theme, onToggleTheme }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    setTimeout(() => {
      onLogin(email);
      setIsLoading(false);
    }, 1200);
  };

  return (
    <div className="fixed inset-0 flex flex-col md:flex-row bg-white dark:bg-black overflow-hidden transition-colors duration-300">
      {/* LADO ESQUERDO */}
      <div className="hidden md:flex md:w-[45%] lg:w-[40%] bg-[#10B981] dark:bg-emerald-950 relative overflow-hidden flex-col justify-between p-16 lg:p-24 transition-colors duration-300 group">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>

        {/* Decorative Shapes */}
        <div className="absolute top-[-10%] right-[-10%] w-64 h-64 bg-emerald-400/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-80 h-80 bg-emerald-800/20 rounded-full blur-3xl"></div>
        
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-16">
             <div className="w-12 h-12 bg-white dark:bg-zinc-900 rounded-2xl flex items-center justify-center shadow-xl group-hover:scale-105 transition-transform">
               <img src="https://unimobin.com.br/favicon.ico" alt="U" className="w-6 h-6" />
             </div>
             <span className="text-white text-2xl font-black tracking-tighter uppercase">UniMobin</span>
          </div>

          <h1 className="text-4xl lg:text-5xl font-black text-white leading-tight mb-6 tracking-tighter">
            Universidade <br /> 
            <span className="text-emerald-950/40 dark:text-emerald-400/30">Corporativa de</span> <br /> 
            Mobilidade
          </h1>
          <p className="text-emerald-50 text-sm font-medium leading-relaxed max-w-sm">
            Potencialize o desenvolvimento da sua equipe com trilhas de aprendizado inteligentes e gamificadas.
          </p>
        </div>

        <div className="relative z-10 space-y-6">
          {[
            { text: 'Trilhas estratégicas', icon: 'fa-route' },
            { text: 'Gamificação real', icon: 'fa-trophy' },
            { text: 'Comunidade ativa', icon: 'fa-users' }
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-4 text-white animate-in slide-in-from-left duration-500 hover:translate-x-2 transition-transform cursor-default" style={{ animationDelay: `${i * 150}ms` }}>
               <div className="w-10 h-10 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center backdrop-blur-sm">
                 <i className={`fa-solid ${item.icon} text-sm`}></i>
               </div>
               <span className="text-sm font-bold tracking-wide">{item.text}</span>
            </div>
          ))}
        </div>
      </div>

      {/* LADO DIREITO */}
      <div className="flex-grow flex items-center justify-center p-8 sm:p-12 lg:p-24 bg-gray-50/30 dark:bg-black transition-colors duration-300 relative">
        <div className="w-full max-w-[420px] animate-in fade-in slide-in-from-bottom-8 duration-700">
          
          <div className="flex justify-between items-center mb-10">
             <div className="md:hidden flex items-center gap-2">
                <img src="https://unimobin.com.br/brand/logo.png" alt="UniMobin" className="h-8 dark:brightness-200" />
             </div>
             <button 
                onClick={onToggleTheme}
                className="w-10 h-10 flex items-center justify-center rounded-xl bg-white dark:bg-zinc-800 border border-gray-100 dark:border-zinc-700 text-gray-500 dark:text-zinc-400 hover:text-[#10B981] transition-all ml-auto shadow-sm"
              >
                <i className={`fa-solid ${theme === 'light' ? 'fa-moon' : 'fa-sun'}`}></i>
              </button>
          </div>

          <div className="mb-10 text-center md:text-left">
            <h2 className="text-3xl font-black text-gray-900 dark:text-white tracking-tight mb-2">Bem-vindo! 👋</h2>
            <p className="text-gray-400 dark:text-zinc-500 font-medium text-sm">Insira suas credenciais para acessar o portal.</p>
          </div>

          <button className="w-full flex items-center justify-center gap-3 bg-white dark:bg-zinc-800 border border-gray-200 dark:border-zinc-700 py-4 rounded-2xl font-bold text-xs text-gray-600 dark:text-zinc-300 mb-8 hover:bg-gray-50 dark:hover:bg-zinc-700 transition-all hover:border-gray-300 shadow-sm">
             <img src="https://www.svgrepo.com/show/475656/google-color.svg" className="w-5 h-5" alt="G" />
             Entrar com Google Workspace
          </button>
          
          <div className="relative flex py-2 items-center mb-8">
            <div className="flex-grow border-t border-gray-200 dark:border-zinc-800"></div>
            <span className="flex-shrink-0 mx-4 text-gray-300 dark:text-zinc-600 text-[10px] uppercase font-bold tracking-widest">Ou via email</span>
            <div className="flex-grow border-t border-gray-200 dark:border-zinc-800"></div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2 group">
              <label className="text-[10px] font-black text-gray-400 dark:text-zinc-500 uppercase tracking-widest ml-1 group-focus-within:text-[#10B981] transition-colors">E-mail Corporativo</label>
              <div className="relative">
                <input 
                  type="email" 
                  required
                  placeholder="seu@email.com" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-6 py-4 pl-12 bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-2xl outline-none focus:ring-4 focus:ring-emerald-100 dark:focus:ring-emerald-900/20 focus:border-[#10B981] transition-all text-sm font-medium dark:text-white"
                />
                <i className="fa-regular fa-envelope absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-[#10B981] transition-colors"></i>
              </div>
            </div>

            <div className="space-y-2 group">
              <label className="text-[10px] font-black text-gray-400 dark:text-zinc-500 uppercase tracking-widest ml-1 group-focus-within:text-[#10B981] transition-colors">Senha de Acesso</label>
              <div className="relative">
                <input 
                  type={showPassword ? "text" : "password"} 
                  required
                  placeholder="••••••••" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-6 py-4 pl-12 bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-2xl outline-none focus:ring-4 focus:ring-emerald-100 dark:focus:ring-emerald-900/20 focus:border-[#10B981] transition-all text-sm font-medium dark:text-white"
                />
                <i className="fa-solid fa-lock absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-[#10B981] transition-colors"></i>
                <button 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-zinc-300 transition-colors"
                >
                  <i className={`fa-solid ${showPassword ? 'fa-eye-slash' : 'fa-eye'}`}></i>
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2">
              <label className="flex items-center gap-2 cursor-pointer group">
                <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-[#10B981] focus:ring-[#10B981] cursor-pointer" />
                <span className="text-xs font-bold text-gray-500 group-hover:text-gray-700 dark:text-zinc-500 dark:group-hover:text-zinc-400 transition-colors">Lembrar de mim</span>
              </label>
              <a href="#" className="text-xs font-bold text-[#10B981] hover:underline">Esqueceu a senha?</a>
            </div>

            <button 
              type="submit" 
              disabled={isLoading}
              className="w-full bg-[#10B981] hover:bg-emerald-600 text-white py-5 rounded-[20px] font-black text-xs uppercase tracking-[0.2em] shadow-xl shadow-emerald-100 dark:shadow-none transition-all active:scale-[0.98] disabled:opacity-70 mt-4 flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <>
                  <i className="fa-solid fa-circle-notch fa-spin"></i>
                  Aguarde...
                </>
              ) : 'Entrar na plataforma'}
            </button>
          </form>

          <p className="mt-10 text-center text-xs text-gray-400 dark:text-zinc-600 font-medium">
            &copy; 2026 UniMobin. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
