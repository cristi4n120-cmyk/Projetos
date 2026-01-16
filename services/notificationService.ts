
import { Notification } from '../types';

const STORAGE_KEY = 'gesla_notifications';

const defaultNotifications: Notification[] = [
  {
    id: 'n1',
    title: 'Nova Carga Identificada',
    description: 'Manifesto GSL-25-045 foi identificado na portaria.',
    type: 'success',
    time: 'Agora',
    read: false
  },
  {
    id: 'n2',
    title: 'Pendência Fiscal Detectada',
    description: 'Cliente Energias S.A requer guia DIFAL para faturamento.',
    type: 'danger',
    time: 'Há 15 min',
    read: false
  },
  {
    id: 'n3',
    title: 'Atraso de Coleta',
    description: 'Transportadora Sul Log informa atraso de 2h na Unidade PR-01.',
    type: 'warning',
    time: 'Há 1h',
    read: true
  },
  {
    id: 'n4',
    title: 'Atualização do Sistema',
    description: 'Módulo LogiControl Pro atualizado para v2.6.0.',
    type: 'info',
    time: 'Ontem',
    read: true
  }
];

export const notificationService = {
  getNotifications: (): Notification[] => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : defaultNotifications;
  },

  markAsRead: (id: string) => {
    const current = notificationService.getNotifications();
    const updated = current.map(n => n.id === id ? { ...n, read: true } : n);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    window.dispatchEvent(new Event('notificationsChanged'));
  },

  markAllAsRead: () => {
    const current = notificationService.getNotifications();
    const updated = current.map(n => ({ ...n, read: true }));
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    window.dispatchEvent(new Event('notificationsChanged'));
  },

  addNotification: (notif: Omit<Notification, 'id' | 'read' | 'time'>) => {
    const current = notificationService.getNotifications();
    const newNotif: Notification = {
      ...notif,
      id: Math.random().toString(36).substr(2, 9),
      time: 'Agora',
      read: false
    };
    const updated = [newNotif, ...current];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    window.dispatchEvent(new Event('notificationsChanged'));
    // Simple alert for simulation
    console.log('Nova notificação:', notif.title);
  }
};
