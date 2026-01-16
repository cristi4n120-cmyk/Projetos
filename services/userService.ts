
import { User, UserRole } from '../types';

const STORAGE_KEY = 'gesla_users_v2';
const SESSION_KEY = 'gesla_session_active';

export interface UserExtended extends User {
  password?: string;
  department?: string;
  lastActivity?: string;
}

const defaultUsers: UserExtended[] = [
  { 
    id: '1', 
    name: 'Adrian Gestor', 
    email: 'adrian@geslaisolamentos.com', 
    role: UserRole.ADMIN, 
    password: 'admin', 
    username: 'adrian',
    department: 'Diretoria Executiva',
    lastActivity: 'Agora'
  },
  { 
    id: '2', 
    name: 'Emilay Silva', 
    email: 'emilay@geslaisolamentos.com', 
    role: UserRole.OPERATOR, 
    password: 'gesla', 
    username: 'emilay',
    department: 'Logística Portaria',
    lastActivity: 'Há 5 min'
  },
  { 
    id: '3', 
    name: 'Matheus Oliveira', 
    email: 'matheus@geslaisolamentos.com', 
    role: UserRole.OPERATOR, 
    password: 'gesla', 
    username: 'matheus',
    department: 'Faturamento Fiscal',
    lastActivity: 'Ontem'
  }
];

const getStoredUsers = (): UserExtended[] => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : defaultUsers;
  } catch {
    return defaultUsers;
  }
};

const notifyAuthChange = () => {
  window.dispatchEvent(new Event('authUpdate'));
  window.dispatchEvent(new Event('storage'));
};

export const userService = {
  getUsers: () => getStoredUsers().map(({ password, ...user }) => user),
  
  isAuthenticated: () => {
    try {
      const session = localStorage.getItem(SESSION_KEY);
      if (!session) return false;
      const user = JSON.parse(session);
      return !!(user && user.id && user.name);
    } catch {
      return false;
    }
  },

  login: (username: string, password: string): User | null => {
    const users = getStoredUsers();
    const user = users.find(u => 
      u.username?.toLowerCase() === username.trim().toLowerCase() && 
      u.password === password
    );
    
    if (user) {
      const { password: _, ...userSafe } = user;
      localStorage.setItem(SESSION_KEY, JSON.stringify(userSafe));
      notifyAuthChange();
      return userSafe;
    }
    return null;
  },

  getCurrentUser: (): UserExtended => {
    try {
      const session = localStorage.getItem(SESSION_KEY);
      if (session) return JSON.parse(session);
    } catch {}
    return defaultUsers[0];
  },

  logout: () => {
    localStorage.removeItem(SESSION_KEY);
    notifyAuthChange();
  },

  isAdmin: () => userService.getCurrentUser().role === UserRole.ADMIN,

  setCurrentUser: (id: string) => {
    const users = getStoredUsers();
    const user = users.find(u => u.id === id);
    if (user) {
      const { password: _, ...userSafe } = user;
      localStorage.setItem(SESSION_KEY, JSON.stringify(userSafe));
      notifyAuthChange();
    }
  },

  addUser: (userData: Partial<UserExtended>) => {
    const users = getStoredUsers();
    const newUser: UserExtended = {
      id: Math.random().toString(36).substr(2, 9),
      name: '',
      email: '',
      role: UserRole.OPERATOR,
      ...userData,
      username: userData.name?.toLowerCase().split(' ')[0].normalize("NFD").replace(/[\u0300-\u036f]/g, "") || 'user',
      password: 'gesla',
      lastActivity: 'Recém Criado'
    };
    const updatedUsers = [...users, newUser];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedUsers));
    window.dispatchEvent(new Event('userChanged'));
  },

  updateUser: (id: string, userData: Partial<UserExtended>) => {
    const users = getStoredUsers();
    const updatedUsers = users.map(u => u.id === id ? { ...u, ...userData } : u);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedUsers));
    window.dispatchEvent(new Event('userChanged'));
  },

  deleteUser: (id: string) => {
    const users = getStoredUsers();
    const updatedUsers = users.filter(u => u.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedUsers));
    window.dispatchEvent(new Event('userChanged'));
  }
};
