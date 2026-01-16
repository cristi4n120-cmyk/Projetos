import React, { useState, useEffect, useMemo, useRef } from 'react';
import * as ReactRouterDOM from 'react-router-dom';
const { useNavigate, useParams } = ReactRouterDOM;
import { 
  Save, ArrowLeft, Plus, Trash2, AlertCircle, Package, 
  CreditCard, Truck, MapPin, CheckCircle2, Eye, Download, 
  FileSearch, Hash, Activity, Boxes, RefreshCcw, Upload, 
  FileCheck, ShieldAlert, ArrowRight, ChevronLeft, User, X
} from 'lucide-react';
import { 
  Load, LoadItem, ShippingType, ClientType, MovementType, 
  PaymentType, LoadStatus, Client, Carrier
} from '../types';
import { loadService } from '../services/loadService';
import { clientService } from '../services/clientService';
import { carrierService } from '../services/carrierService';
import { settingsService } from '../services/settingsService';
import { UFS } from '../constants';

const LoadForm: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = !!id;
  const settings = settingsService.getSettings();

  const [currentStep, setCurrentStep] = useState(1);
  const [availableClients] = useState<Client[]>(clientService.getClients());
  const [availableCarriers] = useState<Carrier[]>(carrierService.getCarriers());
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState<Partial<Load>>({
    shippingType: settings.defaultShippingType,
    clientType: ClientType.CONTRIBUTOR,
    items: [],
    movementType: MovementType.SALE,
    hasDifal: false,
    canComplement: false,
    paymentType: PaymentType.BILLED,
    status: LoadStatus.TRANSIT
  });

  const [clientSearch, setClientSearch] = useState('');
  const [carrierSearch, setCarrierSearch] = useState('');
  const [showClientResults, setShowClientResults] = useState(false);
  const [showCarrierResults, setShowCarrierResults] = useState(false);
  
  const clientRef = useRef<HTMLDivElement>(null);
  const carrierRef = useRef<HTMLDivElement>(null);
  const difalInputRef = useRef<HTMLInputElement>(null);
  const paymentInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isEdit) {
      const load = loadService.getLoadById(id);
      if (load) {
        setFormData(load);
        setClientSearch(load.client || '');
        setCarrierSearch(load.carrier || '');
      }
    }
  }, [id, isEdit]);

  useEffect(() => {
    if (formData.destinationUF && formData.hasDifal) {
      const rate = settings.difalRates[formData.destinationUF] || 0;
      setFormData(prev => ({ ...prev, difalPercent: rate }));
    }
  }, [formData.destinationUF, formData.hasDifal, settings.difalRates]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (clientRef.current && !clientRef.current.contains(event.target as Node)) setShowClientResults(false);
      if (carrierRef.current && !carrierRef.current.contains(event.target as Node)) setShowCarrierResults(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const filteredClients = useMemo(() => {
    if (!clientSearch) return availableClients;
    return availableClients.filter(c => 
      c.name.toLowerCase().includes(clientSearch.toLowerCase()) || 
      c.cnpj.includes(clientSearch)
    );
  }, [clientSearch, availableClients]);

  const filteredCarriers = useMemo(() => {
    if (!carrierSearch) return availableCarriers;
    return availableCarriers.filter(c => 
      c.name.toLowerCase().includes(carrierSearch.toLowerCase()) || 
      c.cnpj.includes(carrierSearch)
    );
  }, [carrierSearch, availableCarriers]);

  const handleSelectClient = (client: Client) => {
    setFormData(prev => ({
      ...prev,
      client: client.name,
      clientType: client.type,
      cnpjCpf: client.cnpj
    }));
    setClientSearch(client.name);
    setShowClientResults(false);
  };

  const handleSelectCarrier = (carrier: Carrier) => {
    setFormData(prev => ({ ...prev, carrier: carrier.name }));
    setCarrierSearch(carrier.name);
    setShowCarrierResults(false);
  };

  const handleAddItem = () => {
    const newItem: LoadItem = {
      id: Math.random().toString(36).substr(2, 9),
      code: '',
      description: '',
      quantity: 1,
      unit: 'UN'
    };
    setFormData(prev => ({ ...prev, items: [...(prev.items || []), newItem] }));
  };

  const handleRemoveItem = (itemId: string) => {
    setFormData(prev => ({ ...prev, items: (prev.items || []).filter(i => i.id !== itemId) }));
  };

  const handleItemChange = (itemId: string, field: keyof LoadItem, value: any) => {
    setFormData(prev => ({
      ...prev,
      items: (prev.items || []).map(i => i.id === itemId ? { ...i, [field]: value } : i)
    }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, field: 'paymentProof' | 'difalGuide') => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.type !== 'application/pdf') {
        alert('Selecione apenas arquivos PDF.');
        e.target.value = '';
        return;
      }
      setFormData(prev => ({ ...prev, [field]: file.name }));
    }
  };

  const removeDoc = (field: 'paymentProof' | 'difalGuide') => {
    setFormData(prev => ({ ...prev, [field]: undefined }));
    if (field === 'difalGuide' && difalInputRef.current) difalInputRef.current.value = '';
    if (field === 'paymentProof' && paymentInputRef.current) paymentInputRef.current.value = '';
  };

  const handleViewDoc = (field: 'paymentProof' | 'difalGuide') => {
    const filename = formData[field];
    if (filename) {
      loadService.downloadAttachment(filename, field === 'difalGuide' ? 'DIFAL' : 'COMPROVANTE', formData.portCode);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.items || formData.items.length === 0) {
      alert('Adicione pelo menos um item à carga.');
      return;
    }
    setIsSubmitting(true);
    try {
      await loadService.saveLoad(formData);
      navigate('/loads');
    } catch (err) {
      alert("Erro ao processar manifesto.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const needsFiscalStep = formData.hasDifal || formData.clientType === ClientType.NON_CONTRIBUTOR;

  const inputClass = "w-full bg-slate-50 border border-slate-200 rounded-xl lg:rounded-2xl px-4 lg:px-5 py-3 lg:py-4 text-[12px] lg:text-[13px] font-bold focus:outline-none focus:ring-4 focus:ring-brand-red/5 focus:border-brand-red focus:bg-white transition-all text-brand-navy";
  const labelClass = "block text-[9px] font-black text-slate-400 uppercase tracking-widest mb-2 ml-1";

  return (
    <div className="space-y-6 lg:space-y-10 animate-fade-in pb-32">
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
        <div className="flex items-center gap-4 lg:gap-6">
          <button type="button" onClick={() => navigate('/loads')} className="p-3 lg:p-4 bg-white border border-slate-100 rounded-2xl text-slate-400 hover:text-brand-red shadow-sm transition-all active:scale-90">
            <ArrowLeft size={20} />
          </button>
          <div className="space-y-1">
            <div className="flex items-center gap-2">
               <span className="text-[8px] font-black bg-brand-navy text-white px-2 py-0.5 rounded uppercase tracking-widest">Protocolo</span>
               <span className="text-[8px] font-black text-brand-red uppercase tracking-widest">Gesla Unit-01</span>
            </div>
            <h2 className="text-2xl lg:text-3xl font-black text-brand-navy uppercase tracking-tighter leading-none">
              {isEdit ? `Editar ${formData.portCode}` : 'Novo Manifesto'}
            </h2>
          </div>
        </div>

        <div className="flex items-center gap-2 bg-white p-1.5 rounded-3xl border border-slate-100 shadow-sm">
           <button onClick={() => setCurrentStep(1)} className={`px-5 py-2.5 rounded-2xl transition-all ${currentStep === 1 ? 'bg-brand-navy text-white shadow-md' : 'text-slate-400 hover:bg-slate-50'}`}>
             <span className="text-[9px] font-black uppercase tracking-widest">Operacional</span>
           </button>
           <button 
            onClick={() => needsFiscalStep ? setCurrentStep(2) : null}
            disabled={!needsFiscalStep}
            className={`px-5 py-2.5 rounded-2xl transition-all ${currentStep === 2 ? 'bg-brand-navy text-white shadow-md' : 'text-slate-400'} ${!needsFiscalStep ? 'opacity-20 cursor-not-allowed' : 'hover:bg-slate-50'}`}
           >
             <span className="text-[9px] font-black uppercase tracking-widest">Fiscal & Docs</span>
           </button>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 xl:grid-cols-12 gap-6 lg:gap-10">
        <div className="xl:col-span-8 space-y-6 lg:space-y-10">
          {currentStep === 1 ? (
            <div className="space-y-6 lg:space-y-10 animate-in slide-in-from-left duration-300">
              <div className="premium-card p-6 lg:p-10 rounded-3xl lg:rounded-[3rem] bg-white shadow-sm space-y-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-brand-navy text-white rounded-xl flex items-center justify-center shadow-md"><Truck size={20} /></div>
                  <h3 className="text-xs font-black text-brand-navy uppercase tracking-widest">Dados Operacionais</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
                  <div className="space-y-6">
                    <div>
                      <label className={labelClass}>Frete</label>
                      <div className="grid grid-cols-2 gap-2 p-1 bg-slate-100 rounded-xl">
                        {[ShippingType.FOB, ShippingType.CIF].map(type => (
                          <button key={type} type="button" onClick={() => setFormData(prev => ({ ...prev, shippingType: type }))}
                            className={`py-2.5 rounded-lg font-black text-[10px] uppercase transition-all ${formData.shippingType === type ? 'bg-brand-red text-white shadow-md' : 'text-slate-400'}`}>
                            {type}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <div className="w-20">
                        <label className={labelClass}>UF</label>
                        <select className={inputClass} value={formData.destinationUF} onChange={e => setFormData(prev => ({ ...prev, destinationUF: e.target.value }))} required>
                          <option value="">--</option>
                          {UFS.map(uf => <option key={uf} value={uf}>{uf}</option>)}
                        </select>
                      </div>
                      <div className="flex-1">
                        <label className={labelClass}>Cidade de Destino</label>
                        <input type="text" className={inputClass} placeholder="Guarapuava" value={formData.destinationCity || ''} onChange={e => setFormData(prev => ({ ...prev, destinationCity: e.target.value }))} required />
                      </div>
                    </div>
                  </div>
                  <div className="space-y-6">
                    <div>
                      <label className={labelClass}>Status</label>
                      <select className={inputClass} value={formData.status} onChange={e => setFormData(prev => ({ ...prev, status: e.target.value as LoadStatus }))} required>
                        {Object.values(LoadStatus).map(s => <option key={s} value={s}>{s.toUpperCase()}</option>)}
                      </select>
                    </div>
                    <div ref={carrierRef} className="relative">
                      <label className={labelClass}>Transportadora</label>
                      <input type="text" className={inputClass} placeholder="Buscar..." value={carrierSearch} onFocus={() => setShowCarrierResults(true)}
                        onChange={e => { setCarrierSearch(e.target.value); setFormData(prev => ({ ...prev, carrier: e.target.value })); setShowCarrierResults(true); }} />
                      {showCarrierResults && filteredCarriers.length > 0 && (
                        <div className="absolute z-[100] left-0 right-0 mt-2 bg-white rounded-2xl border border-slate-100 shadow-gesla-hard max-h-48 overflow-y-auto p-2 space-y-0.5">
                          {filteredCarriers.map(c => (
                            <button key={c.id} type="button" onClick={() => handleSelectCarrier(c)} className="w-full text-left p-3 hover:bg-slate-50 rounded-xl transition-all">
                              <p className="text-[10px] font-black text-brand-navy uppercase">{c.name}</p>
                              <p className="text-[8px] font-bold text-slate-400 uppercase">{c.cnpj}</p>
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              <div className="premium-card p-6 lg:p-10 rounded-3xl lg:rounded-[3rem] bg-white shadow-sm space-y-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-brand-red text-white rounded-xl flex items-center justify-center shadow-md"><User size={20} /></div>
                  <h3 className="text-xs font-black text-brand-navy uppercase tracking-widest">Identificação do Cliente</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
                  <div ref={clientRef} className="relative">
                    <label className={labelClass}>Cliente</label>
                    <input type="text" className={inputClass} placeholder="Nome ou CNPJ..." value={clientSearch} onFocus={() => setShowClientResults(true)}
                      onChange={e => { setClientSearch(e.target.value); setFormData(prev => ({ ...prev, client: e.target.value })); setShowClientResults(true); }} required />
                    {showClientResults && filteredClients.length > 0 && (
                      <div className="absolute z-[100] left-0 right-0 mt-2 bg-white rounded-2xl border border-slate-100 shadow-gesla-hard max-h-48 overflow-y-auto p-2 space-y-0.5">
                        {filteredClients.map(cl => (
                          <button key={cl.id} type="button" onClick={() => handleSelectClient(cl)} className="w-full text-left p-3 hover:bg-slate-50 rounded-xl transition-all">
                            <p className="text-[10px] font-black text-brand-navy uppercase">{cl.name}</p>
                            <p className="text-[8px] font-bold text-slate-400 uppercase">{cl.cnpj} - {cl.type}</p>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                  <div>
                    <label className={labelClass}>Inclusão de DIFAL?</label>
                    <div className="grid grid-cols-2 gap-2 p-1 bg-slate-100 rounded-xl">
                      <button type="button" onClick={() => setFormData(prev => ({ ...prev, hasDifal: true }))}
                        className={`py-2.5 rounded-lg text-[10px] font-black uppercase transition-all ${formData.hasDifal ? 'bg-brand-navy text-white shadow-md' : 'text-slate-400'}`}>Sim</button>
                      <button type="button" onClick={() => setFormData(prev => ({ ...prev, hasDifal: false }))}
                        className={`py-2.5 rounded-lg text-[10px] font-black uppercase transition-all ${!formData.hasDifal ? 'bg-brand-navy text-white shadow-md' : 'text-slate-400'}`}>Não</button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="premium-card p-6 lg:p-10 rounded-3xl lg:rounded-[3rem] bg-white shadow-sm space-y-8">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-indigo-600 text-white rounded-xl flex items-center justify-center shadow-md"><Boxes size={20} /></div>
                    <h3 className="text-xs font-black text-brand-navy uppercase tracking-widest">Romaneio de Carga</h3>
                  </div>
                  <button type="button" onClick={handleAddItem} className="bg-indigo-50 text-indigo-600 font-black text-[9px] uppercase tracking-widest px-6 py-2.5 rounded-xl hover:bg-indigo-600 hover:text-white transition-all active:scale-95">
                    Adicionar Item
                  </button>
                </div>
                <div className="space-y-3">
                  {formData.items?.map((item, idx) => (
                    <div key={item.id} className="grid grid-cols-12 gap-3 items-center p-3 bg-slate-50 rounded-2xl border border-slate-100 transition-all hover:bg-white">
                      <div className="col-span-3">
                        <input type="text" className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-[11px] font-bold outline-none focus:border-brand-red" placeholder="CÓD" value={item.code} onChange={e => handleItemChange(item.id, 'code', e.target.value)} required />
                      </div>
                      <div className="col-span-5">
                        <input type="text" className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-[11px] font-bold outline-none focus:border-brand-red" placeholder="DESCRIÇÃO" value={item.description} onChange={e => handleItemChange(item.id, 'description', e.target.value)} required />
                      </div>
                      <div className="col-span-2">
                        <input type="number" className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-[11px] font-bold text-center outline-none focus:border-brand-red" value={item.quantity} onChange={e => handleItemChange(item.id, 'quantity', Number(e.target.value))} required />
                      </div>
                      <div className="col-span-2 flex justify-end">
                        <button type="button" onClick={() => handleRemoveItem(item.id)} className="p-2 text-slate-300 hover:text-brand-red transition-all">
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  ))}
                  {!formData.items?.length && (
                    <div className="py-12 text-center opacity-30 bg-slate-50/50 rounded-2xl border border-dashed border-slate-200">
                       <Package size={32} className="mx-auto mb-2" />
                       <p className="text-[9px] font-black uppercase">Adicione materiais à carga</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <div className="animate-in slide-in-from-right duration-300 space-y-6 lg:space-y-10">
               <div className="premium-card p-8 lg:p-12 rounded-[2.5rem] lg:rounded-[3.5rem] bg-white shadow-sm space-y-10 text-center">
                  <div className="max-w-md mx-auto space-y-4">
                     <div className="w-20 h-20 bg-brand-navy text-white rounded-[1.8rem] flex items-center justify-center mx-auto shadow-lg"><ShieldAlert size={36} className="text-brand-red" /></div>
                     <h3 className="text-2xl font-black text-brand-navy uppercase tracking-tighter">Vínculo de Documentação</h3>
                     <p className="text-[10px] font-bold text-slate-400 uppercase leading-relaxed tracking-widest">
                        Anexe os documentos obrigatórios para liberação fiscal.
                     </p>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
                     <div className={`p-8 rounded-[2rem] border-2 border-dashed transition-all flex flex-col items-center ${formData.difalGuide ? 'bg-emerald-50 border-emerald-500 shadow-sm' : 'bg-white border-slate-100 hover:border-brand-red/20'}`}>
                        {formData.difalGuide ? (
                           <div className="w-full flex items-center justify-between gap-3">
                              <div className="flex items-center gap-3 overflow-hidden">
                                <div className="p-2 bg-emerald-500 text-white rounded-lg"><FileCheck size={18} /></div>
                                <span className="text-[9px] font-black uppercase truncate tracking-widest">{formData.difalGuide}</span>
                              </div>
                              <button type="button" onClick={() => removeDoc('difalGuide')} className="p-2 text-slate-300 hover:text-red-500"><X size={16} /></button>
                           </div>
                        ) : (
                          <button type="button" onClick={() => difalInputRef.current?.click()} className="flex flex-col items-center gap-4 group">
                             <div className="w-14 h-14 bg-slate-50 text-slate-300 rounded-2xl flex items-center justify-center group-hover:bg-brand-red/10 group-hover:text-brand-red transition-all"><Upload size={24} /></div>
                             <span className="text-[9px] font-black uppercase tracking-widest">Guia DIFAL (PDF)</span>
                             <input type="file" ref={difalInputRef} className="hidden" accept=".pdf" onChange={(e) => handleFileChange(e, 'difalGuide')} />
                          </button>
                        )}
                     </div>
                     <div className={`p-8 rounded-[2rem] border-2 border-dashed transition-all flex flex-col items-center ${formData.paymentProof ? 'bg-emerald-50 border-emerald-500 shadow-sm' : 'bg-white border-slate-100 hover:border-brand-red/20'}`}>
                        {formData.paymentProof ? (
                           <div className="w-full flex items-center justify-between gap-3">
                              <div className="flex items-center gap-3 overflow-hidden">
                                <div className="p-2 bg-emerald-500 text-white rounded-lg"><FileCheck size={18} /></div>
                                <span className="text-[9px] font-black uppercase truncate tracking-widest">{formData.paymentProof}</span>
                              </div>
                              <button type="button" onClick={() => removeDoc('paymentProof')} className="p-2 text-slate-300 hover:text-red-500"><X size={16} /></button>
                           </div>
                        ) : (
                          <button type="button" onClick={() => paymentInputRef.current?.click()} className="flex flex-col items-center gap-4 group">
                             <div className="w-14 h-14 bg-slate-50 text-slate-300 rounded-2xl flex items-center justify-center group-hover:bg-brand-red/10 group-hover:text-brand-red transition-all"><CreditCard size={24} /></div>
                             <span className="text-[9px] font-black uppercase tracking-widest">Comprovante (PDF)</span>
                             <input type="file" ref={paymentInputRef} className="hidden" accept=".pdf" onChange={(e) => handleFileChange(e, 'paymentProof')} />
                          </button>
                        )}
                     </div>
                  </div>
               </div>
            </div>
          )}
        </div>

        <div className="xl:col-span-4 h-fit xl:sticky xl:top-24 space-y-6">
          <div className="bg-brand-navy p-6 lg:p-10 rounded-3xl lg:rounded-[2.5rem] shadow-gesla-hard text-white relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-brand-red/10 rounded-full -mr-16 -mt-16 blur-2xl group-hover:scale-150 transition-transform duration-[2000ms]"></div>
            <div className="relative z-10 space-y-6">
               <div className="flex items-center justify-between">
                  <h4 className="font-black uppercase text-[10px] tracking-widest">Resumo</h4>
                  <Activity size={16} className="text-brand-red" />
               </div>
               <div className="bg-white rounded-2xl p-6 text-brand-navy space-y-4">
                  <div>
                    <span className="text-[7px] font-black text-slate-300 uppercase tracking-widest block mb-0.5">Cliente</span>
                    <p className="font-black text-[11px] uppercase truncate">{formData.client || '...'}</p>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <span className="text-[7px] font-black text-slate-300 uppercase tracking-widest block mb-0.5">Destino</span>
                      <p className="font-black text-[10px] uppercase truncate">{formData.destinationCity || '...'} / {formData.destinationUF}</p>
                    </div>
                    <div>
                      <span className="text-[7px] font-black text-slate-300 uppercase tracking-widest block mb-0.5">Status</span>
                      <p className="font-black text-[10px] uppercase truncate text-brand-red">{formData.status}</p>
                    </div>
                  </div>
               </div>
               <div className="pt-2 flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                  <span className="text-[8px] font-black text-slate-500 uppercase tracking-widest">Terminal Ativo</span>
               </div>
            </div>
          </div>
          
          <div className="bg-white p-6 lg:p-8 rounded-3xl lg:rounded-[2.5rem] border border-slate-100 shadow-sm space-y-6">
             <div className="flex items-center gap-3">
                <div className="p-2 bg-slate-50 rounded-xl text-brand-navy"><CreditCard size={18} /></div>
                <h4 className="font-black text-brand-navy uppercase text-[10px] tracking-widest">Pagamento</h4>
             </div>
             <div className="space-y-4">
                <select className={inputClass} value={formData.paymentType} onChange={e => setFormData(prev => ({ ...prev, paymentType: e.target.value as PaymentType }))} required>
                  {Object.values(PaymentType).map(t => <option key={t} value={t}>{t.toUpperCase()}</option>)}
                </select>
                {formData.paymentType === PaymentType.BILLED && (
                  <input type="text" className={inputClass} placeholder="Prazo: 30 dias" value={formData.paymentTerm || ''} onChange={e => setFormData(prev => ({ ...prev, paymentTerm: e.target.value }))} />
                )}
             </div>
          </div>
        </div>
      </form>

      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 lg:left-[calc(50%+140px)] w-[95%] max-w-5xl z-[80]">
        <div className="bg-white p-4 lg:p-6 rounded-[2rem] lg:rounded-[2.5rem] shadow-gesla-hard border border-slate-100 flex flex-col sm:flex-row justify-between items-center px-6 lg:px-8 gap-4 sm:gap-6">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center border border-emerald-100 shrink-0">
               <CheckCircle2 size={20} />
            </div>
            <div className="flex flex-col">
              <span className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Protocolo LogiControl</span>
              <span className="text-[10px] font-black text-brand-navy uppercase tracking-tighter mt-0.5">
                {isSubmitting ? 'Finalizando...' : (currentStep === 1 ? 'Configure os dados operacionais' : 'Revise e finalize')}
              </span>
            </div>
          </div>
          <div className="flex gap-2 lg:gap-3 w-full sm:w-auto">
            {currentStep === 2 && (
              <button type="button" onClick={() => setCurrentStep(1)} className="flex-1 sm:flex-none px-6 py-3.5 rounded-2xl font-black text-slate-400 hover:bg-slate-50 transition-all uppercase text-[9px] tracking-widest flex items-center justify-center gap-2">
                <ChevronLeft size={16} /> Voltar
              </button>
            )}
            {currentStep === 1 && needsFiscalStep ? (
              <button type="button" onClick={() => setCurrentStep(2)} className="flex-1 sm:flex-none bg-brand-navy text-white px-8 py-3.5 rounded-2xl font-black hover:bg-slate-800 transition-all uppercase text-[9px] tracking-widest flex items-center justify-center gap-2 group shadow-lg">
                Docs Fiscais <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </button>
            ) : (
              <button onClick={(e) => { e.preventDefault(); (document.querySelector('form') as HTMLFormElement).requestSubmit(); }} disabled={isSubmitting}
                className="flex-1 sm:flex-none bg-brand-red text-white px-10 py-3.5 rounded-2xl font-black shadow-glow-red hover:bg-brand-red-deep hover:translate-y-[-2px] active:scale-95 transition-all uppercase text-[9px] tracking-widest flex items-center justify-center gap-2 disabled:opacity-50">
                {isSubmitting ? <RefreshCcw size={16} className="animate-spin" /> : <Save size={16} />}
                {isSubmitting ? 'Sincronizando...' : (isEdit ? 'Atualizar' : 'Registrar')}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoadForm;