
import React, { useState, useEffect, useMemo } from 'react';
import { 
  Building2, 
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
  Truck,
  ExternalLink,
  MoreVertical,
  AlertCircle,
  Hash,
  Layers,
  Activity,
  ShieldAlert,
  ArrowUpRight,
  TrendingUp,
  Save,
  Navigation
} from 'lucide-react';
import { carrierService } from '../services/carrierService';
import { Carrier, UserRole } from '../types';
import { userService } from '../services/userService';

const CarrierManagement: React.FC = () => {
  const [carriers, setCarriers] = useState<Carrier[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCarrier, setEditingCarrier] = useState<Carrier | null>(null);
  const currentUser = userService.getCurrentUser();
  const isAdmin = currentUser.role === UserRole.ADMIN;

  const [formData, setFormData] = useState<Partial<Carrier>>({
    name: '',
    cnpj: '',
    contact: '',
    email: '',
    phone: '',
    fleetType: '',
    status: 'Ativo'
  });

  const refreshCarriers = () => {
    setCarriers(carrierService.getCarriers());
  };

  useEffect(() => {
    refreshCarriers();
  }, []);

  const filteredCarriers = useMemo(() => {
    return carriers.filter(c => 
      c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.cnpj.includes(searchTerm)
    );
  }, [carriers, searchTerm]);

  const handleOpenModal = (carrier: Carrier | null = null) => {
    if (carrier) {
      setEditingCarrier(carrier);
      setFormData(carrier);
    } else {
      setEditingCarrier(null);
      setFormData({
        name: '',
        cnpj: '',
        contact: '',
        email: '',
        phone: '',
        fleetType: '',
        status: 'Ativo'
      });
    }
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    carrierService.saveCarrier(formData);
    refreshCarriers();
    setIsModalOpen(false);
  };

  const handleDelete = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    e.preventDefault();
    if (window.confirm('Deseja realmente remover esta transportadora do cadastro?')) {
      carrierService.deleteCarrier(id);
      refreshCarriers();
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
             <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em]">Gesla Logistics Network</span>
          </div>
          <h2 className="text-4xl font-black text-brand-navy tracking-tighter uppercase leading-none">
            Gestão de <span className="text-brand-red italic">Parceiros</span>
          </h2>
          <p className="text-slate-500 text-xs font-bold uppercase tracking-widest flex items-center gap-2">
            <ShieldCheck size={14} className="text-brand-red" /> Homologação e Monitoramento de Frota
          </p>
        </div>

        {isAdmin && (
          <button 
            onClick={() => handleOpenModal()}
            className="bg-brand-red text-white px-10 py-5 rounded-[2rem] font-black shadow-glow-red hover:bg-brand-red-deep hover:translate-y-[-4px] active:scale-95 transition-all flex items-center justify-center gap-3 uppercase tracking-widest text-[10px] group"
          >
            <Plus size={20} className="group-hover:rotate-90 transition-transform" /> Homologar Transportadora
          </button>
        )}
      </div>

      {/* SEARCH ENGINE */}
      <div className="relative max-w-4xl group">
        <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-brand-red transition-colors" size={22} />
        <input 
          type="text" 
          placeholder="BUSCAR PARCEIRO POR RAZÃO SOCIAL OU CNPJ..."
          className="w-full pl-16 pr-8 py-6 bg-white border border-slate-100 rounded-[3rem] shadow-premium focus:outline-none focus:ring-8 focus:ring-brand-red/5 focus:border-brand-red transition-all text-sm font-black uppercase tracking-widest text-brand-navy placeholder:text-slate-300"
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
        />
      </div>

      {/* CARRIER GRID DOSSIER */}
      <div className="grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-3 gap-8">
        {filteredCarriers.map((carrier, idx) => (
          <div 
            key={carrier.id} 
            className="bg-white rounded-[3.5rem] border border-slate-100 transition-all duration-500 p-10 group animate-slide-up flex flex-col h-full hover:shadow-gesla-hard relative overflow-hidden"
            style={{ animationDelay: `${idx * 0.05}s` }}
          >
            {/* Background Kinetic Element */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-slate-50 rounded-full -mr-16 -mt-16 blur-2xl group-hover:bg-brand-red/5 transition-all duration-1000"></div>

            <div className="flex justify-between items-start mb-8 relative z-10">
              <div className="flex items-center gap-5">
                <div className="w-16 h-16 rounded-[1.8rem] bg-brand-navy text-white flex items-center justify-center group-hover:bg-brand-red group-hover:rotate-6 transition-all duration-500 shadow-xl group-hover:shadow-glow-red">
                  <Truck size={32} />
                </div>
                <div>
                  <h4 className="font-black text-brand-navy uppercase text-sm leading-tight group-hover:text-brand-red transition-colors">
                    {carrier.name}
                  </h4>
                  <div className="flex items-center gap-2 mt-1">
                    <Hash size={12} className="text-slate-300" />
                    <p className="text-[11px] font-black text-slate-400 uppercase tracking-tighter font-data">{carrier.cnpj}</p>
                  </div>
                </div>
              </div>
              <span className={`text-[9px] font-black px-4 py-1.5 rounded-xl uppercase tracking-widest border transition-all ${
                carrier.status === 'Ativo' 
                  ? 'bg-emerald-50 text-emerald-600 border-emerald-100' 
                  : 'bg-slate-50 text-slate-400 border-slate-200'
              }`}>
                {carrier.status}
              </span>
            </div>

            {/* CAPACITY BOX */}
            <div className="bg-slate-50/50 rounded-[2.5rem] p-8 space-y-5 flex-1 mb-8 relative z-10 border border-slate-100/50 group-hover:bg-white group-hover:border-slate-100 transition-all duration-500">
              <div className="flex items-center gap-4 text-[11px] font-bold text-slate-600">
                <div className="w-8 h-8 bg-white rounded-xl shadow-sm flex items-center justify-center shrink-0 border border-slate-100"><User size={14} className="text-slate-400" /></div>
                <span className="truncate uppercase">{carrier.contact}</span>
              </div>
              <div className="flex items-center gap-4 text-[11px] font-bold text-slate-600">
                <div className="w-8 h-8 bg-white rounded-xl shadow-sm flex items-center justify-center shrink-0 border border-slate-100"><Phone size={14} className="text-slate-400" /></div>
                <span className="font-data">{carrier.phone}</span>
              </div>
              <div className="flex items-center gap-4 text-[11px] font-bold text-slate-600">
                <div className="w-8 h-8 bg-white rounded-xl shadow-sm flex items-center justify-center shrink-0 border border-slate-100"><Mail size={14} className="text-slate-400" /></div>
                <span className="truncate lowercase">{carrier.email}</span>
              </div>
              
              {carrier.fleetType && (
                <div className="pt-4 border-t border-slate-100 flex items-center gap-3">
                   <div className="w-8 h-8 bg-brand-navy/5 rounded-xl flex items-center justify-center text-brand-navy"><Layers size={14} /></div>
                   <div className="flex flex-col">
                     <span className="text-[8px] font-black text-slate-300 uppercase tracking-widest">Especialidade de Frota</span>
                     <span className="text-[10px] font-black text-brand-navy uppercase">{carrier.fleetType}</span>
                   </div>
                </div>
              )}
            </div>

            {/* CARD FOOTER ACTIONS */}
            <div className="flex items-center justify-between pt-2 relative z-10">
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2">
                  <div className="w-6 h-6 rounded-full bg-slate-100 border-2 border-white flex items-center justify-center text-[8px] font-black text-slate-400 shadow-sm">G</div>
                  <div className="w-6 h-6 rounded-full bg-brand-red border-2 border-white flex items-center justify-center text-[8px] font-black text-white shadow-sm shadow-glow-red">L</div>
                </div>
                <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Atendimento Ativo</span>
              </div>
              
              <div className="flex gap-2 opacity-0 group-hover:opacity-100 translate-x-4 group-hover:translate-x-0 transition-all duration-500">
                {isAdmin && (
                  <>
                    <button 
                      onClick={() => handleOpenModal(carrier)}
                      className="p-3 bg-white border border-slate-100 text-slate-400 hover:text-brand-navy hover:shadow-lg rounded-xl transition-all"
                      title="Editar Homologação"
                    >
                      <Edit3 size={18} />
                    </button>
                    <button 
                      onClick={(e) => handleDelete(e, carrier.id)}
                      className="p-3 bg-white border border-slate-100 text-slate-400 hover:text-brand-red hover:shadow-lg rounded-xl transition-all"
                      title="Revogar Parceiro"
                    >
                      <Trash2 size={18} />
                    </button>
                  </>
                )}
                <button className="p-3 bg-brand-navy text-white rounded-xl shadow-lg hover:bg-brand-red transition-all">
                  <ArrowUpRight size={18} />
                </button>
              </div>
            </div>
          </div>
        ))}

        {filteredCarriers.length === 0 && (
          <div className="col-span-full py-40 bg-slate-50/50 rounded-[4rem] border-4 border-dashed border-slate-100 text-center animate-pulse">
            <div className="w-24 h-24 bg-white rounded-[2.5rem] flex items-center justify-center mx-auto mb-8 text-slate-200 shadow-inner">
              <Search size={48} />
            </div>
            <h4 className="text-brand-navy font-black uppercase text-sm mb-2 tracking-tighter">Nenhum Parceiro Encontrado</h4>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.3em]">Ajuste sua pesquisa por nome ou CNPJ</p>
          </div>
        )}
      </div>

      {/* MODAL DE HOMOLOGAÇÃO PREMIUM */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-brand-navy/90 backdrop-blur-2xl flex items-center justify-center z-[100] p-6 animate-in fade-in duration-300">
          <div className="bg-white w-full max-w-2xl rounded-[4rem] shadow-gesla-hard border border-white/20 overflow-hidden animate-in zoom-in duration-500">
            <div className="p-12 pb-6 flex justify-between items-center bg-slate-50/50">
              <div className="flex items-center gap-5">
                 <div className="w-14 h-14 bg-brand-navy text-white rounded-[1.5rem] flex items-center justify-center shadow-2xl relative overflow-hidden group">
                    <div className="absolute inset-0 bg-brand-red translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
                    <Building2 size={28} className="relative z-10" />
                 </div>
                 <div>
                    <h3 className="text-3xl font-black text-brand-navy uppercase tracking-tighter leading-none">
                      {editingCarrier ? 'Revisar Parceiro' : 'Homologar Parceiro'}
                    </h3>
                    <p className="text-[9px] font-black text-brand-red uppercase tracking-[0.3em] mt-1.5">Matriz Logística Gesla</p>
                 </div>
              </div>
              <button onClick={() => setIsModalOpen(false)} className="p-4 text-slate-400 hover:bg-white hover:text-brand-red rounded-full transition-all shadow-sm">
                <X size={28} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-12 pt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="md:col-span-2">
                <label className={labelClass}>Razão Social do Transportador</label>
                <input 
                  type="text" required className={inputClass}
                  placeholder="EX: TRANSPORTE NACIONAL DE ISOLANTES LTDA"
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                />
              </div>

              <div>
                <label className={labelClass}>CNPJ Matriz</label>
                <input 
                  type="text" required className={`${inputClass} font-data`}
                  placeholder="00.000.000/0000-00"
                  value={formData.cnpj}
                  onChange={e => setFormData({...formData, cnpj: e.target.value})}
                />
              </div>

              <div>
                <label className={labelClass}>Especialidade de Frota</label>
                <select 
                  className={inputClass}
                  value={formData.fleetType}
                  onChange={e => setFormData({...formData, fleetType: e.target.value})}
                  required
                >
                  <option value="">SELECIONE...</option>
                  <option value="Pesada / Carretas">Pesada / Carretas</option>
                  <option value="Média / Trucks">Média / Trucks</option>
                  <option value="Leve / Utilitários">Leve / Utilitários</option>
                  <option value="Container / Especial">Container / Especial</option>
                </select>
              </div>

              <div className="md:col-span-2 border-t border-slate-100 pt-8 mt-2">
                 <h5 className="text-[10px] font-black text-brand-red uppercase tracking-[0.4em] mb-6 flex items-center gap-3">
                    <Navigation size={14} /> Canais de Comunicação Direta
                 </h5>
              </div>

              <div>
                <label className={labelClass}>Nome do Comercial</label>
                <input 
                  type="text" required className={inputClass}
                  placeholder="EX: MARCOS SILVEIRA"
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
                <label className={labelClass}>E-mail de Cotação / Logística</label>
                <input 
                  type="email" required className={inputClass}
                  placeholder="LOGISTICA@TRANSPORTADORA.COM.BR"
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
                  Salvar Homologação
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default CarrierManagement;
