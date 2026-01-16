
import React from 'react';
import * as ReactRouterDOM from 'react-router-dom';
const { useNavigate } = ReactRouterDOM;
import { 
  MapPin, 
  Truck,
  Printer,
  ChevronRight,
  AlertCircle,
  Clock,
  CheckCircle2,
  Package,
  ArrowRight,
  Trash2
} from 'lucide-react';
import { Load, LoadStatus, ClientType, ShippingType, UserRole } from '../types';
import { loadService } from '../services/loadService';
import { userService } from '../services/userService';

interface KanbanBoardProps {
  loads: Load[];
  onUpdateStatus: (id: string, nextStatus: LoadStatus) => void;
  onDelete: (id: string) => void;
}

const KanbanBoard: React.FC<KanbanBoardProps> = ({ loads, onUpdateStatus, onDelete }) => {
  const navigate = useNavigate();
  const currentUser = userService.getCurrentUser();
  const isAdmin = currentUser.role === UserRole.ADMIN;
  const isViewer = currentUser.role === UserRole.VIEWER;

  const columns: { title: string; status: LoadStatus; color: string; progress: number }[] = [
    { title: 'Trânsito', status: LoadStatus.TRANSIT, color: '#94a3b8', progress: 20 },
    { title: 'Pátio', status: LoadStatus.ARRIVED, color: '#fbbf24', progress: 40 },
    { title: 'Identificado', status: LoadStatus.IDENTIFIED, color: '#6366f1', progress: 60 },
    { title: 'Faturado', status: LoadStatus.BILLED, color: '#10b981', progress: 80 },
    { title: 'Expedido', status: LoadStatus.DISPATCHED, color: '#020617', progress: 100 },
  ];

  const handleMove = (e: React.MouseEvent, id: string, currentStatus: LoadStatus) => {
    e.stopPropagation();
    const statusOrder = [LoadStatus.TRANSIT, LoadStatus.ARRIVED, LoadStatus.IDENTIFIED, LoadStatus.BILLED, LoadStatus.DISPATCHED];
    const currentIndex = statusOrder.indexOf(currentStatus);
    const nextIndex = currentIndex + 1;
    if (nextIndex < statusOrder.length) onUpdateStatus(id, statusOrder[nextIndex]);
  };

  const handleDelete = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    onDelete(id);
  };

  return (
    <div className="flex gap-6 overflow-x-auto pb-8 h-[calc(100vh-280px)] scrollbar-none snap-x snap-mandatory">
      {columns.map((col, idx) => {
        const columnLoads = loads.filter(l => l.status === col.status);
        return (
          <div key={col.status} className="flex-shrink-0 w-[300px] flex flex-col gap-5 snap-start group/col">
            {/* COLUMN HEADER */}
            <div className="flex items-center justify-between px-3">
              <div className="flex items-center gap-3">
                <div className="w-2.5 h-2.5 rounded-full shadow-sm" style={{ backgroundColor: col.color }}></div>
                <h3 className="text-[11px] font-black text-brand-navy uppercase tracking-[0.2em]">{col.title}</h3>
              </div>
              <span className="text-[10px] font-black text-slate-400 font-data bg-white px-3 py-1 rounded-full border border-slate-100 shadow-sm">
                {columnLoads.length}
              </span>
            </div>

            {/* DROP AREA */}
            <div className="flex-1 bg-slate-50/50 rounded-[2.5rem] p-3 space-y-4 overflow-y-auto scrollbar-none border border-transparent group-hover/col:border-slate-200 group-hover/col:bg-slate-50 transition-all duration-500">
              {columnLoads.map((load, lIdx) => {
                const isFiscalAlert = load.clientType === ClientType.NON_CONTRIBUTOR && (!load.paymentProof || !load.difalGuide);

                return (
                  <div 
                    key={load.id} 
                    onClick={() => navigate(`/loads/edit/${load.id}`)}
                    className={`bg-white p-5 rounded-[2rem] border-2 transition-all group/card cursor-pointer active:scale-[0.97] hover:shadow-xl relative overflow-hidden animate-slide-up ${
                      isFiscalAlert ? 'border-brand-red shadow-glow-red animate-pulse' : 'border-white hover:border-brand-red/10'
                    }`}
                    style={{ animationDelay: `${lIdx * 0.1}s` }}
                  >
                    {/* Progress Bar Sutil */}
                    <div className="absolute top-0 left-0 h-1 bg-slate-100 w-full overflow-hidden">
                       <div className="h-full transition-all duration-1000 ease-out" style={{ width: `${col.progress}%`, backgroundColor: col.color }}></div>
                    </div>

                    <div className="flex justify-between items-start mb-4">
                       <span className="font-data text-[10px] font-black text-brand-red uppercase tracking-tighter">{load.portCode}</span>
                       <div className="flex gap-1">
                          {isFiscalAlert && (
                            <div className="w-6 h-6 bg-brand-red text-white rounded-lg flex items-center justify-center animate-bounce shadow-glow-red">
                              <AlertCircle size={14} />
                            </div>
                          )}
                          <button 
                            onClick={(e) => { e.stopPropagation(); loadService.downloadManifest(load); }} 
                            className="p-1.5 text-slate-300 hover:text-brand-navy hover:bg-slate-50 rounded-lg transition-all opacity-0 group-hover/card:opacity-100"
                            title="Imprimir"
                          >
                            <Printer size={14} />
                          </button>
                          {!isViewer && (isAdmin || load.status === LoadStatus.TRANSIT) && (
                            <button 
                              onClick={(e) => handleDelete(e, load.id)}
                              className="p-1.5 text-slate-300 hover:text-brand-red hover:bg-slate-50 rounded-lg transition-all opacity-0 group-hover/card:opacity-100"
                              title="Excluir"
                            >
                              <Trash2 size={14} />
                            </button>
                          )}
                       </div>
                    </div>

                    <h4 className="font-black uppercase text-xs leading-tight text-brand-navy group-hover/card:text-brand-red transition-colors mb-4 line-clamp-2">
                      {load.client}
                    </h4>
                    
                    <div className="space-y-2 mb-5">
                      <div className="flex items-center gap-3 text-[10px] font-bold text-slate-400 uppercase">
                        <Truck size={12} className="shrink-0 text-slate-300" /> 
                        <span className="truncate">{load.carrier || 'Logística Própria'}</span>
                      </div>
                      <div className="flex items-center gap-3 text-[10px] font-bold text-slate-400 uppercase">
                        <MapPin size={12} className="shrink-0 text-brand-red" /> 
                        <span className="truncate">{load.destinationCity} / {load.destinationUF}</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-slate-50">
                      <div className="flex items-center gap-2">
                        <span className={`text-[8px] font-black px-2.5 py-1 rounded-lg uppercase tracking-widest ${
                          load.shippingType === ShippingType.FOB ? 'bg-orange-50 text-orange-600' : 'bg-brand-navy text-white'
                        }`}>
                          {load.shippingType}
                        </span>
                        {load.hasDifal && (
                          <span className="text-[8px] font-black bg-brand-red/10 text-brand-red px-2.5 py-1 rounded-lg uppercase tracking-widest">
                            DIFAL
                          </span>
                        )}
                      </div>
                      
                      {col.status !== LoadStatus.DISPATCHED && (
                        <button 
                          onClick={(e) => handleMove(e, load.id, load.status)}
                          className="w-9 h-9 flex items-center justify-center rounded-xl bg-slate-900 text-white hover:bg-brand-red hover:shadow-glow-red transition-all group/btn active:translate-x-1"
                        >
                          <ArrowRight size={16} className="group-hover/btn:translate-x-0.5 transition-transform" />
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
              
              {columnLoads.length === 0 && (
                <div className="h-32 flex flex-col items-center justify-center opacity-10 grayscale py-10">
                   <Package size={32} className="mb-2" />
                   <span className="text-[9px] font-black uppercase tracking-[0.3em]">Vazio</span>
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default KanbanBoard;
