
import { Carrier } from '../types';

let carriers: Carrier[] = [
  {
    id: 'c1',
    name: 'TransLog Gesla Nacional',
    cnpj: '12.345.678/0001-99',
    contact: 'Marcos Silveira',
    email: 'logistica@translog.com',
    phone: '(41) 3344-5566',
    status: 'Ativo',
    fleetType: 'Pesada / Carretas'
  },
  {
    id: 'c2',
    name: 'Expresso Rápido Sul',
    cnpj: '98.765.432/0001-00',
    contact: 'Ana Paula',
    email: 'comercial@expressors.com.br',
    phone: '(51) 98877-6655',
    status: 'Ativo',
    fleetType: 'Leve / Utilitários'
  }
];

export const carrierService = {
  getCarriers: () => [...carriers],
  
  getCarrierById: (id: string) => carriers.find(c => c.id === id),
  
  saveCarrier: (data: Partial<Carrier>) => {
    if (data.id) {
      carriers = carriers.map(c => c.id === data.id ? { ...c, ...data } as Carrier : c);
      return carriers.find(c => c.id === data.id);
    } else {
      const newCarrier: Carrier = {
        ...data as Carrier,
        id: Math.random().toString(36).substr(2, 9),
        status: data.status || 'Ativo'
      };
      carriers = [newCarrier, ...carriers];
      return newCarrier;
    }
  },
  
  deleteCarrier: (id: string) => {
    carriers = carriers.filter(c => c.id !== id);
  },

  toggleStatus: (id: string) => {
    carriers = carriers.map(c => 
      c.id === id ? { ...c, status: c.status === 'Ativo' ? 'Inativo' : 'Ativo' } : c
    );
  }
};
