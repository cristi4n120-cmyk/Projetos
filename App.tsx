
import React, { useState, useEffect, useCallback } from 'react';
import * as ReactRouterDOM from 'react-router-dom';
const { HashRouter: Router, Routes, Route, Navigate } = ReactRouterDOM;
import Sidebar from './components/Sidebar';
import TopBar from './components/TopBar';
import Dashboard from './components/Dashboard';
import LoadList from './components/LoadList';
import LoadForm from './components/LoadForm';
import UserManagement from './components/UserManagement';
import CarrierManagement from './components/CarrierManagement';
import ClientManagement from './components/ClientManagement';
import MaterialManagement from './components/MaterialManagement';
import Settings from './components/Settings';
import Login from './components/Login';
import { userService } from './services/userService';
import Logo from './components/Logo';
import { ShieldCheck, Cpu, Terminal, Activity } from 'lucide-react';

const BootScreen: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState('Autenticando...');
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    const statuses = [
      { p: 20, t: 'Verificando segurança...' },
      { p: 50, t: 'Sincronizando dados Gesla...' },
      { p: 80, t: 'Carregando módulos Pro...' },
      { p: 100, t: 'Sistema Pronto.' },
    ];

    let statusIdx = 0;
    const interval = setInterval(() => {
      setProgress(prev => {
        const next = prev + 2;
        if (statusIdx < statuses.length && next >= statuses[statusIdx].p) {
          setStatus(statuses[statusIdx].t);
          statusIdx++;
        }
        if (next >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setIsExiting(true);
            setTimeout(onComplete, 800);
          }, 500);
          return 100;
        }
        return next;
      });
    }, 30);
    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div className={`fixed inset-0 z-[9999] bg-[#020617] flex flex-col items-center justify-center p-8 transition-opacity duration-700 ${isExiting ? 'opacity-0' : 'opacity-100'}`}>
      <div className="relative z-10 flex flex-col items-center max-w-sm w-full">
        <Logo white size={180} className="mb-12 drop-shadow-[0_0_20px_rgba(225,29,72,0.3)] animate-float" />
        <div className="w-full space-y-6">
           <div className="flex flex-col items-center gap-3">
              <span className="text-[10px] font-black text-brand-red uppercase tracking-[0.5em] animate-pulse">Iniciando Protocolo</span>
              <p className="text-[11px] font-bold text-white uppercase tracking-widest font-mono text-center h-4">{status}</p>
           </div>
           <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden border border-white/5">
              <div className="h-full bg-brand-red shadow-[0_0_15px_rgba(225,29,72,0.6)] transition-all duration-100 ease-linear" style={{ width: `${progress}%` }}></div>
           </div>
        </div>
      </div>
    </div>
  );
};

const App: React.FC = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(userService.isAuthenticated());
  const [isBooting, setIsBooting] = useState(false);
  const [hasBooted, setHasBooted] = useState(false);

  const checkAuth = useCallback(() => {
    const auth = userService.isAuthenticated();
    if (auth && !isAuthenticated && !hasBooted) {
      setIsBooting(true);
    }
    setIsAuthenticated(auth);
  }, [isAuthenticated, hasBooted]);

  useEffect(() => {
    window.addEventListener('authUpdate', checkAuth);
    window.addEventListener('storage', checkAuth);
    return () => {
      window.removeEventListener('authUpdate', checkAuth);
      window.removeEventListener('storage', checkAuth);
    };
  }, [checkAuth]);

  const handleBootComplete = () => {
    setIsBooting(false);
    setHasBooted(true);
  };

  if (!isAuthenticated) return <Login />;
  if (isBooting) return <BootScreen onComplete={handleBootComplete} />;

  return (
    <Router>
      <div className="flex min-h-screen bg-slate-50">
        <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
        <main className="flex-1 lg:ml-[280px] min-h-screen flex flex-col transition-all">
          <TopBar onOpenSidebar={() => setIsSidebarOpen(true)} />
          <div className="p-4 lg:p-8 max-w-[1600px] mx-auto w-full flex-1">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/loads" element={<LoadList />} />
              <Route path="/loads/new" element={<LoadForm />} />
              <Route path="/loads/edit/:id" element={<LoadForm />} />
              <Route path="/carriers" element={<CarrierManagement />} />
              <Route path="/clients" element={<ClientManagement />} />
              <Route path="/materials" element={<MaterialManagement />} />
              <Route path="/users" element={<UserManagement />} />
              <Route path="/settings" element={<Settings />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </div>
          <footer className="py-4 px-8 border-t border-slate-100 flex flex-col md:flex-row items-center justify-between gap-4">
             <Logo size={50} className="opacity-20 grayscale" />
             <p className="text-[9px] font-bold text-slate-300 uppercase tracking-[0.2em]">Gesla Isolamentos &copy; 2025 • Guarapuava - PR</p>
          </footer>
        </main>
      </div>
    </Router>
  );
};

export default App;
