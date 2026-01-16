
import React, { useState, useEffect, useMemo } from 'react';
import { 
  Plus, 
  Search, 
  Phone, 
  Mail, 
  User, 
  Trash2, 
  Edit3, 
  X, 
  CheckCircle2, 
  ShieldCheck,
  MapPin,
  AlertCircle,
  Briefcase,
  Hash,
  ShieldAlert,
  ArrowUpRight,
  TrendingUp,
  Building2,
  Filter,
  Save
} from 'lucide-react';
import { clientService } from '../services/clientService';
import { Client, ClientType, UserRole } from '../types';
import { userService } from '../services/userService';

const ClientManagement: React.FC = () => {
  const [clients, setClients] = useState<Client[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<string>('all');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingClient, setEditingClient] = useState<Client | null>(null);
  
  const currentUser = userService.getCurrentUser();
  const isAdmin = currentUser.role === UserRole.ADMIN;

  const [formData, setFormData] = useState<Partial<Client>>({
    name: '',
    cnpj: '',
    contact: '',
    email: '',
    phone: '',
    type: ClientType.CONTRIBUTOR,
    address: ''
  });

  const refreshClients = () => {
    setClients(clientService.getClients());
  };

  useEffect(() => {
    refreshClients();
  }, []);

  const filteredClients = useMemo(() => {
    return clients.filter(c => {
      const matchesSearch = c.name.toLowerCase().includes(searchTerm.toLowerCase()) || c.cnpj.includes(searchTerm);
      const matchesType = filterType === 'all' || c.type === filterType;
      return matchesSearch && matchesType;
    });
  }, [clients, searchTerm, filterType]);

  const handleOpenModal = (client: Client | null = null) => {
    if (client) {
      setEditingClient(client);
      setFormData(client);
    } else {
      setEditingClient(null);
      setFormData({
        name: '',
        cnpj: '',
        contact: '',
        email: '',
        phone: '',
        type: ClientType.CONTRIBUTOR,
        address: ''
      });
    }
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    clientService.saveClient(formData);
    refreshClients();
    setIsModalOpen(false);
  };

  const handleDelete = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    e.preventDefault();
    if (window.confirm('Deseja remover este cliente? Esta ação é irreversível.')) {
      clientService.deleteClient(id);
      refreshClients();
    }
  };

  const inputClass = "w-full bg-slate-50 border border-slate-200 rounded-2xl px-6 py-4 text-sm font-bold focus:outline-none focus:ring-4 focus:ring-brand-red/5 focus:border-brand-red focus:bg-white transition-all text-brand-navy placeholder:text-slate-300";
  const labelClass = "block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2.5 ml-1";

  return (
    <div className="space-y-10 animate-fade-in pb-20">
      
      {/* HEADER TÁTICO GESLA */}
      <div className="flex flex-col xl:flex-row justify-between items-start xl:items-center gap-8">
        <div className="space-y-1">
          <div className="flex items-center gap-3">
             <div className="w-2 h-2 rounded-full bg-brand-red animate-pulse shadow-glow-red"></div>
             <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em]">Gesla Commercial Intelligence</span>
          </div>
          <h2 className="text-4xl font-black text-brand-navy tracking-tighter uppercase leading-none">
            Base de <span className="text-brand-red italic">Clientes</span>
          </h2>
          <p className="text-slate-500 text-xs font-bold uppercase tracking-widest flex items-center gap-2">
            <Briefcase size={14} className="text-brand-red" /> Gestão de Contatos e Parâmetros Fiscais
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 w-full xl:w-auto">
          <div className="flex bg-white p-2 rounded-[2rem] border border-slate-100 shadow-premium">
             {['all', ClientType.CONTRIBUTOR, ClientType.NON_CONTRIBUTOR].map((type) => (
               <button 
                key={type}
                onClick={() => setFilterType(type)}
                className={`px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all ${filterType === type ? 'bg-brand-navy text-white shadow-xl' : 'text-slate-400 hover:text-brand-navy hover:bg-slate-50'}`}
               >
                 {type === 'all' ? 'Ver Todos' : type}
               </button>
             ))}
          </div>

          {isAdmin && (
            <button 
              onClick={() => handleOpenModal()}
              className="bg-brand-red text-white px-10 py-5 rounded-[2rem] font-black shadow-glow-red hover:bg-brand-red-deep hover:translate-y-[-4px] active:scale-95 transition-all flex items-center justify-center gap-3 uppercase tracking-widest text-[10px] group"
            >
              <Plus size={20} className="group-hover:rotate-90 transition-transform" /> Novo Cadastro
            </button>
          )}
        </div>
      </div>

      {/* SEARCH ENGINE */}
      <div className="relative max-w-4xl group">
        <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-brand-red transition-colors" size={22} />
        <input 
          type="text" 
          placeholder="PESQUISAR CLIENTE POR NOME, CNPJ OU CIDADE..."
          className="w-full pl-16 pr-8 py-6 bg-white border border-slate-100 rounded-[3rem] shadow-premium focus:outline-none focus:ring-8 focus:ring-brand-red/5 focus:border-brand-red transition-all text-sm font-black uppercase tracking-widest text-brand-navy placeholder:text-slate-300"
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
        />
      </div>

      {/* CLIENT GRID DOSSIER */}
      <div className="grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-3 gap-8">
        {filteredClients.map((client, idx) => {
          const isNonContributor = client.type === ClientType.NON_CONTRIBUTOR;
          
          return (
            <div 
              key={client.id} 
              className={`bg-white rounded-[3.5rem] border-2 transition-all duration-500 p-10 group animate-slide-up flex flex-col h-full hover:shadow-gesla-hard relative overflow-hidden ${
                isNonContributor ? 'border-amber-100 hover:border-amber-400' : 'border-transparent hover:border-brand-navy/10'
              }`}
              style={{ animationDelay: `${idx * 0.05}s` }}
            >
              {/* Background Glow sutil */}
              <div className={`absolute top-0 right-0 w-32 h-32 blur-[80px] -mr-16 -mt-16 transition-opacity ${isNonContributor ? 'bg-amber-400/10 opacity-100' : 'bg-brand-navy/5 opacity-0 group-hover:opacity-100'}`}></div>

              <div className="flex justify-between items-start mb-8 relative z-10">
                <div className="flex items-center gap-5 min-w-0">
                  <div className={`w-16 h-16 rounded-[1.8rem] flex items-center justify-center transition-all duration-500 shrink-0 shadow-lg ${
                    isNonContributor ? 'bg-amber-500 text-white' : 'bg-brand-navy text-white group-hover:bg-brand-red group-hover:rotate-6'
                  }`}>
                    <Building2 size={32} />
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-black text-brand-navy uppercase text-sm leading-tight truncate mb-1.5" title={client.name}>
                      {client.name}
                    </h4>
                    <div className="flex items-center gap-2">
                      <Hash size={12} className="text-slate-300" />
                      <p className="text-[11px] font-black text-slate-400 uppercase tracking-tighter font-data">{client.cnpj}</p>
                    </div>
                  </div>
                </div>
                
                <div className={`px-4 py-1.5 rounded-xl text-[9px] font-black uppercase tracking-widest border transition-all ${
                  isNonContributor ? 'bg-amber-50 text-amber-600 border-amber-200' : 'bg-slate-50 text-slate-500 border-slate-100 group-hover:bg-brand-navy/5 group-hover:text-brand-navy'
                }`}>
                  {client.type}
                </div>
              </div>

              {/* DATA INTEL BOX */}
              <div className={`rounded-[2.5rem] p-8 space-y-5 flex-1 mb-8 relative z-10 border transition-all duration-500 ${
                isNonContributor ? 'bg-amber-50/30 border-amber-100' : 'bg-slate-50/50 border-slate-100/50 group-hover:bg-white group-hover:border-slate-100'
              }`}>
                <div className="flex items-center gap-4 text-[11px] font-bold text-slate-600">
                  <div className="w-8 h-8 bg-white rounded-xl shadow-sm flex items-center justify-center shrink-0 border border-slate-100"><User size={14} className="text-slate-400" /></div>
                  <span className="truncate uppercase">{client.contact}</span>
                </div>
                <div className="flex items-center gap-4 text-[11px] font-bold text-slate-600">
                  <div className="w-8 h-8 bg-white rounded-xl shadow-sm flex items-center justify-center shrink-0 border border-slate-100"><Phone size={14} className="text-slate-400" /></div>
                  <span className="font-data">{client.phone}</span>
                </div>
                <div className="flex items-center gap-4 text-[11px] font-bold text-slate-600">
                  <div className="w-8 h-8 bg-white rounded-xl shadow-sm flex items-center justify-center shrink-0 border border-slate-100"><Mail size={14} className="text-slate-400" /></div>
                  <span className="truncate lowercase">{client.email}</span>
                </div>
                <div className="pt-4 mt-2 border-t border-slate-200/50 flex items-start gap-4">
                  <div className="w-8 h-8 bg-white rounded-xl shadow-sm flex items-center justify-center shrink-0 border border-slate-100 mt-1"><MapPin size={14} className="text-brand-red" /></div>
                  <p className="text-[10px] font-bold text-slate-500 leading-relaxed uppercase tracking-tight">
                    {client.address}
                  </p>
                </div>
              </div>

              {/* ALERTAS FISCAIS & AÇÕES */}
              <div className="flex items-center justify-between pt-2 relative z-10">
                {isNonContributor ? (
                  <div className="flex items-center gap-2 text-amber-600 animate-pulse">
                     <ShieldAlert size={14} />
                     <span className="text-[9px] font-black uppercase tracking-widest">Atenção: Requer DIFAL</span>
                  </div>
                ) : (
                  <div className="flex items-center gap-2 text-emerald-500">
                     <CheckCircle2 size={14} />
                     <span className="text-[9px] font-black uppercase tracking-widest">Fluxo Fiscal Padrão</span>
                  </div>
                )}
                
                <div className="flex gap-2 opacity-0 group-hover:opacity-100 translate-x-4 group-hover:translate-x-0 transition-all duration-500">
                  {isAdmin && (
                    <>
                      <button 
                        onClick={() => handleOpenModal(client)}
                        className="p-3 bg-white border border-slate-100 text-slate-400 hover:text-brand-navy hover:shadow-lg rounded-xl transition-all"
                        title="Editar Dossiê"
                      >
                        <Edit3 size={18} />
                      </button>
                      <button 
                        onClick={(e) => handleDelete(e, client.id)}
                        className="p-3 bg-white border border-slate-100 text-slate-400 hover:text-brand-red hover:shadow-lg rounded-xl transition-all"
                        title="Remover Cadastro"
                      >
                        <Trash2 size={18} />
                      </button>
                    </>
                  )}
                  <button className="p-3 bg-brand-navy text-white rounded-xl shadow-lg hover:bg-brand-red transition-all">
                    <TrendingUp size={18} />
                  </button>
                </div>
              </div>
            </div>
          );
        })}

        {filteredClients.length === 0 && (
          <div className="col-span-full py-40 bg-slate-50/50 rounded-[4rem] border-4 border-dashed border-slate-100 text-center animate-pulse">
            <div className="w-24 h-24 bg-white rounded-[2.5rem] flex items-center justify-center mx-auto mb-8 text-slate-200 shadow-inner">
              <Search size={48} />
            </div>
            <h4 className="text-brand-navy font-black uppercase text-sm mb-2 tracking-tighter">Nenhum Cliente Localizado</h4>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.3em]">Ajuste sua pesquisa ou filtros fiscais</p>
          </div>
        )}
      </div>

      {/* MODAL DE CLIENTE PREMIUM */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-brand-navy/90 backdrop-blur-2xl flex items-center justify-center z-[100] p-6 animate-in fade-in duration-300">
          <div className="bg-white w-full max-w-2xl rounded-[4rem] shadow-gesla-hard border border-white/20 overflow-hidden animate-in zoom-in duration-500">
            <div className="p-12 pb-6 flex justify-between items-center bg-slate-50/50">
              <div className="flex items-center gap-5">
                 <div className="w-14 h-14 bg-brand-navy text-white rounded-[1.5rem] flex items-center justify-center shadow-2xl">
                    <User size={28} />
                 </div>
                 <div>
                    <h3 className="text-3xl font-black text-brand-navy uppercase tracking-tighter leading-none">
                      {editingClient ? 'Ajustar Cadastro' : 'Novo Cliente'}
                    </h3>
                    <p className="text-[9px] font-black text-brand-red uppercase tracking-[0.3em] mt-1.5">Sincronização Fiscal Gesla</p>
                 </div>
              </div>
              <button onClick={() => setIsModalOpen(false)} className="p-4 text-slate-400 hover:bg-white hover:text-brand-red rounded-full transition-all shadow-sm">
                <X size={28} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-12 pt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="md:col-span-2">
                <label className={labelClass}>Razão Social Completa</label>
                <input 
                  type="text" required className={inputClass}
                  placeholder="EX: SOLARTECH BRASIL SISTEMAS LTDA"
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                />
              </div>

              <div>
                <label className={labelClass}>CNPJ / CPF</label>
                <input 
                  type="text" required className={`${inputClass} font-data`}
                  placeholder="00.000.000/0000-00"
                  value={formData.cnpj}
                  onChange={e => setFormData({...formData, cnpj: e.target.value})}
                />
              </div>

              <div>
                <label className={labelClass}>Parâmetro Fiscal</label>
                <div className="grid grid-cols-2 gap-2 p-1.5 bg-slate-100 rounded-2xl border border-slate-200">
                  {Object.values(ClientType).map(t => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setFormData({...formData, type: t})}
                      className={`py-3 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all ${formData.type === t ? 'bg-white text-brand-navy shadow-sm' : 'text-slate-400 hover:text-brand-navy'}`}
                    >
                      {t.split(' ')[0]}
                    </button>
                  ))}
                </div>
              </div>

              <div className="md:col-span-2">
                <label className={labelClass}>Endereço Logístico de Entrega</label>
                <div className="relative">
                  <MapPin className="absolute left-6 top-1/2 -translate-y-1/2 text-brand-red" size={18} />
                  <input 
                    type="text" required className={`${inputClass} pl-16`}
                    placeholder="RUA, NÚMERO, BAIRRO, CIDADE/UF"
                    value={formData.address}
                    onChange={e => setFormData({...formData, address: e.target.value})}
                  />
                </div>
              </div>

              <div className="md:col-span-2 border-t border-slate-100 pt-8 mt-2">
                 <h5 className="text-[10px] font-black text-brand-red uppercase tracking-[0.4em] mb-6 flex items-center gap-3">
                    <CheckCircle2 size={14} /> Contato do Responsável
                 </h5>
              </div>

              <div>
                <label className={labelClass}>Nome do Contato</label>
                <input 
                  type="text" required className={inputClass}
                  placeholder="EX: ROBERTO SILVEIRA"
                  value={formData.contact}
                  onChange={e => setFormData({...formData, contact: e.target.value})}
                />
              </div>

              <div>
                <label className={labelClass}>WhatsApp Operacional</label>
                <input 
                  type="text" required className={`${inputClass} font-data`}
                  placeholder="(00) 00000-0000"
                  value={formData.phone}
                  onChange={e => setFormData({...formData, phone: e.target.value})}
                />
              </div>

              <div className="md:col-span-2">
                <label className={labelClass}>E-mail de Faturamento</label>
                <input 
                  type="email" required className={inputClass}
                  placeholder="FINANCEIRO@EMPRESA.COM.BR"
                  value={formData.email}
                  onChange={e => setFormData({...formData, email: e.target.value})}
                />
              </div>

              <div className="md:col-span-2 pt-8 flex gap-5">
                <button 
                  type="button" 
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 px-8 py-5 rounded-[2rem] font-black text-slate-400 hover:bg-slate-50 transition-all uppercase text-[10px] tracking-widest"
                >
                  Cancelar
                </button>
                <button 
                  type="submit"
                  className="flex-1 bg-brand-navy text-white px-8 py-5 rounded-[2rem] font-black shadow-gesla-hard hover:bg-brand-red hover:translate-y-[-4px] active:scale-95 transition-all uppercase text-[10px] tracking-widest flex items-center justify-center gap-4 group"
                >
                  <Save size={20} className="group-hover:animate-bounce" />
                  Salvar Cadastro
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ClientManagement;
