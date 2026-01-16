
import React, { useState } from 'react';
import { userService } from '../services/userService';
import { Lock, User, ShieldCheck, ArrowRight, Loader2, AlertCircle, CheckCircle2, Fingerprint, Zap } from 'lucide-react';
import Logo from './Logo';

const Login: React.FC = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    // Simulação de autenticação em rede privada Gesla
    setTimeout(() => {
      const user = userService.login(username, password);
      if (!user) {
        setError('ACESSO BLOQUEADO. CREDENCIAIS NÃO RECONHECIDAS PELA REDE.');
        setLoading(false);
      } else {
        setSuccess(true);
      }
    }, 2200);
  };

  return (
    <div className="min-h-screen login-gradient-bg flex items-center justify-center p-6 relative overflow-hidden">
      
      {/* CINEMATIC BACKGROUND ELEMENTS */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        {/* Orbs orbitais de luxo */}
        <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-brand-red/10 rounded-full blur-[120px] animate-pulse-soft"></div>
        <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-indigo-600/10 rounded-full blur-[120px] animate-pulse-soft" style={{ animationDelay: '3s' }}></div>
        
        {/* Linhas de grade técnica sutis */}
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
        
        {/* Scanline animada */}
        <div className="absolute inset-0 w-full h-[2px] bg-gradient-to-r from-transparent via-brand-red/20 to-transparent animate-scanline"></div>
      </div>
      
      <div className="w-full max-w-[500px] relative z-10 animate-fade-in-up">
        
        <div className="flex flex-col items-center mb-16 transform transition-all duration-1000 animate-float">
          <Logo white size={240} className="drop-shadow-[0_0_30px_rgba(225,29,72,0.3)]" />
          <div className="mt-6 flex items-center gap-4 opacity-40">
            <div className="h-[1px] w-12 bg-white"></div>
            <span className="text-[9px] font-black text-white uppercase tracking-[0.8em] whitespace-nowrap">
              Secure Terminal Access
            </span>
            <div className="h-[1px] w-12 bg-white"></div>
          </div>
        </div>

        <div className="bg-slate-900/30 backdrop-blur-[40px] border border-white/10 rounded-[4rem] p-12 lg:p-16 shadow-gesla-hard relative overflow-hidden group">
          
          {/* Decorative Corner Elements */}
          <div className="absolute top-0 left-0 w-24 h-24 border-t-2 border-l-2 border-brand-red/20 rounded-tl-[4rem] pointer-events-none transition-all group-hover:border-brand-red/50"></div>
          <div className="absolute bottom-0 right-0 w-24 h-24 border-b-2 border-r-2 border-white/5 rounded-br-[4rem] pointer-events-none transition-all group-hover:border-white/20"></div>

          <form onSubmit={handleSubmit} className="space-y-10 relative z-10">
            <div className="space-y-8">
              
              {/* INPUT IDENTIFICAÇÃO COM FLOATING LABEL SEM BUG */}
              <div className="floating-label-group relative">
                <div className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-500 transition-all duration-500 z-10">
                  <User size={20} className={username ? 'text-brand-red scale-110' : ''} />
                </div>
                <input 
                  type="text" 
                  placeholder=" "
                  required
                  autoFocus
                  className="w-full bg-slate-950/40 border border-white/5 rounded-2xl pl-16 pr-6 py-6 text-white text-sm font-black tracking-widest uppercase focus:outline-none focus:ring-4 focus:ring-brand-red/10 focus:border-brand-red transition-all duration-500 peer placeholder-transparent"
                  value={username}
                  onChange={e => setUsername(e.target.value)}
                  disabled={loading || success}
                />
                <label className="absolute left-16 top-1/2 -translate-y-1/2 text-slate-500 text-[10px] font-black uppercase tracking-[0.3em] transition-all duration-500 pointer-events-none z-10 origin-left">
                  Identificação do Operador
                </label>
                {/* Linha de foco neon */}
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-[2px] bg-brand-red transition-all duration-700 peer-focus:w-[90%] opacity-60"></div>
              </div>

              {/* INPUT CHAVE DE SEGURANÇA COM FLOATING LABEL SEM BUG */}
              <div className="floating-label-group relative">
                <div className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-500 transition-all duration-500 z-10">
                  <Lock size={20} className={password ? 'text-brand-red scale-110' : ''} />
                </div>
                <input 
                  type="password" 
                  placeholder=" "
                  required
                  className="w-full bg-slate-950/40 border border-white/5 rounded-2xl pl-16 pr-6 py-6 text-white text-sm font-black tracking-widest uppercase focus:outline-none focus:ring-4 focus:ring-brand-red/10 focus:border-brand-red transition-all duration-500 peer placeholder-transparent"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  disabled={loading || success}
                />
                <label className="absolute left-16 top-1/2 -translate-y-1/2 text-slate-500 text-[10px] font-black uppercase tracking-[0.3em] transition-all duration-500 pointer-events-none z-10 origin-left">
                  Chave de Segurança Gesla
                </label>
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-[2px] bg-brand-red transition-all duration-700 peer-focus:w-[90%] opacity-60"></div>
              </div>
            </div>

            {error && (
              <div className="flex items-center gap-4 bg-brand-red/10 border border-brand-red/20 p-5 rounded-2xl text-brand-red text-[11px] font-black uppercase animate-shake shadow-[0_10px_30px_rgba(225,29,72,0.15)]">
                <AlertCircle size={20} className="shrink-0" /> {error}
              </div>
            )}

            <button 
              type="submit"
              disabled={loading || success}
              className={`w-full py-6 rounded-[1.8rem] font-black uppercase text-xs tracking-[0.4em] transition-all duration-700 shadow-2xl group relative overflow-hidden ${
                success 
                  ? 'bg-emerald-500 text-white shadow-emerald-900/40' 
                  : 'bg-brand-red hover:bg-brand-red-deep text-white shadow-glow-red hover:translate-y-[-4px] active:scale-95'
              }`}
            >
              {loading ? (
                <div className="flex items-center justify-center gap-4">
                  <Loader2 size={24} className="animate-spin" />
                  <span>Sincronizando Rede...</span>
                </div>
              ) : success ? (
                <div className="flex items-center justify-center gap-4">
                  <Fingerprint size={24} className="animate-pulse" /> Acesso Autorizado
                </div>
              ) : (
                <div className="flex items-center justify-center gap-5">
                  <Zap size={20} fill="currentColor" className="group-hover:animate-pulse" />
                  Acessar Terminal
                  <ArrowRight size={20} className="group-hover:translate-x-3 transition-transform duration-500" />
                </div>
              )}
              
              {/* Shimmer premium effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-shine pointer-events-none"></div>
            </button>
          </form>

          <div className="mt-16 pt-10 border-t border-white/5 flex flex-col items-center gap-6">
            <div className="flex items-center gap-4 text-slate-400 group-hover:text-emerald-500 transition-colors duration-1000">
              <ShieldCheck size={20} className="animate-pulse-soft" /> 
              <span className="text-[10px] font-black uppercase tracking-[0.4em]">Ambiente Criptografado de Ponta a Ponta</span>
            </div>
            
            <div className="flex items-center gap-3">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></div>
              <p className="text-[8px] text-slate-600 font-bold uppercase tracking-[0.4em] text-center leading-relaxed">
                Gesla LogiControl Intelligence v2.6.0 <br/>
                Industrial Node: Guarapuava - PR / Brasil
              </p>
            </div>
          </div>
        </div>

        {/* Floating background branding */}
        <div className="mt-12 text-center opacity-10 flex flex-col items-center gap-4">
           <div className="flex gap-10">
             <div className="w-px h-20 bg-gradient-to-b from-transparent via-white to-transparent"></div>
             <div className="w-px h-20 bg-gradient-to-b from-transparent via-white to-transparent"></div>
           </div>
           <p className="text-[9px] font-black text-white uppercase tracking-[1.5em] ml-[1.5em]">Enterprise Edition</p>
        </div>
      </div>
    </div>
  );
};

export default Login;
