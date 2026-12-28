import React, { createContext, useContext, useEffect, useState } from 'react';
import { Language, Vehicle } from '../types';
import { TRANSLATIONS } from '../i18n/translations';

interface ToastItem {
  id: string;
  message: string;
  type: 'success' | 'info' | 'warning';
}

interface SearchFilters {
  query: string;
  brand: string;
  location: string;
  fuelType: string;
  maxPrice: number | null;
  category: string;
}

interface AppContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  t: (key: string) => string;
  darkMode: boolean;
  toggleDarkMode: () => void;
  favorites: string[];
  toggleFavorite: (vehicleId: string, name?: string) => void;
  compareIds: string[];
  toggleCompare: (vehicleId: string, name?: string) => void;
  clearCompare: () => void;
  activeVehicle: Vehicle | null;
  setActiveVehicle: (v: Vehicle | null) => void;
  compareDrawerOpen: boolean;
  setCompareDrawerOpen: (open: boolean) => void;
  authModalMode: 'signin' | 'signup' | null;
  setAuthModalMode: (mode: 'signin' | 'signup' | null) => void;
  demoModalOpen: boolean;
  setDemoModalOpen: (open: boolean) => void;
  searchFilters: SearchFilters;
  setSearchFilters: React.Dispatch<React.SetStateAction<SearchFilters>>;
  toasts: ToastItem[];
  notify: (message: string, type?: ToastItem['type']) => void;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Language>(() => {
    const saved = localStorage.getItem('autonexa_lang');
    return saved === 'am' ? 'am' : 'en';
  });

  const [darkMode, setDarkMode] = useState<boolean>(() => {
    return localStorage.getItem('autonexa_theme') === 'dark';
  });

  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('autonexa_favorites');
      return saved ? JSON.parse(saved) : ['veh-lc300'];
    } catch {
      return [];
    }
  });

  const [compareIds, setCompareIds] = useState<string[]>(['veh-lc300', 'veh-gle450']);
  const [activeVehicle, setActiveVehicle] = useState<Vehicle | null>(null);
  const [compareDrawerOpen, setCompareDrawerOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState<'signin' | 'signup' | null>(null);
  const [demoModalOpen, setDemoModalOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const [searchFilters, setSearchFilters] = useState<SearchFilters>({
    query: '',
    brand: 'All Brands',
    location: 'All Locations',
    fuelType: 'All Fuel',
    maxPrice: null,
    category: 'All',
  });

  useEffect(() => {
    document.documentElement.lang = lang;
    localStorage.setItem('autonexa_lang', lang);
  }, [lang]);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('autonexa_theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('autonexa_theme', 'light');
    }
  }, [darkMode]);

  useEffect(() => {
    localStorage.setItem('autonexa_favorites', JSON.stringify(favorites));
  }, [favorites]);

  const setLang = (newLang: Language) => {
    setLangState(newLang);
    notify(newLang === 'am' ? 'ቋንቋ ወደ አማርኛ ተቀይሯል' : 'Language switched to English', 'info');
  };

  const toggleDarkMode = () => setDarkMode((prev) => !prev);

  const notify = (message: string, type: ToastItem['type'] = 'success') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev.slice(-3), { id, message, type }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id));
    }, 3400);
  };

  const toggleFavorite = (vehicleId: string, name?: string) => {
    setFavorites((prev) => {
      const exists = prev.includes(vehicleId);
      const next = exists ? prev.filter((id) => id !== vehicleId) : [...prev, vehicleId];
      notify(
        exists
          ? `Removed ${name ?? 'vehicle'} from saved list`
          : `Saved ${name ?? 'vehicle'} to Favorites`,
        exists ? 'info' : 'success'
      );
      return next;
    });
  };

  const toggleCompare = (vehicleId: string, name?: string) => {
    setCompareIds((prev) => {
      if (prev.includes(vehicleId)) {
        notify(`Removed ${name ?? 'vehicle'} from comparison`, 'info');
        return prev.filter((id) => id !== vehicleId);
      }
      if (prev.length >= 4) {
        notify('You can compare up to 4 vehicles side by side.', 'warning');
        return prev;
      }
      notify(`Added ${name ?? 'vehicle'} to comparison (${prev.length + 1}/4)`, 'success');
      return [...prev, vehicleId];
    });
  };

  const clearCompare = () => setCompareIds([]);

  const t = (key: string) => TRANSLATIONS[lang][key] ?? TRANSLATIONS.en[key] ?? key;

  return (
    <AppContext.Provider
      value={{
        lang,
        setLang,
        t,
        darkMode,
        toggleDarkMode,
        favorites,
        toggleFavorite,
        compareIds,
        toggleCompare,
        clearCompare,
        activeVehicle,
        setActiveVehicle,
        compareDrawerOpen,
        setCompareDrawerOpen,
        authModalMode,
        setAuthModalMode,
        demoModalOpen,
        setDemoModalOpen,
        searchFilters,
        setSearchFilters,
        toasts,
        notify,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
