
import React, { useState, useMemo, useEffect } from 'react';
import * as ReactRouterDOM from 'react-router-dom';
const { useNavigate } = ReactRouterDOM;
import { 
  Search, Edit3, Plus, MapPin, List as ListIcon, 
  AlertTriangle, Truck, Printer, LayoutGrid, Calendar,
  Filter, ArrowUpDown, MoreHorizontal, CheckCircle2,
  Clock, Download, FileText, Trash2
} from 'lucide-react';
import { loadService } from '../services/loadService';
import { userService } from '../services/userService';
import { STATUS_COLORS, STATUS_ICONS } from '../constants';
import { LoadStatus, ShippingType, UserRole, Load, ClientType } from '../types';
import KanbanBoard from './KanbanBoard';

const LoadList: React.FC = () => {
  const navigate = useNavigate();
  const currentUser = userService.getCurrentUser();
  const isViewer = currentUser.role === UserRole.VIEWER;
  const isAdmin = currentUser.role === UserRole.ADMIN;

  const [viewMode, setViewMode] = useState<'list' | 'kanban'>('kanban');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [loads, setLoads] = useState<Load[]>([]);
  
  const refreshLoads = () => setLoads(loadService.getLoads());

  useEffect(() => {
    refreshLoads();
  }, []);

  const filteredLoads = useMemo(() => {
    return loads.filter(load => {
      const searchLower = searchTerm.toLowerCase();
      const matchesSearch = 
        load.portCode.toLowerCase().includes(searchLower) ||
        load.client.toLowerCase().includes(searchLower) ||
        load.destinationCity.toLowerCase().includes(searchLower);
      const matchesStatus = filterStatus === 'all' || load.status === filterStatus;
      return matchesSearch && matchesStatus;
    });
  }, [loads, searchTerm, filterStatus]);

  const handleDelete = (id: string) => {
    if (window.confirm('Tem certeza que deseja excluir este manifesto? Esta ação não pode ser desfeita.')) {
      loadService.deleteLoad(id);
      refreshLoads();
    }
  };

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* HEADER OPERACIONAL */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 mb-2">
        <div className="space-y-1">
          <h2 className="text-3xl font-black text-brand-navy uppercase tracking-tighter">Controle de <span className="text-brand-red italic">Fluxo Logístico</span></h2>
          <p className="text-slate-500 text-xs font-bold uppercase tracking-widest flex items-center gap-2">
            <Clock size={14} className="text-brand-red" /> Monitoramento em Tempo Real Gesla
          </p>
        </div>

        <div className="flex items-center gap-4 bg-white p-2 rounded-[2rem] shadow-premium border border-slate-100">
           <button 
            onClick={() => setViewMode('kanban')} 
            className={`flex items-center gap-2 px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all ${viewMode === 'kanban' ? 'bg-brand-navy text-white shadow-xl' : 'text-slate-400 hover:bg-slate-50'}`}
           >
              <LayoutGrid size={16} /> Fluxo Kanban
           </button>
           <button 
            onClick={() => setViewMode('list')} 
            className={`flex items-center gap-2 px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all ${viewMode === 'list' ? 'bg-brand-navy text-white shadow-xl' : 'text-slate-400 hover:bg-slate-50'}`}
           >
              <ListIcon size={16} /> Visão em Lista
           </button>
        </div>
      </div>
      
      {/* OMNI-SEARCH & FILTERS */}
      <div className="premium-card p-6 rounded-[2.5rem] shadow-premium flex flex-wrap items-center justify-between gap-6">
        <div className="flex-1 min-w-[320px] relative group">
          <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-brand-red transition-colors" size={18} />
          <input 
            type="text" 
            placeholder="PESQUISAR POR CÓDIGO, CLIENTE OU DESTINO..." 
            className="w-full pl-14 pr-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-[11px] font-black uppercase tracking-widest placeholder:text-slate-300 focus:bg-white focus:ring-4 focus:ring-brand-red/5 focus:border-brand-red transition-all outline-none text-brand-navy"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="flex items-center gap-4">
          <div className="relative">
            <Filter className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={14} />
            <select 
              className="pl-11 pr-10 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-[10px] font-black uppercase tracking-widest text-slate-500 outline-none cursor-pointer hover:border-slate-300 focus:bg-white transition-all appearance-none"
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
            >
              <option value="all">TODOS OS STATUS</option>
              {Object.values(LoadStatus).map(s => <option key={s} value={s}>{s.toUpperCase()}</option>)}
            </select>
          </div>

          <button className="p-4 bg-slate-50 border border-slate-200 rounded-2xl text-slate-400 hover:text-brand-navy hover:bg-white transition-all">
            <Download size={18} />
          </button>

          {!isViewer && (
            <button 
              onClick={() => navigate('/loads/new')} 
              className="bg-brand-red text-white px-8 py-4 rounded-2xl font-black uppercase text-[10px] tracking-[0.2em] flex items-center gap-3 hover:bg-brand-red-deep transition-all shadow-glow-red hover:translate-y-[-2px] active:scale-95"
            >
              <Plus size={18} /> Novo Manifesto
            </button>
          )}
        </div>
      </div>

      {/* RENDERER */}
      {viewMode === 'kanban' ? (
        <KanbanBoard 
          loads={filteredLoads} 
          onUpdateStatus={(id, s) => { loadService.updateStatus(id, s); refreshLoads(); }} 
          onDelete={handleDelete} 
        />
      ) : (
        <div className="premium-card rounded-[3rem] shadow-premium overflow-hidden border border-slate-100 animate-slide-up">
          <div className="w-full overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-slate-50/50 border-b border-slate-100">
                  <th className="px-10 py-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Protocolo</th>
                  <th className="px-10 py-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Cliente & Logística</th>
                  <th className="px-10 py-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] text-center">Frete</th>
                  <th className="px-10 py-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Status Operacional</th>
                  <th className="px-10 py-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] text-right">Ações</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {filteredLoads.map((load, idx) => (
                  <tr key={load.id} className="group hover:bg-slate-50/80 transition-all duration-300">
                    <td className="px-10 py-6">
                      <span className="font-data text-sm font-black text-brand-red block mb-1 tracking-tighter">{load.portCode}</span>
                      <div className="flex items-center gap-2">
                         <Calendar size={10} className="text-slate-300" />
                         <span className="text-[10px] font-bold text-slate-400 uppercase">{new Date(load.date).toLocaleDateString()}</span>
                      </div>
                    </td>
                    <td className="px-10 py-6">
                      <div className="flex items-center gap-3 mb-1.5">
                        <p className="text-sm font-black text-brand-navy uppercase truncate max-w-[280px]" title={load.client}>{load.client}</p>
                        {load.clientType === ClientType.NON_CONTRIBUTOR && (
                          <div className="group/alert relative">
                            <AlertTriangle size={14} className="text-brand-red animate-pulse" />
                            <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-1 bg-brand-navy text-white text-[8px] font-black uppercase rounded opacity-0 group-hover/alert:opacity-100 transition-opacity whitespace-nowrap pointer-events-none z-50">Não Contribuinte</div>
                          </div>
                        )}
                      </div>
                      <div className="flex items-center gap-4">
                        <p className="text-[10px] font-bold text-slate-400 uppercase flex items-center gap-1.5">
                          <MapPin size={12} className="text-brand-red" /> {load.destinationCity}/{load.destinationUF}
                        </p>
                        <span className="w-1 h-1 rounded-full bg-slate-200"></span>
                        <p className="text-[10px] font-bold text-slate-400 uppercase flex items-center gap-1.5">
                           <Truck size={12} className="text-slate-300" /> {load.carrier || 'Retira'}
                        </p>
                      </div>
                    </td>
                    <td className="px-10 py-6 text-center">
                      <span className={`px-4 py-1.5 rounded-xl text-[9px] font-black uppercase border transition-all ${
                        load.shippingType === ShippingType.FOB 
                          ? 'text-orange-600 border-orange-100 bg-orange-50' 
                          : 'text-brand-navy border-brand-navy/10 bg-slate-50'
                      }`}>
                        {load.shippingType}
                      </span>
                    </td>
                    <td className="px-10 py-6">
                      <div className={`inline-flex items-center gap-2 px-5 py-2 rounded-full text-[9px] font-black uppercase border shadow-sm transition-all hover:scale-105 ${STATUS_COLORS[load.status]}`}>
                        {STATUS_ICONS[load.status]} {load.status}
                      </div>
                    </td>
                    <td className="px-10 py-6 text-right">
                      <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0 transition-all duration-500">
                        <button 
                          onClick={() => loadService.downloadManifest(load)} 
                          className="p-3 bg-white border border-slate-100 text-slate-400 hover:text-brand-navy hover:border-brand-navy/20 rounded-xl transition-all shadow-sm"
                          title="Imprimir Manifesto"
                        >
                          <Printer size={16} />
                        </button>
                        {!isViewer && (
                          <>
                            <button 
                              onClick={() => navigate(`/loads/edit/${load.id}`)} 
                              className="p-3 bg-brand-navy text-white hover:bg-slate-800 rounded-xl transition-all shadow-lg"
                              title="Editar Registro"
                            >
                              <Edit3 size={16} />
                            </button>
                            {(isAdmin || load.status === LoadStatus.TRANSIT) && (
                              <button 
                                onClick={() => handleDelete(load.id)}
                                className="p-3 bg-white border border-slate-100 text-slate-400 hover:text-brand-red hover:border-brand-red/20 rounded-xl transition-all shadow-sm"
                                title="Excluir Registro"
                              >
                                <Trash2 size={16} />
                              </button>
                            )}
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {filteredLoads.length === 0 && (
            <div className="py-32 text-center bg-slate-50/30">
              <div className="w-20 h-20 bg-white rounded-[2rem] flex items-center justify-center mx-auto mb-6 text-slate-200 shadow-inner">
                <FileText size={40} />
              </div>
              <h4 className="text-brand-navy font-black uppercase text-sm mb-2">Nenhum Registro Localizado</h4>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">Ajuste seus termos de pesquisa ou filtros</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default LoadList;
