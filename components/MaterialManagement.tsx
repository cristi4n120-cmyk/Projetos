
import React, { useState, useEffect, useMemo } from 'react';
import { 
  Package, 
  Plus, 
  Search, 
  Trash2, 
  Edit3, 
  X, 
  CheckCircle2, 
  Box,
  Layers,
  BarChart,
  Tag,
  AlertCircle,
  Hash,
  Database,
  ArrowUpRight,
  TrendingUp,
  Filter,
  Save,
  Archive,
  Boxes,
  Activity
} from 'lucide-react';
import { materialService } from '../services/materialService';
import { Material, UserRole } from '../types';
import { userService } from '../services/userService';

const MaterialManagement: React.FC = () => {
  const [materials, setMaterials] = useState<Material[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingMaterial, setEditingMaterial] = useState<Material | null>(null);
  const currentUser = userService.getCurrentUser();
  const isAdmin = currentUser.role === UserRole.ADMIN;

  const [formData, setFormData] = useState<Partial<Material>>({
    code: '',
    description: '',
    unit: 'UN',
    category: '',
    status: 'Ativo'
  });

  const refreshMaterials = () => {
    setMaterials(materialService.getMaterials());
  };

  useEffect(() => {
    refreshMaterials();
  }, []);

  const categories = useMemo(() => {
    const cats = new Set(materials.map(m => m.category));
    return Array.from(cats);
  }, [materials]);

  const stats = useMemo(() => ({
    total: materials.length,
    active: materials.filter(m => m.status === 'Ativo').length,
    categories: categories.length
  }), [materials, categories]);

  const filteredMaterials = useMemo(() => {
    return materials.filter(m => {
      const matchesSearch = 
        m.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        m.code.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = filterCategory === 'all' || m.category === filterCategory;
      return matchesSearch && matchesCategory;
    });
  }, [materials, searchTerm, filterCategory]);

  const handleOpenModal = (material: Material | null = null) => {
    if (material) {
      setEditingMaterial(material);
      setFormData(material);
    } else {
      setEditingMaterial(null);
      setFormData({
        code: '',
        description: '',
        unit: 'UN',
        category: '',
        status: 'Ativo'
      });
    }
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    materialService.saveMaterial(formData);
    refreshMaterials();
    setIsModalOpen(false);
  };

  const handleDelete = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    e.preventDefault();
    if (window.confirm('Excluir este item do catálogo? Esta ação é irreversível e pode afetar históricos de carga.')) {
      materialService.deleteMaterial(id);
      refreshMaterials();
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
             <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em]">Gesla Inventory Control</span>
          </div>
          <h2 className="text-4xl font-black text-brand-navy tracking-tighter uppercase leading-none">
            Catálogo de <span className="text-brand-red italic">SKUs</span>
          </h2>
          <p className="text-slate-500 text-xs font-bold uppercase tracking-widest flex items-center gap-2">
            <Database size={14} className="text-brand-red" /> Gestão de Ativos e Padronização de Itens
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 w-full xl:w-auto">
          {isAdmin && (
            <button 
              onClick={() => handleOpenModal()}
              className="bg-brand-red text-white px-10 py-5 rounded-[2rem] font-black shadow-glow-red hover:bg-brand-red-deep hover:translate-y-[-4px] active:scale-95 transition-all flex items-center justify-center gap-3 uppercase tracking-widest text-[10px] group"
            >
              <Plus size={20} className="group-hover:rotate-90 transition-transform" /> Novo Material
            </button>
          )}
        </div>
      </div>

      {/* KPI GRID - INVENTORY INTELLIGENCE */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          { label: 'Itens Catalogados', val: stats.total, icon: <Boxes />, color: 'bg-brand-navy' },
          { label: 'Categorias Ativas', val: stats.categories, icon: <Layers />, color: 'bg-brand-red' },
          { label: 'Disponibilidade', val: `${Math.round((stats.active/stats.total)*100)}%`, icon: <Activity />, color: 'bg-indigo-600' },
        ].map((kpi, i) => (
          <div key={i} className="premium-card p-8 rounded-[3rem] border border-slate-100 bg-white flex items-center gap-6 shadow-sm group hover:border-brand-red/10">
            <div className={`w-16 h-16 rounded-[1.8rem] ${kpi.color} text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-500`}>
              {React.cloneElement(kpi.icon as React.ReactElement<any>, { size: 28 })}
            </div>
            <div>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{kpi.label}</p>
              <h3 className="text-3xl font-black text-brand-navy font-data tracking-tighter">{kpi.val}</h3>
            </div>
          </div>
        ))}
      </div>

      {/* OMNI-SEARCH & FILTERS */}
      <div className="flex flex-col lg:flex-row items-center gap-6">
        <div className="flex-1 relative group w-full">
          <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-brand-red transition-colors" size={22} />
          <input 
            type="text" 
            placeholder="PESQUISAR POR SKU, DESCRIÇÃO OU CATEGORIA..."
            className="w-full pl-16 pr-8 py-6 bg-white border border-slate-100 rounded-[3rem] shadow-premium focus:outline-none focus:ring-8 focus:ring-brand-red/5 focus:border-brand-red transition-all text-sm font-black uppercase tracking-widest text-brand-navy placeholder:text-slate-300"
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="flex bg-white p-2 rounded-[2.5rem] border border-slate-100 shadow-premium w-full lg:w-auto overflow-x-auto whitespace-nowrap scrollbar-none">
          <button 
            onClick={() => setFilterCategory('all')}
            className={`px-8 py-4 rounded-[1.8rem] text-[10px] font-black uppercase tracking-widest transition-all ${filterCategory === 'all' ? 'bg-brand-navy text-white shadow-xl' : 'text-slate-400 hover:text-brand-navy'}`}
          >
            Todos
          </button>
          {categories.map(cat => (
            <button 
              key={cat}
              onClick={() => setFilterCategory(cat)}
              className={`px-8 py-4 rounded-[1.8rem] text-[10px] font-black uppercase tracking-widest transition-all ${filterCategory === cat ? 'bg-brand-navy text-white shadow-xl' : 'text-slate-400 hover:text-brand-navy'}`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* MASTER SKU GRID */}
      <div className="bg-white rounded-[3.5rem] border border-slate-100 shadow-soft overflow-hidden animate-slide-up">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50/50 border-b border-slate-100">
                <th className="px-10 py-8 text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">SKU / Código Técnico</th>
                <th className="px-10 py-8 text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Especificação do Material</th>
                <th className="px-10 py-8 text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Categoria</th>
                <th className="px-10 py-8 text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] text-center">UND</th>
                <th className="px-10 py-8 text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Status</th>
                <th className="px-10 py-8 text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filteredMaterials.map((m, idx) => (
                <tr key={m.id} className="group hover:bg-slate-50/80 transition-all duration-300">
                  <td className="px-10 py-6">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center text-slate-400 group-hover:bg-brand-red/10 group-hover:text-brand-red transition-all">
                        <Box size={18} />
                      </div>
                      <span className="font-data text-sm font-black text-brand-navy tracking-tighter uppercase">{m.code}</span>
                    </div>
                  </td>
                  <td className="px-10 py-6">
                    <span className="text-sm font-black text-slate-700 uppercase leading-tight block max-w-md group-hover:text-brand-navy transition-colors">{m.description}</span>
                  </td>
                  <td className="px-10 py-6">
                    <div className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-brand-red/30 group-hover:bg-brand-red transition-colors"></div>
                      <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest group-hover:text-slate-600 transition-colors">{m.category}</span>
                    </div>
                  </td>
                  <td className="px-10 py-6 text-center">
                    <span className="text-[10px] font-black bg-brand-navy/5 text-brand-navy px-4 py-1.5 rounded-xl border border-brand-navy/5 uppercase tracking-tighter shadow-sm">
                      {m.unit}
                    </span>
                  </td>
                  <td className="px-10 py-6">
                    <span className={`text-[9px] font-black px-4 py-1.5 rounded-xl uppercase tracking-widest border transition-all ${
                      m.status === 'Ativo' 
                        ? 'bg-emerald-50 text-emerald-600 border-emerald-100' 
                        : 'bg-slate-100 text-slate-400 border-slate-200'
                    }`}>
                      {m.status}
                    </span>
                  </td>
                  <td className="px-10 py-6 text-right">
                    <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 translate-x-4 group-hover:translate-x-0 transition-all duration-500">
                      {isAdmin && (
                        <>
                          <button 
                            onClick={() => handleOpenModal(m)} 
                            className="p-3 bg-white border border-slate-100 text-slate-400 hover:text-brand-navy hover:shadow-lg rounded-xl transition-all"
                            title="Editar SKU"
                          >
                            <Edit3 size={18} />
                          </button>
                          <button 
                            onClick={(e) => handleDelete(e, m.id)} 
                            className="p-3 bg-white border border-slate-100 text-slate-400 hover:text-brand-red hover:shadow-lg rounded-xl transition-all"
                            title="Arquivar Item"
                          >
                            <Trash2 size={18} />
                          </button>
                        </>
                      )}
                      <button className="p-3 bg-brand-navy text-white rounded-xl shadow-lg hover:bg-brand-red transition-all">
                        <ArrowUpRight size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredMaterials.length === 0 && (
          <div className="py-40 text-center bg-slate-50/30">
            <div className="w-24 h-24 bg-white rounded-[2.5rem] flex items-center justify-center mx-auto mb-8 text-slate-200 shadow-inner">
              <Package size={48} />
            </div>
            <h4 className="text-brand-navy font-black uppercase text-sm mb-2 tracking-tighter">Nenhum SKU Localizado</h4>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.3em]">Refine sua pesquisa técnica ou filtros</p>
          </div>
        )}
      </div>

      {/* MODAL DE PRODUTO PREMIUM (MASTER DOSSIER) */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-brand-navy/90 backdrop-blur-2xl flex items-center justify-center z-[100] p-6 animate-in fade-in duration-300">
          <div className="bg-white w-full max-w-2xl rounded-[4rem] shadow-gesla-hard border border-white/20 overflow-hidden animate-in zoom-in duration-500">
            <div className="p-12 pb-6 flex justify-between items-center bg-slate-50/50">
              <div className="flex items-center gap-5">
                 <div className="w-14 h-14 bg-brand-navy text-white rounded-[1.5rem] flex items-center justify-center shadow-2xl relative overflow-hidden group">
                    <div className="absolute inset-0 bg-brand-red translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
                    <Package size={28} className="relative z-10" />
                 </div>
                 <div>
                    <h3 className="text-3xl font-black text-brand-navy uppercase tracking-tighter leading-none">
                      {editingMaterial ? 'Ajustar SKU' : 'Catalogar SKU'}
                    </h3>
                    <p className="text-[9px] font-black text-brand-red uppercase tracking-[0.3em] mt-1.5">Master Database Gesla</p>
                 </div>
              </div>
              <button onClick={() => setIsModalOpen(false)} className="p-4 text-slate-400 hover:bg-white hover:text-brand-red rounded-full transition-all shadow-sm">
                <X size={28} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-12 pt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="md:col-span-1">
                <label className={labelClass}>Código Único (SKU)</label>
                <div className="relative">
                  <Hash className="absolute left-6 top-1/2 -translate-y-1/2 text-brand-red" size={18} />
                  <input 
                    type="text" required className={`${inputClass} pl-16 font-data`}
                    placeholder="EX: ISO-ROCK-600"
                    value={formData.code}
                    onChange={e => setFormData({...formData, code: e.target.value.toUpperCase()})}
                  />
                </div>
              </div>

              <div className="md:col-span-1">
                <label className={labelClass}>Unidade de Medida (UND)</label>
                <div className="relative">
                   <select className={inputClass} value={formData.unit} onChange={e => setFormData({...formData, unit: e.target.value})} required>
                    <option value="UN">UNIDADE (UN)</option>
                    <option value="MT">METRO (MT)</option>
                    <option value="CX">CAIXA (CX)</option>
                    <option value="RL">ROLO (RL)</option>
                    <option value="KG">QUILOGRAMA (KG)</option>
                    <option value="MT2">METRO QUADRADO (MT2)</option>
                  </select>
                </div>
              </div>

              <div className="md:col-span-2">
                <label className={labelClass}>Descrição Técnica Completa</label>
                <input 
                  type="text" required className={inputClass}
                  placeholder="EX: LÃ DE ROCHA INDUSTRIAL 600MM X 50MM - ALTA TEMPERATURA"
                  value={formData.description}
                  onChange={e => setFormData({...formData, description: e.target.value.toUpperCase()})}
                />
              </div>

              <div className="md:col-span-2 border-t border-slate-100 pt-8 mt-2">
                 <h5 className="text-[10px] font-black text-brand-red uppercase tracking-[0.4em] mb-6 flex items-center gap-3">
                    <Tag size={14} /> Classificação Operacional
                 </h5>
              </div>

              <div>
                <label className={labelClass}>Categoria de Estoque</label>
                <input 
                  type="text" required className={inputClass}
                  placeholder="EX: ISOLANTES, FIXAÇÃO..."
                  value={formData.category}
                  onChange={e => setFormData({...formData, category: e.target.value})}
                  list="categories-list"
                />
                <datalist id="categories-list">
                  {categories.map(c => <option key={c} value={c} />)}
                </datalist>
              </div>

              <div>
                <label className={labelClass}>Status de Homologação</label>
                <div className="grid grid-cols-2 gap-2 p-1.5 bg-slate-100 rounded-2xl border border-slate-200">
                  {['Ativo', 'Inativo'].map(s => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setFormData({...formData, status: s as any})}
                      className={`py-3 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all ${formData.status === s ? 'bg-white text-brand-navy shadow-sm' : 'text-slate-400 hover:text-brand-navy'}`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <div className="md:col-span-2 pt-8 flex gap-5">
                <button 
                  type="button" 
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 px-8 py-5 rounded-[2rem] font-black text-slate-400 hover:bg-slate-50 transition-all uppercase text-[10px] tracking-widest"
                >
                  Descartar
                </button>
                <button 
                  type="submit"
                  className="flex-1 bg-brand-navy text-white px-8 py-5 rounded-[2rem] font-black shadow-gesla-hard hover:bg-brand-red hover:translate-y-[-4px] active:scale-95 transition-all uppercase text-[10px] tracking-widest flex items-center justify-center gap-4 group"
                >
                  <Save size={20} className="group-hover:animate-bounce" />
                  Salvar Master SKU
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default MaterialManagement;
