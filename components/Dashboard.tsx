
import React, { useMemo } from 'react';
import * as ReactRouterDOM from 'react-router-dom';
const { useNavigate } = ReactRouterDOM;
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line
} from 'recharts';
import { 
  Activity, Zap, TrendingUp, CheckCircle2, Timer, 
  Globe, ShieldAlert, Package, Boxes, TrendingDown, Layers, Map as MapIcon, ShieldCheck, ArrowUpRight
} from 'lucide-react';
import { loadService } from '../services/loadService';
import { userService } from '../services/userService';
import { LoadStatus, ClientType } from '../types';

const Sparkline = ({ data, color }: { data: any[], color: string }) => (
  <div className="h-6 w-16 lg:w-20">
    <ResponsiveContainer width="100%" height="100%">
      <LineChart data={data}>
        <Line type="monotone" dataKey="value" stroke={color} strokeWidth={1.5} dot={false} isAnimationActive={true} />
      </LineChart>
    </ResponsiveContainer>
  </div>
);

const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const loads = loadService.getLoads();
  const currentUser = userService.getCurrentUser();
  
  const stats = useMemo(() => {
    const activeLoads = loads.filter(l => l.status !== LoadStatus.CANCELLED);
    const fiscalDangerLoads = activeLoads.filter(l => 
      (l.hasDifal || l.clientType === ClientType.NON_CONTRIBUTOR) && 
      (!l.paymentProof || !l.difalGuide)
    );
    const complianceRate = activeLoads.length > 0 
      ? Math.round(((activeLoads.length - fiscalDangerLoads.length) / activeLoads.length) * 100) 
      : 100;

    const ufMap: Record<string, number> = {};
    activeLoads.forEach(l => {
      ufMap[l.destinationUF] = (ufMap[l.destinationUF] || 0) + 1;
    });
    const ufData = Object.entries(ufMap)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 5);

    return {
      active: activeLoads.length,
      transit: loads.filter(l => l.status === LoadStatus.TRANSIT).length,
      arrived: loads.filter(l => l.status === LoadStatus.ARRIVED).length,
      billed: loads.filter(l => l.status === LoadStatus.BILLED).length,
      fiscalDanger: fiscalDangerLoads.length,
      complianceRate,
      ufData,
      leadTime: "12.4h"
    };
  }, [loads]);

  const statusData = [
    { name: 'TRÂN', value: stats.transit },
    { name: 'PÁTIO', value: stats.arrived },
    { name: 'FATUR', value: stats.billed },
    { name: 'EXPED', value: loads.filter(l => l.status === LoadStatus.DISPATCHED).length },
  ];

  const sparkData = [{ value: 10 }, { value: 15 }, { value: 12 }, { value: 25 }, { value: 20 }, { value: 30 }];

  return (
    <div className="space-y-6 lg:space-y-10 pb-16 animate-fade-in">
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-6">
        <div className="space-y-2 lg:space-y-3">
          <div className="flex items-center gap-2">
            <div className="bg-brand-navy px-3 py-1 rounded-full border border-white/5 flex items-center gap-1.5 shadow-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-red animate-pulse"></span>
              <span className="text-[8px] font-black text-white uppercase tracking-widest">Real-Time Ops</span>
            </div>
            <span className="text-slate-300 text-[8px] font-bold uppercase tracking-widest">Unidade PR-01</span>
          </div>
          <h1 className="text-2xl lg:text-3xl font-black text-brand-navy uppercase tracking-tighter leading-tight">
            Terminal de <span className="text-brand-red italic underline decoration-brand-red/10 underline-offset-4">Controle</span>
          </h1>
          <p className="text-slate-500 text-xs font-medium">LogiControl Central • <span className="text-brand-navy font-bold">{currentUser.name}</span></p>
        </div>
        
        <div className="flex items-center gap-3 w-full lg:w-auto">
          <button onClick={() => navigate('/loads')} className="flex-1 lg:flex-none px-6 py-3.5 rounded-2xl bg-white border border-slate-200 text-brand-navy text-[10px] font-black uppercase tracking-widest hover:bg-slate-50 transition-all flex items-center justify-center gap-2 shadow-sm">
            <Boxes size={16} /> Ver Fluxo
          </button>
          <button onClick={() => navigate('/loads/new')} className="flex-1 lg:flex-none bg-brand-red text-white px-8 py-3.5 rounded-2xl text-[10px] font-black uppercase shadow-glow-red hover:bg-brand-red-deep transition-all flex items-center justify-center gap-2 group active:scale-95">
            <Zap size={16} fill="currentColor" className="group-hover:animate-pulse" /> 
            <span>Novo Manifesto</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-8">
        {[
          { label: 'Eficiência', val: `${stats.complianceRate}%`, icon: <CheckCircle2 />, trend: '+2%', up: true, color: 'text-brand-navy' },
          { label: 'Tempo Pátio', val: stats.leadTime, icon: <Timer />, trend: '-10%', up: true, color: 'text-brand-navy' },
          { label: 'Pendências', val: stats.fiscalDanger, icon: <ShieldAlert />, trend: 'Atenção', up: false, danger: stats.fiscalDanger > 0, color: 'text-brand-red' },
          { label: 'Ativos', val: stats.active, icon: <Package />, trend: '+5', up: true, color: 'text-brand-navy' },
        ].map((kpi, i) => (
          <div key={i} className="premium-card p-5 lg:p-8 rounded-[2rem] lg:rounded-[2.5rem] flex flex-col justify-between h-36 lg:h-44 group">
            <div className="flex justify-between items-start">
              <div className={`p-2.5 lg:p-3 rounded-xl lg:rounded-2xl ${kpi.danger ? 'bg-brand-red text-white shadow-glow-red' : 'bg-slate-50 text-slate-400 group-hover:bg-brand-navy group-hover:text-white'} transition-all`}>
                {React.cloneElement(kpi.icon as React.ReactElement<any>, { size: 18 })}
              </div>
              <Sparkline data={sparkData} color={kpi.danger ? '#e11d48' : '#cbd5e1'} />
            </div>
            <div>
              <div className="flex items-center justify-between mb-0.5">
                <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest">{kpi.label}</p>
                <span className={`text-[7px] font-black uppercase ${kpi.up ? 'text-emerald-500' : 'text-brand-red'}`}>{kpi.trend}</span>
              </div>
              <h3 className={`text-xl lg:text-2xl font-black font-data tracking-tighter ${kpi.danger ? 'text-brand-red' : 'text-brand-navy'}`}>{kpi.val}</h3>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 lg:gap-10">
        <div className="xl:col-span-8 premium-card p-6 lg:p-8 rounded-[2rem] lg:rounded-[3rem] bg-white shadow-sm h-[450px] lg:h-[500px] flex flex-col">
          <div className="flex justify-between items-center mb-10">
            <div className="flex items-center gap-3">
              <Activity size={20} className="text-brand-red" />
              <h3 className="text-[10px] font-black text-brand-navy uppercase tracking-[0.2em]">Volume Operacional</h3>
            </div>
            <div className="flex gap-1 p-1 bg-slate-50 rounded-xl border border-slate-100">
               <button className="px-3 py-1.5 text-[8px] font-black uppercase bg-white text-brand-navy shadow-sm rounded-lg">Manifestos</button>
            </div>
          </div>
          <div className="flex-1 w-full min-h-0">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={statusData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#e11d48" stopOpacity={0.15}/>
                    <stop offset="95%" stopColor="#e11d48" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 8, fontWeight: '800', fill: '#94a3b8' }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 8, fontWeight: '700', fill: '#94a3b8' }} />
                <Tooltip 
                  contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 30px rgba(0,0,0,0.1)', padding: '12px' }}
                  labelStyle={{ fontSize: '8px', fontWeight: '900', color: '#e11d48', marginBottom: '4px', textTransform: 'uppercase' }}
                />
                <Area type="monotone" dataKey="value" stroke="#e11d48" strokeWidth={3} fillOpacity={1} fill="url(#areaGradient)" animationDuration={1000} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="xl:col-span-4 premium-card p-6 lg:p-8 rounded-[2rem] lg:rounded-[3rem] bg-white shadow-sm flex flex-col">
          <div className="flex items-center gap-3 mb-10">
            <MapIcon size={20} className="text-brand-navy" />
            <h3 className="text-[10px] font-black text-brand-navy uppercase tracking-[0.2em]">Destinos Master</h3>
          </div>
          <div className="space-y-6 flex-1 overflow-y-auto pr-1 scrollbar-none">
            {stats.ufData.map((uf, i) => (
              <div key={uf.name} className="space-y-2">
                <div className="flex justify-between text-[10px] font-black uppercase tracking-tight">
                  <span className="text-brand-navy">{uf.name}</span>
                  <span className="text-slate-400 font-data">{uf.value} CARGAS</span>
                </div>
                <div className="h-1.5 w-full bg-slate-50 rounded-full overflow-hidden border border-slate-100">
                  <div className="h-full bg-brand-navy rounded-full transition-all duration-1000 ease-out" style={{ width: `${(uf.value / (stats.active || 1)) * 100}%` }}></div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-10 p-6 bg-brand-navy text-white rounded-3xl relative overflow-hidden group shadow-lg">
             <div className="absolute top-0 right-0 w-24 h-24 bg-brand-red/10 blur-2xl -mr-12 -mt-12 transition-transform duration-700 group-hover:scale-125"></div>
             <div className="relative z-10 flex justify-between items-center">
                <div>
                   <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest mb-1">Performance</p>
                   <p className="text-lg font-black font-data tracking-tighter">+12%</p>
                </div>
                <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center border border-white/5 text-brand-red"><TrendingUp size={18} /></div>
             </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-8">
        {[
          { label: 'Segurança', val: '256-bit AES Ativo', icon: <ShieldCheck className="text-emerald-500" /> },
          { label: 'Sincronização', val: 'Nó Guarapuava Online', icon: <Globe className="text-blue-500" /> },
          { label: 'Protocolo', val: 'Fiscal v2.6 Ready', icon: <Layers className="text-brand-red" /> }
        ].map((item, i) => (
          <div key={i} className="bg-white/40 p-5 rounded-[1.5rem] lg:rounded-[2rem] border border-slate-100 flex items-center gap-4 transition-all hover:bg-white">
            <div className="w-10 h-10 bg-white rounded-xl shadow-sm flex items-center justify-center border border-slate-100 shrink-0">{item.icon}</div>
            <div className="min-w-0">
              <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">{item.label}</p>
              <p className="text-[9px] lg:text-[10px] font-bold text-brand-navy uppercase truncate">{item.val}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
