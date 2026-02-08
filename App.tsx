
import React, { useState, useEffect } from 'react';
import { 
  Users, 
  UserPlus, 
  LayoutDashboard, 
  Settings as SettingsIcon, 
  LogOut, 
  Moon, 
  Sun, 
  Calendar,
  Hotel,
  Info
} from 'lucide-react';
import { Pilgrim, View, AppSettings } from './types';
import { DEFAULT_SETTINGS, HAJJ_TARGET_DATE, translations } from './constants';
import { getCountdown, getHijriDate, getGregorianDate } from './utils';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import PilgrimForm from './components/PilgrimForm';
import PilgrimList from './components/PilgrimList';
import Settings from './components/Settings';
import PilgrimDetails from './components/PilgrimDetails';
import HousingList from './components/HousingList';
import About from './components/About';

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentView, setCurrentView] = useState<View>('dashboard');
  const [selectedPilgrim, setSelectedPilgrim] = useState<Pilgrim | null>(null);
  const [pilgrims, setPilgrims] = useState<Pilgrim[]>([]);
  const [settings, setSettings] = useState<AppSettings>(() => {
    const saved = localStorage.getItem('hajj_settings');
    return saved ? JSON.parse(saved) : DEFAULT_SETTINGS;
  });

  const t = translations[settings.language || 'ar'];
  const isRTL = settings.language === 'ar';

  useEffect(() => {
    document.dir = isRTL ? 'rtl' : 'ltr';
    document.documentElement.lang = settings.language;
  }, [settings.language]);

  useEffect(() => {
    const savedPilgrims = localStorage.getItem('hajj_pilgrims');
    if (savedPilgrims) setPilgrims(JSON.parse(savedPilgrims));
  }, []);

  useEffect(() => {
    localStorage.setItem('hajj_pilgrims', JSON.stringify(pilgrims));
  }, [pilgrims]);

  useEffect(() => {
    localStorage.setItem('hajj_settings', JSON.stringify(settings));
    if (settings.darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [settings]);

  const handleLogin = (user: string, pass: string) => {
    if (user === settings.username && pass === (settings.password || DEFAULT_SETTINGS.password)) {
      setIsAuthenticated(true);
    } else {
      alert(isRTL ? 'اسم المستخدم أو كلمة المرور غير صحيحة' : 'Invalid credentials');
    }
  };

  const logout = () => {
    setIsAuthenticated(false);
    setCurrentView('dashboard');
  };

  const addPilgrim = (pilgrim: Pilgrim) => {
    setPilgrims([...pilgrims, pilgrim]);
    setCurrentView('list');
  };

  const updatePilgrim = (updated: Pilgrim) => {
    setPilgrims(pilgrims.map(p => p.id === updated.id ? updated : p));
    setCurrentView('list');
  };

  const deletePilgrim = (id: string) => {
    if (confirm(isRTL ? 'هل أنت متأكد من حذف هذا الحاج؟' : 'Are you sure?')) {
      setPilgrims(pilgrims.filter(p => p.id !== id));
    }
  };

  const countdown = getCountdown(HAJJ_TARGET_DATE);

  if (!isAuthenticated) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className={`min-h-screen ${settings.darkMode ? 'bg-gray-900 text-white' : 'bg-[#fcfaf7] text-gray-900'} flex flex-col md:flex-row transition-colors duration-300`}>
      {/* Sidebar */}
      <aside className={`w-full md:w-64 ${settings.darkMode ? 'bg-gray-800' : 'bg-[#064e3b]'} text-white shadow-xl flex flex-col no-print shrink-0`}>
        <div className="p-6 text-center border-b border-white/10">
          <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-3">
            <span className="text-3xl">🕋</span>
          </div>
          <h1 className="text-xl font-bold">{isRTL ? 'نظام إدارة الحجاج' : 'Hajj Manager'}</h1>
          <p className="text-[10px] text-amber-200 mt-1 uppercase tracking-widest">{t.moater}</p>
        </div>
        
        <nav className="flex-1 mt-6 px-4 space-y-2 overflow-y-auto no-scrollbar pb-4">
          <button onClick={() => setCurrentView('dashboard')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${currentView === 'dashboard' ? 'bg-amber-700 shadow-lg' : 'hover:bg-white/10'}`}><LayoutDashboard size={20} /><span className="font-medium">{t.dashboard}</span></button>
          <button onClick={() => setCurrentView('list')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${currentView === 'list' ? 'bg-amber-700 shadow-lg' : 'hover:bg-white/10'}`}><Users size={20} /><span className="font-medium">{t.pilgrims_list}</span></button>
          <button onClick={() => setCurrentView('add')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${currentView === 'add' ? 'bg-amber-700 shadow-lg' : 'hover:bg-white/10'}`}><UserPlus size={20} /><span className="font-medium">{t.add_pilgrim}</span></button>
          <button onClick={() => setCurrentView('housing')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${currentView === 'housing' ? 'bg-amber-700 shadow-lg' : 'hover:bg-white/10'}`}><Hotel size={20} /><span className="font-medium">{t.housing}</span></button>
          <button onClick={() => setCurrentView('settings')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${currentView === 'settings' ? 'bg-amber-700 shadow-lg' : 'hover:bg-white/10'}`}><SettingsIcon size={20} /><span className="font-medium">{t.settings}</span></button>
          <button onClick={() => setCurrentView('about')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${currentView === 'about' ? 'bg-amber-700 shadow-lg' : 'hover:bg-white/10'}`}><Info size={20} /><span className="font-medium">{t.about}</span></button>
        </nav>

        <div className="p-6 border-t border-white/10">
          <button onClick={logout} className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-200 hover:bg-red-500/20 hover:text-red-100 transition-all"><LogOut size={20} /><span className="font-medium">{t.logout}</span></button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0">
        <header className={`no-print px-6 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4 border-b ${settings.darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} shadow-sm`}>
          <div className="flex items-center gap-6 overflow-x-auto no-scrollbar">
            <div className="flex items-center gap-2 whitespace-nowrap">
              <Calendar className="text-amber-700" size={18} />
              <div className="text-xs">
                <p className="font-bold">{getHijriDate(settings.hijriOffset)}</p>
                <p className="text-gray-500 dark:text-gray-400">{getGregorianDate()}</p>
              </div>
            </div>
            <div className="h-8 w-px bg-gray-200 dark:bg-gray-700"></div>
            <div className="flex items-center gap-3 whitespace-nowrap">
              <div className="text-xs text-right">
                <p className="text-gray-500 dark:text-gray-400">{isRTL ? 'متبقي لموسم الحج' : 'Left for Hajj'}</p>
                <p className="font-bold text-emerald-800">{countdown.months} {isRTL ? 'أشهر' : 'Months'} & {countdown.days} {isRTL ? 'أيام' : 'Days'}</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4">
             <button onClick={() => setSettings(prev => ({...prev, darkMode: !prev.darkMode}))} className={`p-2 rounded-full ${settings.darkMode ? 'bg-gray-700 text-amber-400' : 'bg-gray-100 text-gray-500'}`}>{settings.darkMode ? <Sun size={20} /> : <Moon size={20} />}</button>
             <div className="flex items-center gap-3">
               <div className="text-right hidden sm:block">
                 <p className="text-xs font-bold">{settings.username}</p>
                 <p className="text-[10px] text-gray-500">{isRTL ? 'عبد الغفور صادق' : 'A. Sadiq'}</p>
               </div>
               <div className="w-9 h-9 rounded-full bg-emerald-800 flex items-center justify-center text-white font-bold text-xs ring-2 ring-amber-500/20 uppercase">
                 {settings.username.substring(0,2)}
               </div>
             </div>
          </div>
        </header>

        <div className="flex-1 p-4 md:p-8 overflow-y-auto">
          {currentView === 'dashboard' && <Dashboard pilgrims={pilgrims} onAdd={() => setCurrentView('add')} />}
          {currentView === 'list' && <PilgrimList pilgrims={pilgrims} onDelete={deletePilgrim} onEdit={(p) => { setSelectedPilgrim(p); setCurrentView('edit'); }} onViewDetails={(p) => { setSelectedPilgrim(p); setCurrentView('details'); }} />}
          {currentView === 'housing' && <HousingList pilgrims={pilgrims} />}
          {currentView === 'add' && <PilgrimForm onSubmit={addPilgrim} onCancel={() => setCurrentView('dashboard')} autoSerial={(pilgrims.length + 1).toString().padStart(3, '0')} />}
          {currentView === 'edit' && selectedPilgrim && <PilgrimForm initialData={selectedPilgrim} onSubmit={updatePilgrim} onCancel={() => setCurrentView('list')} />}
          {currentView === 'details' && selectedPilgrim && <PilgrimDetails pilgrim={selectedPilgrim} onBack={() => setCurrentView('list')} onEdit={() => setCurrentView('edit')} onDelete={() => { deletePilgrim(selectedPilgrim.id); setCurrentView('list'); }} />}
          {currentView === 'settings' && <Settings settings={settings} onUpdate={setSettings} />}
          {currentView === 'about' && <About />}
        </div>
      </main>
    </div>
  );
};

export default App;
