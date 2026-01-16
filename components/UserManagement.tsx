
import React, { useState, useEffect, useCallback } from 'react';
import { userService, UserExtended } from '../services/userService';
import { UserRole, User } from '../types';
import { 
  Users, 
  UserPlus, 
  Trash2, 
  ShieldCheck, 
  RefreshCw, 
  Edit3, 
  X,
  CheckCircle2,
  AlertTriangle,
  Fingerprint,
  Lock,
  ArrowRight,
  ShieldAlert,
  Settings,
  Truck,
  FileCheck,
  UserCheck,
  Mail,
  MoreVertical,
  Briefcase,
  Activity,
  BadgeCheck,
  Zap,
  Shield,
  Save
} from 'lucide-react';

const UserManagement: React.FC = () => {
  const currentUser = userService.getCurrentUser();
  const isAdmin = currentUser.role === UserRole.ADMIN;
  
  const [team, setTeam] = useState<UserExtended[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<UserExtended | null>(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [userToDelete, setUserToDelete] = useState<UserExtended | null>(null);

  const [formData, setFormData] = useState<Partial<UserExtended>>({
    name: '',
    email: '',
    role: UserRole.OPERATOR,
    department: ''
  });

  const refreshList = useCallback(() => {
    setTeam(userService.getUsers());
  }, []);

  useEffect(() => {
    refreshList();
    const handleChanged = () => refreshList();
    window.addEventListener('userChanged', handleChanged);
    return () => window.removeEventListener('userChanged', handleChanged);
  }, [refreshList]);

  if (!isAdmin) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center text-center p-8 animate-in fade-in zoom-in duration-500">
        <div className="w-24 h-24 bg-brand-navy/10 rounded-[2.5rem] flex items-center justify-center text-brand-navy mb-8 border border-brand-navy/5 shadow-inner">
          <Lock size={40} className="animate-pulse" />
        </div>
        <h2 className="text-4xl font-black text-brand-navy uppercase tracking-tighter mb-4">Protocolo de Acesso Privado</h2>
        <p className="text-slate-400 font-bold text-[10px] uppercase tracking-[0.4em] max-w-sm leading-relaxed">
          O gerenciamento da rede operacional Gesla é restrito à diretoria de sistemas.
        </p>
        <button 
          onClick={() => window.location.hash = '#/'}
          className="mt-10 px-12 py-5 bg-brand-navy text-white rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-gesla-hard hover:bg-brand-red hover:-translate-y-1 transition-all active:scale-95"
        >
          Retornar ao Painel
        </button>
      </div>
    );
  }

  const handleOpenModal = (user: UserExtended | null = null) => {
    if (user) {
      setEditingUser(user);
      setFormData({ name: user.name, email: user.email, role: user.role, department: user.department });
    } else {
      setEditingUser(null);
      setFormData({ name: '', email: '', role: UserRole.OPERATOR, department: '' });
    }
    setIsModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingUser) {
      userService.updateUser(editingUser.id, formData);
    } else {
      userService.addUser(formData);
    }
    setIsModalOpen(false);
    refreshList();
  };

  const handleDelete = (e: React.MouseEvent, user: UserExtended) => {
    e.stopPropagation();
    e.preventDefault();
    if (user.id === currentUser.id) return;
    setUserToDelete(user);
    setIsDeleteModalOpen(true);
  };

  const confirmDelete = () => {
    if (userToDelete) {
      userService.deleteUser(userToDelete.id);
      setIsDeleteModalOpen(false);
      setUserToDelete(null);
      refreshList();
    }
  };

  const handleSimulate = (id: string) => {
    userService.setCurrentUser(id);
    window.location.reload();
  };

  const PermissionRow = ({ icon: Icon, label, allowed }: any) => (
    <div className={`flex items-center justify-between py-4 border-b border-white/5 last:border-none transition-opacity ${allowed ? 'opacity-100' : 'opacity-20'}`}>
      <div className="flex items-center gap-4">
        <div className={`p-2.5 rounded-xl ${allowed ? 'bg-brand-red/10 text-brand-red' : 'bg-slate-800 text-slate-500'}`}>
          <Icon size={16} />
        </div>
        <span className="text-[10px] font-black uppercase tracking-widest">{label}</span>
      </div>
      {allowed ? <BadgeCheck size={18} className="text-emerald-500" /> : <X size={16} className="text-slate-700" />}
    </div>
  );

  return (
    <div className="space-y-12 animate-fade-in pb-24">
      
      {/* HEADER MISSION CONTROL */}
      <div className="flex flex-col xl:flex-row justify-between items-start xl:items-center gap-10">
        <div className="space-y-3">
          <div className="flex items-center gap-3">
             <div className="w-2 h-2 rounded-full bg-brand-red animate-pulse shadow-glow-red"></div>
             <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em]">Gesla Personnel Command</span>
          </div>
          <h2 className="text-5xl font-black text-brand-navy tracking-tighter uppercase leading-none">
            Time de <span className="text-brand-red italic underline decoration-brand-red/10 underline-offset-8">Elite</span>
          </h2>
          <p className="text-slate-500 text-xs font-bold uppercase tracking-widest flex items-center gap-2">
            <ShieldCheck size={14} className="text-brand-red" /> Gestão de Credenciais e Níveis de Acesso
          </p>
        </div>

        <button 
          onClick={() => handleOpenModal()}
          className="bg-brand-red text-white px-12 py-5 rounded-[2rem] font-black shadow-glow-red hover:bg-brand-red-deep hover:translate-y-[-4px] active:scale-95 transition-all flex items-center gap-4 uppercase tracking-[0.2em] text-[10px] group"
        >
          <UserPlus size={20} className="group-hover:rotate-12 transition-transform" /> Homologar Colaborador
        </button>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-12">
        
        {/* TEAM CLEARANCE CARDS */}
        <div className="xl:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          {team.map((user, idx) => (
            <div 
              key={user.id} 
              className={`bg-white p-10 rounded-[3.5rem] border-2 transition-all duration-500 group relative overflow-hidden flex flex-col justify-between min-h-[300px] animate-slide-up ${
                user.id === currentUser.id ? 'border-brand-navy shadow-gesla-hard' : 'border-slate-100 hover:border-brand-red/20 hover:shadow-premium'
              }`}
              style={{ animationDelay: `${idx * 0.1}s` }}
            >
              <div className="relative z-10">
                <div className="flex justify-between items-start mb-8">
                  <div className={`w-16 h-16 rounded-[1.8rem] flex items-center justify-center font-black text-2xl transition-all duration-500 shadow-xl ${
                    user.id === currentUser.id ? 'bg-brand-navy text-white' : 'bg-slate-50 border border-slate-100 text-brand-navy group-hover:bg-brand-red group-hover:text-white group-hover:rotate-6'
                  }`}>
                    {user.name.charAt(0)}
                  </div>
                  
                  <div className="flex flex-col items-end gap-2">
                    <span className={`px-4 py-1.5 rounded-xl text-[9px] font-black uppercase tracking-widest border transition-all ${
                      user.role === UserRole.ADMIN ? 'bg-brand-navy text-white border-brand-navy' : 'bg-slate-50 text-slate-500 border-slate-100'
                    }`}>
                      {user.role}
                    </span>
                    <div className="flex items-center gap-2">
                       <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                       <span className="text-[8px] font-black text-slate-400 uppercase tracking-tighter">Visto: {user.lastActivity}</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-1">
                  <h4 className="font-black text-brand-navy uppercase text-lg tracking-tight truncate">{user.name}</h4>
                  <div className="flex items-center gap-2 text-brand-red font-black text-[9px] uppercase tracking-widest">
                    <Briefcase size={12} />
                    {user.department || 'Operações Gerais'}
                  </div>
                </div>

                <div className="mt-6 flex items-center gap-3 text-slate-400">
                  <Mail size={14} className="shrink-0" />
                  <p className="text-[11px] font-bold tracking-tight truncate font-data">{user.email}</p>
                </div>
              </div>

              <div className="mt-10 flex items-center justify-between pt-8 border-t border-slate-50 relative z-10">
                <div className="flex items-center gap-2">
                   <span className="text-[10px] font-black text-slate-300 font-data">#ID:{user.id.slice(0, 4)}</span>
                </div>
                
                <div className="flex gap-2 opacity-0 group-hover:opacity-100 translate-x-4 group-hover:translate-x-0 transition-all duration-500">
                  <button 
                    onClick={() => handleOpenModal(user)}
                    className="p-3 bg-white border border-slate-100 text-slate-400 hover:text-brand-navy hover:shadow-lg rounded-xl transition-all"
                    title="Ajustar Credenciais"
                  ><Edit3 size={18} /></button>
                  {user.id !== currentUser.id && (
                    <button 
                      onClick={(e) => handleDelete(e, user)}
                      className="p-3 bg-white border border-slate-100 text-slate-400 hover:text-brand-red hover:shadow-lg rounded-xl transition-all"
                      title="Revogar Acesso"
                    ><Trash2 size={18} /></button>
                  )}
                  <button className="p-3 bg-brand-navy text-white rounded-xl shadow-lg hover:bg-brand-red transition-all">
                    <Zap size={18} />
                  </button>
                </div>
              </div>

              {/* TACTICAL BACKGROUND GLOW */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-slate-50 rounded-full -mr-16 -mt-16 blur-2xl group-hover:bg-brand-red/5 transition-all duration-1000"></div>
            </div>
          ))}
        </div>

        {/* SECURITY DOSSIER SIDEBAR */}
        <div className="xl:col-span-4 space-y-10 h-fit sticky top-28">
          
          {/* PRIVILEGE RADAR */}
          <div className="bg-brand-navy p-12 rounded-[4rem] shadow-gesla-hard text-white relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-64 h-64 bg-brand-red/10 rounded-full -mr-32 -mt-32 blur-[100px] group-hover:scale-150 transition-transform duration-[3000ms]"></div>
            
            <div className="relative z-10">
              <div className="flex items-center gap-4 mb-12">
                <div className="w-12 h-12 bg-brand-red text-white rounded-[1.2rem] flex items-center justify-center shadow-glow-red">
                  <Shield size={24} />
                </div>
                <div>
                  <h4 className="text-[11px] font-black uppercase tracking-[0.4em]">Matriz de Autoridade</h4>
                  <p className="text-[9px] font-bold text-slate-500 uppercase">Hierarquia LogiControl Pro</p>
                </div>
              </div>
              
              <div className="space-y-12">
                <div className="space-y-4">
                  <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest flex items-center gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-red"></span> Nível Operacional
                  </p>
                  <PermissionRow icon={Truck} label="Fluxo Logístico" allowed={true} />
                  <PermissionRow icon={FileCheck} label="DIFAL & Faturamento" allowed={true} />
                </div>

                <div className="space-y-4 pt-10 border-t border-white/5">
                  <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest flex items-center gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span> Nível Administrativo
                  </p>
                  <PermissionRow icon={Fingerprint} label="Controle de Equipe" allowed={currentUser.role === UserRole.ADMIN} />
                  <PermissionRow icon={Settings} label="Configurações Core" allowed={currentUser.role === UserRole.ADMIN} />
                </div>
              </div>
            </div>
          </div>

          {/* SIMULATE HUD */}
          <div className="bg-white p-10 rounded-[3.5rem] border border-slate-100 shadow-premium">
            <div className="flex items-center gap-4 mb-10">
              <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center text-brand-red"><RefreshCw size={20} className="animate-spin-slow" /></div>
              <h4 className="text-[10px] font-black text-brand-navy uppercase tracking-[0.3em]">Auditar Contexto</h4>
            </div>
            <div className="space-y-3">
              {team.map(u => (
                <button
                  key={u.id}
                  onClick={() => handleSimulate(u.id)}
                  className={`w-full flex items-center justify-between px-6 py-5 rounded-2xl border transition-all text-left group ${
                    u.id === currentUser.id 
                    ? 'bg-brand-navy border-brand-navy text-white shadow-xl scale-[1.02]' 
                    : 'bg-slate-50 border-slate-100 text-slate-500 hover:border-brand-red/30 hover:bg-white hover:text-brand-navy'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-2.5 h-2.5 rounded-full ${u.id === currentUser.id ? 'bg-brand-red animate-pulse shadow-glow-red' : 'bg-slate-200 group-hover:bg-brand-red'}`}></div>
                    <span className="text-[10px] font-black uppercase tracking-tight">{u.name}</span>
                  </div>
                  <ArrowRight size={16} className={`transition-transform group-hover:translate-x-1 ${u.id === currentUser.id ? 'text-brand-red' : 'text-slate-200 group-hover:text-brand-red'}`} />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* MODAL DE HOMOLOGAÇÃO PRECISE */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-brand-navy/95 backdrop-blur-2xl flex items-center justify-center z-[100] p-6 animate-in fade-in duration-300">
          <div className="bg-white w-full max-w-xl rounded-[4rem] shadow-gesla-hard border border-white/20 overflow-hidden animate-in zoom-in duration-500">
            <div className="p-12 pb-6 flex justify-between items-center bg-slate-50/50">
              <div className="flex items-center gap-6">
                <div className="w-16 h-16 bg-brand-navy text-white rounded-[1.8rem] flex items-center justify-center shadow-2xl relative overflow-hidden group">
                  <div className="absolute inset-0 bg-brand-red translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
                  <UserPlus size={32} className="relative z-10" />
                </div>
                <div>
                  <h3 className="text-3xl font-black text-brand-navy uppercase tracking-tighter leading-none">
                    {editingUser ? 'Ajustar Cadastro' : 'Nova Homologação'}
                  </h3>
                  <p className="text-[10px] font-black text-brand-red uppercase tracking-[0.4em] mt-2">Protocolo de Identidade Gesla</p>
                </div>
              </div>
              <button onClick={() => setIsModalOpen(false)} className="p-5 text-slate-400 hover:bg-white hover:text-brand-red rounded-full transition-all shadow-sm">
                <X size={32} />
              </button>
            </div>

            <form onSubmit={handleSave} className="p-12 pt-10 space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="md:col-span-2">
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3 ml-1">Nome Completo do Colaborador</label>
                  <input 
                    type="text" required
                    className="w-full px-8 py-5 bg-slate-50 border border-slate-200 rounded-[1.8rem] focus:ring-8 focus:ring-brand-red/5 focus:border-brand-red outline-none text-sm font-black text-brand-navy transition-all placeholder:text-slate-300"
                    placeholder="EX: JOÃO SILVEIRA OLIVEIRA"
                    value={formData.name}
                    onChange={e => setFormData({...formData, name: e.target.value.toUpperCase()})}
                  />
                </div>
                
                <div className="md:col-span-2">
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3 ml-1">E-mail Corporativo (@gesla)</label>
                  <div className="relative">
                    <Mail className="absolute left-6 top-1/2 -translate-y-1/2 text-brand-red" size={18} />
                    <input 
                      type="email" required
                      className="w-full px-8 pl-16 py-5 bg-slate-50 border border-slate-200 rounded-[1.8rem] focus:ring-8 focus:ring-brand-red/5 focus:border-brand-red outline-none text-sm font-black text-brand-navy transition-all placeholder:text-slate-300 lowercase"
                      placeholder="nome@geslaisolamentos.com.br"
                      value={formData.email}
                      onChange={e => setFormData({...formData, email: e.target.value})}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3 ml-1">Nível de Acesso</label>
                  <select 
                    className="w-full px-8 py-5 bg-slate-50 border border-slate-200 rounded-[1.8rem] focus:ring-8 focus:ring-brand-red/5 focus:border-brand-red outline-none text-[11px] font-black uppercase tracking-widest text-brand-navy appearance-none cursor-pointer"
                    value={formData.role}
                    onChange={e => setFormData({...formData, role: e.target.value as UserRole})}
                  >
                    {Object.values(UserRole).map(role => <option key={role} value={role}>{role.toUpperCase()}</option>)}
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3 ml-1">Departamento</label>
                  <input 
                    type="text" required
                    className="w-full px-8 py-5 bg-slate-50 border border-slate-200 rounded-[1.8rem] focus:ring-8 focus:ring-brand-red/5 focus:border-brand-red outline-none text-sm font-black text-brand-navy transition-all placeholder:text-slate-300"
                    placeholder="EX: LOGÍSTICA"
                    value={formData.department}
                    onChange={e => setFormData({...formData, department: e.target.value.toUpperCase()})}
                  />
                </div>
              </div>

              <div className="pt-10 flex gap-6">
                <button 
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 py-5 rounded-2xl font-black text-slate-400 hover:bg-slate-50 transition-all uppercase text-[10px] tracking-widest"
                >
                  Descartar
                </button>
                <button type="submit" className="flex-2 bg-brand-navy text-white px-12 py-5 rounded-[1.8rem] font-black shadow-gesla-hard hover:bg-brand-red hover:translate-y-[-4px] transition-all uppercase text-[10px] tracking-[0.2em] flex items-center justify-center gap-4 group">
                  <Save size={20} className="group-hover:animate-bounce" />
                  {editingUser ? 'Atualizar Credenciais' : 'Homologar Colaborador'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* CONFIRM DELETE MODAL */}
      {isDeleteModalOpen && userToDelete && (
        <div className="fixed inset-0 bg-brand-navy/98 backdrop-blur-3xl flex items-center justify-center z-[120] p-6 animate-in fade-in duration-300">
          <div className="bg-white w-full max-w-sm rounded-[4rem] shadow-gesla-hard overflow-hidden animate-in zoom-in duration-500 border border-white/20">
            <div className="p-12 text-center">
               <div className="w-24 h-24 bg-brand-red/10 rounded-[2.5rem] flex items-center justify-center text-brand-red mx-auto mb-10 shadow-glow-red border border-brand-red/10">
                 <ShieldAlert size={48} className="animate-pulse" />
               </div>
               <h3 className="text-3xl font-black text-brand-navy uppercase tracking-tighter leading-none mb-4">Revogar Acesso?</h3>
               <p className="text-slate-500 text-[10px] font-bold leading-relaxed uppercase tracking-[0.2em] px-6">
                O colaborador <span className="text-brand-red font-black">{userToDelete.name}</span> perderá acesso imediato a todo o ecossistema Gesla.
              </p>
            </div>
            <div className="p-12 pt-0 flex flex-col gap-4">
              <button onClick={confirmDelete} className="w-full bg-brand-red text-white py-5 rounded-[1.5rem] font-black uppercase text-[10px] tracking-[0.2em] hover:bg-red-700 transition-all shadow-xl shadow-red-900/20 active:scale-95">Confirmar Revogação</button>
              <button onClick={() => setIsDeleteModalOpen(false)} className="w-full py-5 rounded-[1.5rem] font-black text-slate-400 uppercase text-[10px] tracking-widest hover:bg-slate-50 transition-all">Manter Ativo</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserManagement;
