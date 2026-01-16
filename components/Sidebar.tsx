
import React from 'react';
import * as ReactRouterDOM from 'react-router-dom';
const { Link, useLocation } = ReactRouterDOM;
import { 
  LogOut, 
  ChevronRight, 
  ShieldCheck, 
  LayoutDashboard, 
  Truck, 
  Settings, 
  Users, 
  Package, 
  Building2, 
  Briefcase,
  Zap,
  Activity,
  Command,
  ArrowRight
} from 'lucide-react';
import { NAVIGATION_GROUPS } from '../constants';
import { userService } from '../services/userService';
import { UserRole } from '../types';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
  const location = useLocation();
  const currentUser = userService.getCurrentUser();
  const isAdmin = currentUser.role === UserRole.ADMIN;

  const handleLogout = (e: React.MouseEvent) => {
    e.preventDefault();
    userService.logout();
  };

  return (
    <>
      {/* Overlay Mobile Glass */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-brand-navy/60 z-[60] lg:hidden backdrop-blur-sm transition-all duration-500" 
          onClick={onClose} 
        />
      )}
      
      <aside className={`fixed left-0 top-0 h-screen w-[280px] sidebar-bg text-white flex flex-col z-[70] transition-all duration-700 cubic-bezier(0.16, 1, 0.3, 1) lg:translate-x-0 ${isOpen ? 'translate-x-0' : '-translate-x-full'} border-r border-white/5 shadow-gesla-hard`}>
        
        {/* BRANDING SECTION - GESLA ELITE */}
        <div className="pt-12 pb-10 px-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-brand-red/10 blur-3xl -mr-16 -mt-16 rounded-full pointer-events-none"></div>
          
          <Link to="/" onClick={onClose} className="block group brand-sweep">
            <div className="flex flex-col items-start gap-0.5">
              <div className="flex items-center gap-2">
                <span className="text-4xl font-black tracking-[-0.08em] text-white leading-none group-hover:text-brand-red transition-colors duration-500">
                  GESLA
                </span>
                <div className="w-1.5 h-1.5 rounded-full bg-brand-red animate-pulse shadow-glow-red"></div>
              </div>
              <span className="text-[8px] font-black text-slate-500 uppercase tracking-[0.45em] ml-1 mt-1 opacity-80">
                Logistics Intelligence
              </span>
            </div>
            
            <div className="h-[2px] w-8 bg-brand-red mt-5 transition-all duration-700 rounded-full shadow-glow-red group-hover:w-16"></div>
          </Link>
        </div>
        
        {/* NAVIGATION SYSTEM */}
        <nav className="flex-1 px-4 space-y-10 overflow-y-auto scrollbar-none pb-12 pt-2">
          {NAVIGATION_GROUPS.map((group, groupIdx) => {
            if (group.label === 'Administração' && !isAdmin) return null;
            return (
              <div key={group.label} className="space-y-3 animate-slide-up" style={{ animationDelay: `${groupIdx * 0.15}s` }}>
                <div className="px-5 flex items-center justify-between opacity-40">
                  <span className="text-[9px] font-black text-slate-400 uppercase tracking-[0.4em]">
                    {group.label}
                  </span>
                  <div className="h-px flex-1 bg-white/5 ml-4"></div>
                </div>

                <div className="space-y-1.5">
                  {group.items.map((item) => {
                    const isActive = location.pathname === item.path || (item.path !== '/' && location.pathname.startsWith(item.path));
                    return (
                      <Link
                        key={item.name}
                        to={item.path}
                        onClick={() => onClose()}
                        className={`group relative flex items-center justify-between px-5 py-4 rounded-2xl transition-all duration-500 overflow-hidden ${
                          isActive 
                            ? 'nav-item-active text-white shadow-lg' 
                            : 'text-slate-400 hover:text-white hover:translate-x-1'
                        }`}
                      >
                        <div className="flex items-center gap-4 relative z-10 transition-transform duration-300">
                          <span className={`transition-all duration-500 ${
                            isActive 
                              ? 'text-brand-red scale-110' 
                              : 'opacity-40 group-hover:opacity-100 group-hover:text-brand-red group-hover:scale-110'
                          }`}>
                            {React.cloneElement(item.icon as React.ReactElement<any>, { size: 18 })}
                          </span>
                          <span className={`text-[11px] font-bold uppercase tracking-[0.15em] transition-all ${isActive ? 'font-black' : 'font-semibold'}`}>
                            {item.name}
                          </span>
                        </div>

                        {isActive && (
                          <div className="relative z-10">
                            <Zap size={10} className="text-brand-red animate-pulse" />
                          </div>
                        )}
                        
                        {/* Hover Shine Effect */}
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/[0.03] to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </nav>

        {/* EXECUTIVE USER PANEL */}
        <div className="p-6 space-y-4">
          <div className="glass-card p-6 rounded-[2.5rem] border border-white/5 group cursor-pointer hover:border-brand-red/30 transition-all duration-700 shadow-gesla-hard">
            <div className="flex items-center gap-4">
              <div className="relative">
                <div className="w-12 h-12 rounded-2xl bg-brand-navy border border-white/10 flex items-center justify-center font-black text-white text-lg shadow-xl group-hover:scale-105 group-hover:rotate-6 transition-all duration-500">
                  {currentUser?.name?.charAt(0)}
                </div>
                <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-500 border-4 border-[#050b1a] rounded-full animate-pulse"></div>
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between">
                  <p className="text-[11px] font-black text-white uppercase truncate tracking-tight group-hover:text-brand-red transition-colors">
                    {currentUser?.name}
                  </p>
                </div>
                <div className="flex items-center gap-2 mt-1 opacity-50 group-hover:opacity-100 transition-opacity">
                  <ShieldCheck size={12} className="text-brand-red" />
                  <p className="text-[9px] text-slate-400 font-bold uppercase tracking-[0.1em]">
                    {currentUser?.role?.toUpperCase()}
                  </p>
                </div>
              </div>
            </div>
          </div>
          
          <button 
            onClick={handleLogout} 
            className="w-full flex items-center justify-between px-8 py-5 bg-white/5 border border-white/5 rounded-2xl text-[10px] font-black uppercase tracking-[0.3em] transition-all text-slate-500 hover:text-brand-red hover:bg-brand-red/5 group"
          >
            <div className="flex items-center gap-4">
              <LogOut size={16} className="group-hover:-translate-x-1 transition-transform" /> 
              <span>Encerrar Sessão</span>
            </div>
            <ArrowRight size={14} className="opacity-0 group-hover:opacity-100 translate-x-[-10px] group-hover:translate-x-0 transition-all" />
          </button>

          <div className="flex flex-col items-center gap-1 opacity-20 py-2">
            <p className="text-[7px] font-black text-slate-400 uppercase tracking-[0.6em]">
              LogiControl Enterprise
            </p>
            <p className="text-[6px] font-bold text-slate-600 uppercase tracking-widest">
              v2.6.0 Build 2025 • PR
            </p>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
