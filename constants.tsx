
import React from 'react';
import { 
  LayoutDashboard, 
  Truck, 
  Settings, 
  MapPin,
  ClipboardCheck,
  FileCheck2,
  LogOut,
  Ban,
  Users,
  Navigation,
  Building2,
  Briefcase,
  Package,
  FileBarChart,
  UserCog,
  ShieldCheck,
  Globe
} from 'lucide-react';
import { LoadStatus } from './types';

export const COLORS = {
  navy: '#0a1128',
  red: '#ce1126',
  slate: '#64748b'
};

export const UFS = [
  'AC', 'AL', 'AP', 'AM', 'BA', 'CE', 'DF', 'ES', 'GO', 'MA', 'MT', 'MS', 'MG', 
  'PA', 'PB', 'PR', 'PE', 'PI', 'RJ', 'RN', 'RS', 'RO', 'RR', 'SC', 'SP', 'SE', 'TO'
];

export const PAYMENT_TERMS = ['7 dias', '14 dias', '28 dias', '30 dias', '60 dias', '90 dias'];

export interface NavGroup {
  label: string;
  items: {
    name: string;
    path: string;
    icon: React.ReactNode;
  }[];
}

export const NAVIGATION_GROUPS: NavGroup[] = [
  {
    label: 'Relatórios & BI',
    items: [
      { name: 'Dashboard', path: '/', icon: <LayoutDashboard size={20} /> },
    ]
  },
  {
    label: 'Operacional',
    items: [
      { name: 'Controle de Cargas', path: '/loads', icon: <Truck size={20} /> },
    ]
  },
  {
    label: 'Cadastros Base',
    items: [
      { name: 'Clientes', path: '/clients', icon: <Briefcase size={20} /> },
      { name: 'Transportadoras', path: '/carriers', icon: <Building2 size={20} /> },
      { name: 'Materiais (SKU)', path: '/materials', icon: <Package size={20} /> },
    ]
  },
  {
    label: 'Administração',
    items: [
      { name: 'Equipe Gesla', path: '/users', icon: <Users size={20} /> },
      { name: 'Configurações', path: '/settings', icon: <Settings size={20} /> },
    ]
  }
];

export const STATUS_COLORS: Record<LoadStatus, string> = {
  [LoadStatus.TRANSIT]: 'bg-slate-100 text-slate-600 border-slate-200',
  [LoadStatus.ARRIVED]: 'bg-amber-100 text-amber-800 border-amber-200',
  [LoadStatus.IDENTIFIED]: 'bg-blue-100 text-blue-800 border-blue-200',
  [LoadStatus.BILLED]: 'bg-emerald-100 text-emerald-800 border-emerald-200',
  [LoadStatus.DISPATCHED]: 'bg-slate-800 text-white border-slate-900',
  [LoadStatus.CANCELLED]: 'bg-red-100 text-red-800 border-red-200',
};

export const STATUS_ICONS: Record<LoadStatus, React.ReactNode> = {
  [LoadStatus.TRANSIT]: <Navigation size={14} />,
  [LoadStatus.ARRIVED]: <MapPin size={14} />,
  [LoadStatus.IDENTIFIED]: <ClipboardCheck size={14} />,
  [LoadStatus.BILLED]: <FileCheck2 size={14} />,
  [LoadStatus.DISPATCHED]: <LogOut size={14} />,
  [LoadStatus.CANCELLED]: <Ban size={14} />,
};
