
import { Client, ClientType } from '../types';

let clients: Client[] = [
  {
    id: 'cl1',
    name: 'SolarTech Brasil Sistemas de Energia',
    cnpj: '11.222.333/0001-44',
    contact: 'Roberto Carlos Silveira',
    email: 'compras@solartech.com.br',
    phone: '(41) 99988-7766',
    type: ClientType.CONTRIBUTOR,
    address: 'Av. das Industrias, 1500 - Bloco C - Curitiba/PR'
  },
  {
    id: 'cl2',
    name: 'Energia Viva Distribuidora Nacional',
    cnpj: '55.444.333/0001-22',
    contact: 'Fernanda Lima Oliveira',
    email: 'recebimento@energiaviva.com',
    phone: '(11) 3322-1100',
    type: ClientType.NON_CONTRIBUTOR,
    address: 'Rua Principal, 10 - Galpão 02 - São Paulo/SP'
  },
  {
    id: 'cl3',
    name: 'Indústria de Vidros Guarapuava',
    cnpj: '33.555.666/0001-88',
    contact: 'João Maurício',
    email: 'logistica@vidrosguarapuava.com.br',
    phone: '(42) 3622-4455',
    type: ClientType.CONTRIBUTOR,
    address: 'PR-466, KM 05 - Distrito Industrial - Guarapuava/PR'
  }
];

export const clientService = {
  getClients: () => [...clients],
  
  getClientById: (id: string) => clients.find(c => c.id === id),
  
  saveClient: (data: Partial<Client>) => {
    if (data.id) {
      clients = clients.map(c => c.id === data.id ? { ...c, ...data } as Client : c);
      return clients.find(c => c.id === data.id);
    } else {
      const newClient: Client = {
        ...data as Client,
        id: Math.random().toString(36).substr(2, 9),
      };
      clients = [newClient, ...clients];
      return newClient;
    }
  },
  
  deleteClient: (id: string) => {
    clients = clients.filter(c => c.id !== id);
  }
};
