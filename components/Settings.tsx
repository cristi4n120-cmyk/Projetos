
import React, { useState, useEffect } from 'react';
import { 
  Settings as SettingsIcon, 
  Building2, 
  Scale, 
  Truck, 
  Globe, 
  Lock, 
  Save, 
  RefreshCcw, 
  Mail, 
  Code, 
  CheckCircle2,
  Database,
  Bell,
  Terminal,
  Cpu,
  ShieldCheck,
  Activity,
  Zap,
  Fingerprint,
  Layers,
  FileCheck,
  AlertCircle,
  ToggleLeft,
  ToggleRight,
  MonitorSmartphone,
  CloudLightning,
  History
} from 'lucide-react';
import { settingsService } from '../services/settingsService';
import { SystemSettings, ShippingType } from '../types';
import { UFS } from '../constants';

const Settings: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'geral' | 'fiscal' | 'logistica' | 'api' | 'seguranca'>('geral');
  const [settings, setSettings] = useState<SystemSettings>(settingsService.getSettings());
  const [isSaving, setIsSaving] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => {
      settingsService.saveSettings(settings);
      setIsSaving(false);
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 3000);
    }, 1500);
  };

  const inputClass = "w-full bg-slate-50 border border-slate-200 rounded-2xl px-6 py-4 text-sm font-bold focus:outline-none focus:ring-4 focus:ring-brand-red/5 focus:border-brand-red focus:bg-white transition-all text-brand-navy placeholder:text-slate-300";
  const labelClass = "block text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mb-3 ml-1";

  const toggleSetting = (key: keyof SystemSettings) => {
    setSettings(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const TacticalToggle = ({ label, description, active, onClick, icon: Icon }: any) => (
    <div 
      onClick={onClick}
      className={`p-6 rounded-[2rem] border-2 transition-all cursor-pointer flex items-center justify-between group ${
        active ? 'bg-white border-brand-red shadow-lg shadow-red-900/5' : 'bg-slate-50 border-slate-100 hover:border-slate-200'
      }`}
    >
      <div className="flex items-center gap-5">
        <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all ${
          active ? 'bg-brand-red text-white shadow-glow-red' : 'bg-white text-slate-400 border border-slate-100 group-hover:bg-slate-100'
        }`}>
          <Icon size={20} />
        </div>
        <div>
          <h4 className={`text-[11px] font-black uppercase tracking-widest ${active ? 'text-brand-navy' : 'text-slate-400'}`}>{label}</h4>
          <p className="text-[9px] font-bold text-slate-400 uppercase tracking-tighter mt-1">{description}</p>
        </div>
      </div>
      {active ? (
        <ToggleRight size={32} className="text-brand-red" />
      ) : (
        <ToggleLeft size={32} className="text-slate-200" />
      )}
    </div>
  );

  return (
    <div className="animate-fade-in space-y-12 pb-24">
      
      {/* HEADER MISSION CONTROL */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-8 mb-6">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="bg-brand-navy px-4 py-1.5 rounded-full border border-white/10 flex items-center gap-2 shadow-xl">
              <span className="w-2 h-2 rounded-full bg-brand-red animate-pulse shadow-glow-red"></span>
              <span className="text-[10px] font-black text-white uppercase tracking-[0.3em]">Gesla Core Config • V2.6.0</span>
            </div>
          </div>
          <div className="space-y-1">
            <h2 className="text-5xl font-black text-brand-navy uppercase tracking-tighter leading-tight">
              Centro de <span className="text-brand-red italic underline decoration-brand-red/20 underline-offset-8">Operações</span>
            </h2>
            <p className="text-slate-500 text-sm font-medium">Parametrização avançada de fluxos, faturamento e conformidade.</p>
          </div>
        </div>
        
        <div className="flex items-center gap-4 w-full lg:w-auto">
          <button 
            onClick={() => setSettings(settingsService.resetToDefault())}
            className="flex-1 lg:flex-none px-8 py-5 rounded-[2rem] bg-white border border-slate-200 text-slate-400 text-[10px] font-black uppercase tracking-widest hover:bg-slate-50 transition-all flex items-center justify-center gap-3 active:scale-95"
          >
            <RefreshCcw size={18} /> Restaurar Padrões
          </button>
          <button 
            onClick={handleSave}
            disabled={isSaving}
            className="flex-1 lg:flex-none bg-brand-red text-white px-12 py-5 rounded-[2rem] text-[10px] font-black uppercase shadow-glow-red hover:bg-brand-red-deep hover:translate-y-[-4px] transition-all flex items-center justify-center gap-4 active:scale-95 group overflow-hidden relative"
          >
            {isSaving ? <RefreshCcw size={20} className="animate-spin" /> : <Save size={20} className="group-hover:animate-bounce" />}
            <span>{isSaving ? 'Salvando Alterações...' : 'Aplicar Configurações'}</span>
          </button>
        </div>
      </div>

      {/* MODULAR NAVIGATION */}
      <div className="flex items-center gap-2 p-2 bg-white border border-slate-100 rounded-[3rem] shadow-premium overflow-x-auto scrollbar-none max-w-fit">
        {[
          { id: 'geral', label: 'Institucional', icon: Building2 },
          { id: 'fiscal', label: 'Fiscal & Tax', icon: Scale },
          { id: 'logistica', label: 'Operacional', icon: Truck },
          { id: 'api', label: 'Integrações', icon: Globe },
          { id: 'seguranca', label: 'Audit Log', icon: ShieldCheck },
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`flex items-center gap-3 px-10 py-5 rounded-[2.2rem] text-[10px] font-black uppercase tracking-widest transition-all ${
              activeTab === tab.id 
                ? 'bg-brand-navy text-white shadow-2xl scale-[1.05]' 
                : 'text-slate-400 hover:text-brand-navy hover:bg-slate-50'
            }`}
          >
            <tab.icon size={18} className={activeTab === tab.id ? 'text-brand-red' : ''} />
            {tab.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-12">
        
        {/* MAIN CONFIGURATION AREA */}
        <div className="xl:col-span-8 space-y-10 animate-slide-up">
          
          {activeTab === 'geral' && (
            <div className="premium-card p-12 rounded-[4rem] border border-slate-100 bg-white shadow-premium space-y-10">
               <div className="flex items-center gap-6 pb-10 border-b border-slate-50">
                  <div className="w-16 h-16 bg-brand-navy text-white rounded-[1.8rem] flex items-center justify-center shadow-xl group hover:rotate-6 transition-all">
                    <Building2 size={32} />
                  </div>
                  <div>
                    <h3 className="text-xl font-black text-brand-navy uppercase tracking-tighter">Perfil de Identidade</h3>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">Dados mestre da unidade operacional</p>
                  </div>
               </div>

               <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                 <div>
                   <label className={labelClass}>Razão Social Gesla</label>
                   <input type="text" className={inputClass} value={settings.companyName} onChange={e => setSettings({...settings, companyName: e.target.value})} />
                 </div>
                 <div>
                   <label className={labelClass}>CNPJ Matriz</label>
                   <input type="text" className={`${inputClass} font-data`} value={settings.companyCnpj} onChange={e => setSettings({...settings, companyCnpj: e.target.value})} />
                 </div>
                 <div className="md:col-span-2">
                   <label className={labelClass}>E-mail de Notificações Sistêmicas</label>
                   <div className="relative group">
                      <Mail className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-brand-red transition-colors" size={20} />
                      <input type="email" className={`${inputClass} pl-16`} value={settings.notificationEmail} onChange={e => setSettings({...settings, notificationEmail: e.target.value})} />
                   </div>
                 </div>
               </div>
            </div>
          )}

          {activeTab === 'fiscal' && (
            <div className="space-y-10">
              <div className="premium-card p-12 rounded-[4rem] border border-slate-100 bg-white shadow-premium">
                 <div className="flex items-center gap-6 mb-12">
                    <div className="w-16 h-16 bg-brand-red text-white rounded-[1.8rem] flex items-center justify-center shadow-glow-red">
                      <Scale size={32} />
                    </div>
                    <div>
                      <h3 className="text-xl font-black text-brand-navy uppercase tracking-tighter">Compliance de Faturamento</h3>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">Regras para liberação fiscal de cargas</p>
                    </div>
                 </div>

                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <TacticalToggle 
                      label="Obrigatoriedade DIFAL" 
                      description="Exigir anexo de GNRE para não contribuintes"
                      active={settings.requireDifalGuide}
                      onClick={() => toggleSetting('requireDifalGuide')}
                      icon={FileCheck}
                    />
                    <TacticalToggle 
                      label="Comprovante Bancário" 
                      description="Bloquear faturamento sem prova de pagamento"
                      active={settings.requirePaymentProof}
                      onClick={() => toggleSetting('requirePaymentProof')}
                      icon={Zap}
                    />
                    <TacticalToggle 
                      label="Trava de Edição" 
                      description="Impedir alterações após status Faturado"
                      active={settings.lockBilledLoads}
                      onClick={() => toggleSetting('lockBilledLoads')}
                      icon={Lock}
                    />
                    <TacticalToggle 
                      label="Auto-Expedição" 
                      description="Mudar para Saiu após o faturamento"
                      active={settings.autoDispatchAfterBilling}
                      onClick={() => toggleSetting('autoDispatchAfterBilling')}
                      icon={CloudLightning}
                    />
                 </div>
              </div>

              <div className="premium-card p-12 rounded-[4rem] border border-slate-100 bg-white shadow-premium">
                 <h4 className="text-[10px] font-black text-brand-red uppercase tracking-[0.4em] mb-10 flex items-center gap-3">
                   <Layers size={14} /> Matriz Tributária por Estado (DIFAL)
                 </h4>
                 <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-9 gap-4">
                    {UFS.map(uf => (
                      <div key={uf} className="bg-slate-50 p-4 rounded-2xl border border-slate-100 hover:border-brand-red/30 transition-all group">
                        <label className="block text-[10px] font-black text-slate-400 uppercase mb-2 text-center group-hover:text-brand-red">{uf}</label>
                        <input 
                          type="number" 
                          className="w-full bg-white rounded-lg border-none text-[11px] font-black text-brand-navy focus:ring-0 p-2 text-center shadow-inner"
                          value={settings.difalRates[uf] || 0}
                          onChange={e => setSettings({
                            ...settings, 
                            difalRates: { ...settings.difalRates, [uf]: Number(e.target.value) }
                          })}
                        />
                      </div>
                    ))}
                 </div>
              </div>
            </div>
          )}

          {activeTab === 'logistica' && (
            <div className="premium-card p-12 rounded-[4rem] border border-slate-100 bg-white shadow-premium space-y-12">
               <div className="flex items-center gap-6">
                  <div className="w-16 h-16 bg-brand-navy text-white rounded-[1.8rem] flex items-center justify-center shadow-xl">
                    <Truck size={32} />
                  </div>
                  <div>
                    <h3 className="text-xl font-black text-brand-navy uppercase tracking-tighter">Lógica de Portaria</h3>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">Configurações de fluxo operacional</p>
                  </div>
               </div>

               <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                 <div className="space-y-8">
                   <div>
                     <label className={labelClass}>Prefixo de Protocolo (Portaria)</label>
                     <input type="text" className={`${inputClass} !uppercase font-data`} value={settings.portCodePrefix} onChange={e => setSettings({...settings, portCodePrefix: e.target.value.toUpperCase()})} />
                   </div>
                   <div>
                     <label className={labelClass}>Ciclo de Arquivamento (Dias)</label>
                     <input type="number" className={inputClass} value={settings.autoArchiveDays} onChange={e => setSettings({...settings, autoArchiveDays: Number(e.target.value)})} />
                   </div>
                 </div>
                 
                 <div className="bg-slate-900 p-10 rounded-[3rem] shadow-gesla-hard text-white relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-brand-red/10 blur-3xl -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-1000"></div>
                    <div className="relative z-10">
                       <h5 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-6">Operação Padrão</h5>
                       <div className="flex gap-4">
                         {[ShippingType.FOB, ShippingType.CIF].map(type => (
                           <button
                             key={type}
                             type="button"
                             onClick={() => setSettings({...settings, defaultShippingType: type})}
                             className={`flex-1 py-5 rounded-[1.5rem] text-[11px] font-black uppercase tracking-widest border-2 transition-all ${
                               settings.defaultShippingType === type 
                               ? 'bg-brand-red text-white border-brand-red shadow-glow-red scale-105' 
                               : 'bg-white/5 text-slate-500 border-white/5 hover:border-white/20'
                             }`}
                           >
                             {type}
                           </button>
                         ))}
                       </div>
                       <p className="text-[9px] font-bold text-slate-500 uppercase tracking-tighter mt-10 leading-relaxed">
                        Cargas criadas herdarão este parâmetro. Isso reduz o tempo de resposta em 15% por manifesto.
                       </p>
                    </div>
                 </div>
               </div>
            </div>
          )}

          {activeTab === 'api' && (
            <div className="premium-card p-12 rounded-[4rem] border border-slate-100 bg-white shadow-premium space-y-10">
               <div className="flex items-center gap-6">
                  <div className="w-16 h-16 bg-indigo-600 text-white rounded-[1.8rem] flex items-center justify-center shadow-xl">
                    <Globe size={32} />
                  </div>
                  <div>
                    <h3 className="text-xl font-black text-brand-navy uppercase tracking-tighter">Integrações de Dados</h3>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">Conectividade externa e ERP Sync</p>
                  </div>
               </div>

               <div className="space-y-8">
                 <div>
                   <label className={labelClass}>ERP Webhook Endpoint</label>
                   <div className="relative group">
                      <Terminal className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-indigo-600 transition-colors" size={20} />
                      <input 
                        type="url" className={`${inputClass} pl-16 font-data text-xs`}
                        value={settings.erpWebhookUrl}
                        onChange={e => setSettings({...settings, erpWebhookUrl: e.target.value})}
                        placeholder="https://sua-instancia.com/api/webhook"
                      />
                   </div>
                 </div>

                 <div className="p-10 bg-slate-50 rounded-[3rem] border border-slate-100 relative overflow-hidden group">
                    <label className={labelClass}>Access Token (LogiControl API Key)</label>
                    <div className="flex items-center gap-4">
                      <div className="flex-1 relative">
                        <Lock className="absolute left-6 top-1/2 -translate-y-1/2 text-brand-red" size={20} />
                        <input type="password" readOnly className={`${inputClass} pl-16 !bg-white font-data text-xs`} value={settings.apiKey} />
                      </div>
                      <button 
                        onClick={() => { navigator.clipboard.writeText(settings.apiKey); alert('Chave de API copiada para o clipboard.'); }}
                        className="px-8 py-5 bg-brand-navy text-white rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-brand-red transition-all shadow-lg active:scale-95"
                      >
                        Copiar Chave
                      </button>
                    </div>
                    <div className="mt-8 flex items-center gap-4 text-emerald-600">
                       <CloudLightning size={18} />
                       <span className="text-[10px] font-black uppercase tracking-widest">Link Fiscal Certificado e Ativo</span>
                    </div>
                 </div>
               </div>
            </div>
          )}

          {activeTab === 'seguranca' && (
            <div className="premium-card p-12 rounded-[4rem] border border-slate-100 bg-white shadow-premium space-y-8">
               <div className="flex items-center gap-6">
                  <div className="w-16 h-16 bg-brand-navy text-white rounded-[1.8rem] flex items-center justify-center shadow-xl">
                    <History size={32} />
                  </div>
                  <div>
                    <h3 className="text-xl font-black text-brand-navy uppercase tracking-tighter">Trilha de Auditoria</h3>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">Rastreabilidade de alterações críticas</p>
                  </div>
               </div>

               <div className="space-y-4">
                  {[
                    { action: 'ALTERAÇÃO DE ALÍQUOTA', user: 'Adrian Gestor', time: 'Há 2 horas', module: 'Fiscal (PR)' },
                    { action: 'UPDATE DE WEBHOOK', user: 'Adrian Gestor', time: 'Ontem às 18:45', module: 'API Core' },
                    { action: 'NOVA HOMOLOGAÇÃO', user: 'Emilay Silva', time: 'Ontem às 10:20', module: 'Equipe' },
                    { action: 'RESET DE SENHA', user: 'Matheus Oliveira', time: '02 Jan 2025', module: 'Segurança' },
                  ].map((log, i) => (
                    <div key={i} className="p-6 bg-slate-50/50 rounded-3xl border border-slate-100 flex items-center justify-between group hover:bg-white hover:shadow-lg transition-all">
                      <div className="flex items-center gap-5">
                         <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-slate-300 border border-slate-100 group-hover:text-brand-red group-hover:border-brand-red/20 transition-all">
                           <Fingerprint size={20} />
                         </div>
                         <div>
                            <p className="text-[10px] font-black text-brand-navy uppercase">{log.action}</p>
                            <p className="text-[9px] font-bold text-slate-400 uppercase tracking-tighter mt-1">{log.user} • {log.module}</p>
                         </div>
                      </div>
                      <span className="text-[9px] font-black text-slate-300 uppercase">{log.time}</span>
                    </div>
                  ))}
               </div>
               
               <button className="w-full py-5 border-2 border-slate-100 rounded-[1.8rem] text-[10px] font-black text-slate-400 uppercase tracking-widest hover:bg-slate-50 hover:text-brand-navy transition-all mt-6">
                  Carregar Relatório de Auditoria Completo
               </button>
            </div>
          )}
        </div>

        {/* SYSTEM STATUS SIDEBAR (HEALTH DASHBOARD) */}
        <div className="xl:col-span-4 space-y-10 h-fit sticky top-28">
          
          {/* SYSTEM HEALTH HUD */}
          <div className="bg-brand-navy p-10 rounded-[3.5rem] shadow-gesla-hard text-white relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-48 h-48 bg-brand-red/10 blur-[80px] -mr-24 -mt-24 group-hover:scale-150 transition-transform duration-[3000ms]"></div>
            
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-10">
                 <div className="flex items-center gap-3">
                   <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-brand-red">
                     <Activity size={20} className="animate-pulse" />
                   </div>
                   <h4 className="text-[10px] font-black uppercase tracking-[0.4em]">System Health</h4>
                 </div>
                 <span className="text-[8px] font-black text-emerald-500 uppercase tracking-widest border border-emerald-500/30 px-3 py-1 rounded-lg">Operational</span>
              </div>
              
              <div className="space-y-8">
                 <div>
                    <div className="flex justify-between text-[9px] font-black uppercase text-slate-400 mb-3">
                       <span>Database Sync</span>
                       <span className="text-white">99.8%</span>
                    </div>
                    <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                       <div className="h-full bg-emerald-500" style={{ width: '99.8%' }}></div>
                    </div>
                 </div>

                 <div>
                    <div className="flex justify-between text-[9px] font-black uppercase text-slate-400 mb-3">
                       <span>API Response</span>
                       <span className="text-white">124ms</span>
                    </div>
                    <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                       <div className="h-full bg-brand-red" style={{ width: '85%' }}></div>
                    </div>
                 </div>

                 <div className="grid grid-cols-2 gap-4 mt-10">
                    <div className="p-4 bg-white/5 rounded-2xl border border-white/5 flex flex-col items-center">
                       <MonitorSmartphone size={16} className="text-slate-500 mb-2" />
                       <span className="text-[8px] font-black text-slate-400 uppercase">App Core</span>
                       <span className="text-[10px] font-black text-white mt-1">V2.6.0</span>
                    </div>
                    <div className="p-4 bg-white/5 rounded-2xl border border-white/5 flex flex-col items-center">
                       <Database size={16} className="text-slate-500 mb-2" />
                       <span className="text-[8px] font-black text-slate-400 uppercase">Storage</span>
                       <span className="text-[10px] font-black text-white mt-1">54GB Used</span>
                    </div>
                 </div>
              </div>
            </div>
          </div>

          {/* NOTIFICATION HUB PREVIEW */}
          <div className="bg-white p-10 rounded-[3.5rem] border border-slate-100 shadow-premium">
            <div className="flex items-center gap-4 mb-8">
               <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center text-brand-red">
                  <Bell size={20} />
               </div>
               <h4 className="text-[10px] font-black text-brand-navy uppercase tracking-[0.3em]">Gestão de Alertas</h4>
            </div>
            
            <div className="space-y-4">
               {[
                 { label: 'Notificar Novos Manifestos', active: true },
                 { label: 'Alerta de Carga Sem DIFAL', active: true },
                 { label: 'Relatório Semanal Automático', active: false },
               ].map((item, i) => (
                 <div key={i} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
                    <span className="text-[9px] font-black text-slate-400 uppercase truncate pr-4">{item.label}</span>
                    <div className={`w-8 h-4 rounded-full relative transition-all ${item.active ? 'bg-emerald-500' : 'bg-slate-200'}`}>
                       <div className={`absolute top-0.5 w-3 h-3 bg-white rounded-full transition-all ${item.active ? 'right-0.5' : 'left-0.5'}`}></div>
                    </div>
                 </div>
               ))}
            </div>
            
            <button className="w-full mt-6 py-4 bg-slate-900 text-white rounded-2xl text-[9px] font-black uppercase tracking-widest hover:bg-brand-red transition-all active:scale-95 shadow-lg">
               Configurar Canais de Push
            </button>
          </div>
        </div>
      </div>

      {/* SUCCESS TOAST */}
      {showSuccess && (
        <div className="fixed bottom-12 left-1/2 -translate-x-1/2 bg-brand-navy text-white px-12 py-6 rounded-[3rem] shadow-gesla-hard flex items-center gap-6 animate-slide-up z-[200] border border-white/10">
          <div className="w-10 h-10 bg-emerald-500 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-emerald-900/20">
             <CheckCircle2 size={24} />
          </div>
          <div className="flex flex-col">
             <span className="text-[11px] font-black uppercase tracking-widest">Sincronização Completa</span>
             <span className="text-[9px] font-bold text-slate-400 uppercase tracking-tighter">O cérebro operacional foi atualizado com sucesso.</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default Settings;
