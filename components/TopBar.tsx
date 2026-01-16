
import React, { useState, useEffect, useRef } from 'react';
import * as ReactRouterDOM from 'react-router-dom';
const { useNavigate } = ReactRouterDOM;
import { 
  Menu, Bell, Search, MapPin, Plus, User, 
  Settings, LogOut, ChevronDown, CheckCircle2, 
  AlertCircle, Info, ShieldAlert, X, FileBarChart,
  Globe, Terminal, Zap
} from 'lucide-react';
import { userService } from '../services/userService';
import { notificationService } from '../services/notificationService';
import { Notification, OperationUnit, UserRole } from '../types';

const UNITS: OperationUnit[] = [
  { id: 'pr01', name: 'Guarapuava', state: 'PR', code: 'PR-01' },
  { id: 'sc01', name: 'Joinville', state: 'SC', code: 'SC-01' },
  { id: 'sp01', name: 'Santos', state: 'SP', code: 'SP-01' },
];

const TopBar: React.FC<{ onOpenSidebar: () => void }> = ({ onOpenSidebar }) => {
  const navigate = useNavigate();
  const currentUser = userService.getCurrentUser();
  const [activeUnit, setActiveUnit] = useState(UNITS[0]);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showUnitMenu, setShowUnitMenu] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  
  const notifRef = useRef<HTMLDivElement>(null);
  const userRef = useRef<HTMLDivElement>(null);
  const unitRef = useRef<HTMLDivElement>(null);

  const refreshNotifications = () => {
    setNotifications(notificationService.getNotifications());
  };

  useEffect(() => {
    refreshNotifications();
    window.addEventListener('notificationsChanged', refreshNotifications);
    
    const handleClickOutside = (event: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(event.target as Node)) setShowNotifications(false);
      if (userRef.current && !userRef.current.contains(event.target as Node)) setShowUserMenu(false);
      if (unitRef.current && !unitRef.current.contains(event.target as Node)) setShowUnitMenu(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('notificationsChanged', refreshNotifications);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const unreadCount = notifications.filter(n => !n.read).length;

  const handleLogout = (e: React.MouseEvent) => {
    e.preventDefault();
    userService.logout();
  };

  const getNotifIcon = (type: string) => {
    switch (type) {
      case 'success': return <CheckCircle2 size={16} className="text-emerald-500" />;
      case 'danger': return <ShieldAlert size={16} className="text-brand-red" />;
      case 'warning': return <AlertCircle size={16} className="text-amber-500" />;
      default: return <Info size={16} className="text-blue-500" />;
    }
  };

  return (
    <header className="h-16 lg:h-20 bg-white/90 backdrop-blur-md border-b border-slate-100 flex items-center justify-between px-4 lg:px-8 sticky top-0 z-[60]">
      <div className="flex items-center gap-4 lg:gap-6">
        <button onClick={onOpenSidebar} className="lg:hidden p-2 text-slate-500 hover:bg-slate-100 rounded-xl transition-all">
          <Menu size={20} />
        </button>

        <div className="relative" ref={unitRef}>
          <button 
            onClick={() => setShowUnitMenu(!showUnitMenu)}
            className="flex items-center gap-3 px-3 lg:px-4 py-1.5 lg:py-2 rounded-2xl bg-slate-50 border border-slate-100 hover:border-brand-red/30 hover:bg-white transition-all shadow-sm"
          >
            <div className="w-7 h-7 lg:w-8 h-8 rounded-xl bg-brand-navy flex items-center justify-center text-brand-red shadow-sm">
              <MapPin size={14} />
            </div>
            <div className="text-left hidden xs:block">
              <p className="text-[9px] lg:text-[10px] font-black text-brand-navy uppercase tracking-tighter flex items-center gap-1">
                {activeUnit.name}
                <ChevronDown size={10} className={`transition-transform duration-300 ${showUnitMenu ? 'rotate-180' : ''}`} />
              </p>
              <p className="text-[7px] lg:text-[8px] font-bold text-slate-400 uppercase tracking-widest leading-none">{activeUnit.code}</p>
            </div>
          </button>

          {showUnitMenu && (
            <div className="absolute top-full left-0 mt-2 w-56 bg-white rounded-3xl shadow-gesla-hard border border-slate-100 overflow-hidden animate-in slide-in-from-top-2 duration-200 z-[70]">
              <div className="p-3 border-b border-slate-50 bg-slate-50/50">
                <span className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Selecione Unidade</span>
              </div>
              <div className="p-1.5 space-y-0.5">
                {UNITS.map(unit => (
                  <button
                    key={unit.id}
                    onClick={() => { setActiveUnit(unit); setShowUnitMenu(false); }}
                    className={`w-full flex items-center justify-between p-3 rounded-xl transition-all ${
                      activeUnit.id === unit.id ? 'bg-brand-navy text-white shadow-md' : 'hover:bg-slate-50 text-slate-600'
                    }`}
                  >
                    <span className="text-[10px] font-black uppercase tracking-tight">{unit.name}</span>
                    {activeUnit.id === unit.id && <Zap size={12} className="text-brand-red animate-pulse" />}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <div className={`hidden md:flex flex-1 max-w-sm lg:max-w-md mx-6 lg:mx-10 relative transition-all duration-300 ${searchFocused ? 'scale-[1.01]' : ''}`}>
        <Search className={`absolute left-4 top-1/2 -translate-y-1/2 transition-colors ${searchFocused ? 'text-brand-red' : 'text-slate-300'}`} size={16} />
        <input 
          type="text" 
          placeholder="Busca Global..." 
          onFocus={() => setSearchFocused(true)}
          onBlur={() => setSearchFocused(false)}
          className="w-full pl-12 pr-4 py-2.5 bg-slate-50 border border-slate-100 rounded-2xl text-[10px] font-black uppercase tracking-widest outline-none focus:bg-white focus:ring-4 focus:ring-brand-red/5 focus:border-brand-red transition-all"
        />
      </div>

      <div className="flex items-center gap-2 lg:gap-4">
        <div className="hidden sm:flex items-center gap-1 pr-4 border-r border-slate-100">
          <button onClick={() => navigate('/loads/new')} className="p-2.5 text-slate-400 hover:text-brand-red transition-all" title="Nova Carga"><Plus size={18} /></button>
          <button onClick={() => navigate('/')} className="p-2.5 text-slate-400 hover:text-indigo-600 transition-all" title="BI"><FileBarChart size={18} /></button>
        </div>

        <div className="flex items-center gap-3 lg:gap-4">
          <div className="relative" ref={notifRef}>
            <button 
              onClick={() => setShowNotifications(!showNotifications)}
              className={`p-2.5 lg:p-3 rounded-xl relative transition-all ${
                showNotifications ? 'bg-brand-red text-white shadow-glow-red' : 'text-slate-400 hover:bg-slate-50'
              }`}
            >
              <Bell size={20} className={unreadCount > 0 ? 'animate-swing origin-top' : ''} />
              {unreadCount > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 bg-brand-red border-2 border-white rounded-full text-[8px] font-black text-white flex items-center justify-center shadow-sm">
                  {unreadCount}
                </span>
              )}
            </button>

            {showNotifications && (
              <div className="absolute top-full right-0 mt-3 w-[320px] lg:w-[380px] bg-white rounded-3xl shadow-gesla-hard border border-slate-100 overflow-hidden animate-in zoom-in duration-200 z-[70]">
                <div className="p-6 bg-brand-navy text-white flex justify-between items-center">
                  <h4 className="text-[10px] font-black uppercase tracking-widest">Notificações</h4>
                  <button onClick={() => notificationService.markAllAsRead()} className="text-[8px] font-black uppercase text-brand-red hover:text-white transition-colors">Limpar</button>
                </div>
                <div className="max-h-[350px] overflow-y-auto p-2 space-y-1">
                  {notifications.length > 0 ? notifications.map(notif => (
                    <div 
                      key={notif.id} 
                      onClick={() => notificationService.markAsRead(notif.id)}
                      className={`flex items-start gap-3 p-4 rounded-2xl transition-all cursor-pointer ${notif.read ? 'opacity-50' : 'bg-slate-50 hover:bg-white border border-transparent hover:border-brand-red/10'}`}
                    >
                      <div className="shrink-0 mt-1">{getNotifIcon(notif.type)}</div>
                      <div className="min-w-0">
                        <p className="text-[10px] font-black text-brand-navy uppercase truncate">{notif.title}</p>
                        <p className="text-[9px] font-bold text-slate-500 uppercase leading-tight line-clamp-2">{notif.description}</p>
                        <span className="text-[7px] font-black text-slate-300 uppercase mt-1 block">{notif.time}</span>
                      </div>
                    </div>
                  )) : (
                    <div className="py-12 text-center opacity-30">
                      <Bell size={24} className="mx-auto mb-2" />
                      <p className="text-[9px] font-black uppercase">Sem alertas</p>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          <div className="relative" ref={userRef}>
            <button 
              onClick={() => setShowUserMenu(!showUserMenu)}
              className={`flex items-center gap-3 p-1 rounded-2xl transition-all ${
                showUserMenu ? 'bg-brand-navy text-white' : 'hover:bg-slate-50'
              }`}
            >
              <div className="text-right hidden sm:block pl-2">
                <p className={`text-[10px] font-black uppercase tracking-tighter leading-none mb-0.5 ${showUserMenu ? 'text-white' : 'text-brand-navy'}`}>
                  {currentUser?.name?.split(' ')[0]}
                </p>
                <p className="text-[7px] font-bold text-slate-400 uppercase tracking-widest leading-none">{currentUser?.role}</p>
              </div>
              <div className={`w-8 h-8 lg:w-9 h-9 rounded-xl flex items-center justify-center font-black text-xs text-white shadow-sm ${
                currentUser?.role === UserRole.ADMIN ? 'bg-brand-red' : 'bg-indigo-600'
              }`}>
                {currentUser?.name?.charAt(0)}
              </div>
            </button>

            {showUserMenu && (
              <div className="absolute top-full right-0 mt-3 w-64 bg-white rounded-3xl shadow-gesla-hard border border-slate-100 overflow-hidden animate-in slide-in-from-top-2 duration-200 z-[70]">
                <div className="p-6 border-b border-slate-50 text-center">
                   <div className="w-16 h-16 rounded-2xl bg-brand-navy flex items-center justify-center text-white text-xl font-black mx-auto mb-3 shadow-lg">
                      {currentUser?.name?.charAt(0)}
                   </div>
                   <h5 className="text-[12px] font-black text-brand-navy uppercase">{currentUser?.name}</h5>
                   <p className="text-[8px] font-bold text-slate-400 uppercase mt-0.5">{currentUser?.email}</p>
                </div>
                <div className="p-2 space-y-0.5">
                  <button onClick={() => { navigate('/settings'); setShowUserMenu(false); }} className="w-full flex items-center gap-3 p-3 rounded-xl text-slate-600 hover:bg-slate-50 transition-all">
                    <Settings size={16} />
                    <span className="text-[9px] font-black uppercase tracking-widest">Configurações</span>
                  </button>
                  <button onClick={handleLogout} className="w-full flex items-center gap-3 p-3 rounded-xl text-brand-red hover:bg-brand-red hover:text-white transition-all">
                    <LogOut size={16} />
                    <span className="text-[9px] font-black uppercase tracking-widest">Sair do Terminal</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default TopBar;
