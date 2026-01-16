
import { Material } from '../types';

let materials: Material[] = [
  { id: 'm1', code: 'ISO-PREM-450', description: 'Isolante Térmico Premium Alta Densidade 450mm', unit: 'MT', category: 'Isolantes', status: 'Ativo' },
  { id: 'm2', code: 'FIX-GALV-012', description: 'Parafuso Autobrocante Galvanizado 12mm', unit: 'CX', category: 'Fixação', status: 'Ativo' },
  { id: 'm3', code: 'TERM-REF-GOLD', description: 'Manta Térmica Reflexiva Gold Edition', unit: 'RL', category: 'Térmicos', status: 'Ativo' },
  { id: 'm4', code: 'ACAB-ALUM-PT', description: 'Cantoneira de Alumínio Pintura Eletrostática Preta', unit: 'UN', category: 'Acabamentos', status: 'Ativo' },
  { id: 'm5', code: 'ISO-ROCK-600', description: 'Lã de Rocha Industrial 600mm x 50mm', unit: 'MT', category: 'Isolantes', status: 'Ativo' }
];

export const materialService = {
  getMaterials: () => [...materials],
  
  getMaterialByCode: (code: string) => materials.find(m => m.code === code),
  
  saveMaterial: (data: Partial<Material>) => {
    if (data.id) {
      materials = materials.map(m => m.id === data.id ? { ...m, ...data } as Material : m);
      return materials.find(m => m.id === data.id);
    } else {
      const newMaterial: Material = {
        code: '',
        description: '',
        unit: 'UN',
        category: '',
        ...data as Material,
        id: Math.random().toString(36).substr(2, 9),
        status: data.status || 'Ativo'
      };
      materials = [newMaterial, ...materials];
      return newMaterial;
    }
  },
  
  deleteMaterial: (id: string) => {
    materials = materials.filter(m => m.id !== id);
  }
};
