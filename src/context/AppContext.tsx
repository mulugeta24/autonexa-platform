import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  DeliveryShipment,
  DeliveryStatus,
  Language,
  PurchaseOrder,
  RegisteredUser,
  TestDriveBooking,
  UserRole,
  UserSession,
  Vehicle,
} from '../types';
import { TRANSLATIONS } from '../i18n/translations';
import { FEATURED_VEHICLES, SAMPLE_SHIPMENTS } from '../data/mockData';

export const SUPER_ADMIN_ACCOUNT = {
  id: 'usr-super-admin',
  name: 'Mulugeta Ababi',
  email: 'mulugeta.ababi@autonexa.et',
  phone: '+251 911 000 001',
  role: 'admin' as UserRole,
};

export const DELIVERY_LIFECYCLE: DeliveryStatus[] = [
  'Requested',
  'Confirmed',
  'Assigned',
  'Vehicle Collected',
  'In Transit',
  'Arrived',
  'Delivered',
];

const DEFAULT_USERS: RegisteredUser[] = [
  {
    id: SUPER_ADMIN_ACCOUNT.id,
    name: SUPER_ADMIN_ACCOUNT.name,
    email: SUPER_ADMIN_ACCOUNT.email,
    phone: SUPER_ADMIN_ACCOUNT.phone,
    password: '',
    role: 'admin',
    verified: true,
    status: 'Active',
    createdAt: 'System Founder',
  },
  {
    id: 'usr-seller-demo',
    name: 'Abyssinia Prestige Motors',
    email: 'seller@autonexa.et',
    phone: '+251 911 223 344',
    password: '',
    role: 'dealer',
    verified: true,
    status: 'Active',
    createdAt: 'Sample Seller',
  },
  {
    id: 'usr-buyer-demo',
    name: 'Selamawit Bekele',
    email: 'buyer@autonexa.et',
    phone: '+251 912 334 455',
    password: '',
    role: 'customer',
    verified: true,
    status: 'Active',
    createdAt: 'Sample Buyer',
  },
];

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
  transmission: string;
  maxPrice: number | null;
  category: string;
}

interface NotificationItem {
  id: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
}

interface AppContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  t: (key: string) => string;
  darkMode: boolean;
  toggleDarkMode: () => void;

  // Dynamic Auth & User Registry
  user: UserSession | null;
  users: RegisteredUser[];
  registerUser: (data: {
    name: string;
    email: string;
    phone: string;
    password: string;
    role: 'customer' | 'dealer';
  }) => { ok: boolean; error?: string };
  authenticateUser: (email: string, password: string) => { ok: boolean; error?: string; role?: UserRole };
  login: (session: UserSession) => void;
  loginAsSuperAdmin: () => void;
  logout: () => void;
  switchRole: (role: UserRole) => void;
  toggleUserVerified: (userId: string) => void;
  toggleUserStatus: (userId: string) => void;
  deleteUser: (userId: string) => void;

  // Dynamic Inventory
  vehicles: Vehicle[];
  addVehicle: (vehicle: Vehicle) => void;
  updateVehicleStatus: (id: string, status: Vehicle['listingStatus']) => void;
  deleteVehicle: (id: string) => void;

  // Favorites & Compare
  favorites: string[];
  toggleFavorite: (vehicleId: string, name?: string) => void;
  compareIds: string[];
  toggleCompare: (vehicleId: string, name?: string) => void;
  clearCompare: () => void;

  // Dynamic Orders & Payments
  orders: PurchaseOrder[];
  createOrder: (
    order: Omit<PurchaseOrder, 'id' | 'createdAt' | 'status' | 'transactionRef'>
  ) => PurchaseOrder;
  updateOrderStatus: (id: string, status: PurchaseOrder['status']) => void;
  updateOrderPaymentStatus: (id: string, paymentStatus: PurchaseOrder['paymentStatus']) => void;

  testDrives: TestDriveBooking[];
  createTestDrive: (
    booking: Omit<TestDriveBooking, 'id' | 'createdAt' | 'status'>
  ) => TestDriveBooking;
  updateTestDriveStatus: (id: string, status: TestDriveBooking['status']) => void;

  // Dynamic Logistics Shipments
  shipments: DeliveryShipment[];
  createShipment: (
    data: Pick<
      DeliveryShipment,
      'vehicle' | 'origin' | 'destination' | 'method' | 'estimatedCostETB'
    >
  ) => DeliveryShipment;
  advanceShipmentStatus: (trackingId: string) => void;

  // Notifications
  notifications: NotificationItem[];
  markAllNotificationsRead: () => void;

  // UI Modals & Filters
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
  resetDemoData: () => void;
}

const STORAGE_KEYS = {
  vehicles: 'autonexa_v2_vehicles',
  shipments: 'autonexa_v2_shipments',
  orders: 'autonexa_v2_orders',
  testDrives: 'autonexa_v2_testdrives',
  favorites: 'autonexa_v2_favorites',
  user: 'autonexa_v2_user',
  users: 'autonexa_v2_users',
  notifications: 'autonexa_v2_notifications',
};

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

const DEFAULT_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'n-1',
    title: 'Super Admin Active',
    message: 'Mulugeta Ababi is configured as platform Super Admin.',
    time: 'Just now',
    read: false,
  },
  {
    id: 'n-2',
    title: 'Shipment ANX-DEL-2026-4812',
    message: 'In Transit toward Hawassa · Central Depot (Demo tracker).',
    time: '2 min ago',
    read: false,
  },
];

const AppContext = createContext<AppContextValue | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Language>(() =>
    localStorage.getItem('autonexa_lang') === 'am' ? 'am' : 'en'
  );
  const [darkMode, setDarkMode] = useState<boolean>(
    () => localStorage.getItem('autonexa_theme') === 'dark'
  );

  const [user, setUser] = useState<UserSession | null>(() =>
    loadFromStorage<UserSession | null>(STORAGE_KEYS.user, null)
  );

  const [users, setUsers] = useState<RegisteredUser[]>(() => {
    const saved = loadFromStorage<RegisteredUser[]>(STORAGE_KEYS.users, []);
    if (saved.length === 0) return DEFAULT_USERS;
    const hasAdmin = saved.some((u) => u.id === SUPER_ADMIN_ACCOUNT.id);
    return hasAdmin ? saved : [DEFAULT_USERS[0], ...saved];
  });

  const [vehicles, setVehicles] = useState<Vehicle[]>(() => {
    const defaults = FEATURED_VEHICLES.map((v) => ({
      ...v,
      listingStatus: v.listingStatus ?? 'Approved',
    }));
    const saved = loadFromStorage<Vehicle[]>(STORAGE_KEYS.vehicles, []);
    if (saved.length === 0) return defaults;
    const savedIds = new Set(saved.map((v) => v.id));
    const missingDefaults = defaults.filter((d) => !savedIds.has(d.id));
    return [...saved, ...missingDefaults];
  });

  const [shipments, setShipments] = useState<DeliveryShipment[]>(() =>
    loadFromStorage<DeliveryShipment[]>(STORAGE_KEYS.shipments, SAMPLE_SHIPMENTS)
  );

  const [orders, setOrders] = useState<PurchaseOrder[]>(() =>
    loadFromStorage<PurchaseOrder[]>(STORAGE_KEYS.orders, [])
  );

  const [testDrives, setTestDrives] = useState<TestDriveBooking[]>(() =>
    loadFromStorage<TestDriveBooking[]>(STORAGE_KEYS.testDrives, [])
  );

  const [favorites, setFavorites] = useState<string[]>(() =>
    loadFromStorage<string[]>(STORAGE_KEYS.favorites, ['veh-lc300'])
  );

  const [notifications, setNotifications] = useState<NotificationItem[]>(() =>
    loadFromStorage<NotificationItem[]>(STORAGE_KEYS.notifications, DEFAULT_NOTIFICATIONS)
  );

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
    transmission: 'All',
    maxPrice: null,
    category: 'All',
  });

  useEffect(() => {
    document.documentElement.lang = lang;
    localStorage.setItem('autonexa_lang', lang);
  }, [lang]);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    localStorage.setItem('autonexa_theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.vehicles, JSON.stringify(vehicles));
  }, [vehicles]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.shipments, JSON.stringify(shipments));
  }, [shipments]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.testDrives, JSON.stringify(testDrives));
  }, [testDrives]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.favorites, JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.user, JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.users, JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.notifications, JSON.stringify(notifications));
  }, [notifications]);

  const notify = (message: string, type: ToastItem['type'] = 'success') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev.slice(-3), { id, message, type }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id));
    }, 3600);
  };

  const pushNotification = (title: string, message: string) => {
    setNotifications((prev) => [
      {
        id: `n-${Date.now()}`,
        title,
        message,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        read: false,
      },
      ...prev.slice(0, 14),
    ]);
  };

  const setLang = (newLang: Language) => {
    setLangState(newLang);
    notify(newLang === 'am' ? 'ቋንቋ ወደ አማርኛ ተቀይሯል' : 'Language switched to English', 'info');
  };

  const toggleDarkMode = () => setDarkMode((prev) => !prev);

  const login = (session: UserSession) => {
    setUser(session);
    pushNotification('Signed In', `Welcome back, ${session.name} (${session.role.toUpperCase()})`);
    notify(`Signed in as ${session.name}`, 'success');
  };

  const loginAsSuperAdmin = () => {
    login({
      id: SUPER_ADMIN_ACCOUNT.id,
      name: SUPER_ADMIN_ACCOUNT.name,
      email: SUPER_ADMIN_ACCOUNT.email,
      phone: SUPER_ADMIN_ACCOUNT.phone,
      role: 'admin',
      isSuperAdmin: true,
    });
  };

  const registerUser: AppContextValue['registerUser'] = ({ name, email, phone, password, role }) => {
    const normalizedEmail = email.trim().toLowerCase();
    if (users.some((u) => u.email.toLowerCase() === normalizedEmail)) {
      return { ok: false, error: 'An account with this email already exists.' };
    }
    const newUser: RegisteredUser = {
      id: `usr-${Date.now()}`,
      name: name.trim(),
      email: normalizedEmail,
      phone: phone.trim(),
      password,
      role,
      verified: role === 'customer',
      status: 'Active',
      createdAt: new Date().toLocaleDateString(),
    };
    setUsers((prev) => [newUser, ...prev]);
    login({
      id: newUser.id,
      name: newUser.name,
      email: newUser.email,
      phone: newUser.phone,
      role: newUser.role,
    });
    pushNotification(
      `New ${role === 'dealer' ? 'Seller' : 'Buyer'} Registered`,
      `${newUser.name} (${newUser.email}) joined AutoNexa.`
    );
    return { ok: true };
  };

  const authenticateUser: AppContextValue['authenticateUser'] = (email, password) => {
    const normalizedEmail = email.trim().toLowerCase();
    const found = users.find((u) => u.email.toLowerCase() === normalizedEmail);
    if (!found) {
      return { ok: false, error: 'Account not found. Please create an account first.' };
    }
    if (found.status === 'Suspended') {
      return { ok: false, error: 'This account has been suspended by Super Admin Mulugeta Ababi.' };
    }
    if (found.password && found.password !== password) {
      return { ok: false, error: 'Incorrect password. Please try again.' };
    }
    login({
      id: found.id,
      name: found.name,
      email: found.email,
      phone: found.phone,
      role: found.role,
      isSuperAdmin: found.id === SUPER_ADMIN_ACCOUNT.id,
    });
    return { ok: true, role: found.role };
  };

  const logout = () => {
    setUser(null);
    notify('Signed out successfully', 'info');
  };

  const switchRole = (role: UserRole) => {
    if (role === 'admin') {
      loginAsSuperAdmin();
      return;
    }
    if (!user) {
      login({
        id: role === 'dealer' ? 'usr-seller-demo' : 'usr-buyer-demo',
        name: role === 'dealer' ? 'Abyssinia Prestige Motors' : 'Selamawit Bekele',
        email: role === 'dealer' ? 'seller@autonexa.et' : 'buyer@autonexa.et',
        role,
      });
      return;
    }
    setUser({ ...user, role, isSuperAdmin: false });
    notify(`Switched workspace view to ${role.toUpperCase()}`, 'info');
  };

  const toggleUserVerified = (userId: string) => {
    setUsers((prev) => prev.map((u) => (u.id === userId ? { ...u, verified: !u.verified } : u)));
    notify('User verification status updated', 'success');
  };

  const toggleUserStatus = (userId: string) => {
    if (userId === SUPER_ADMIN_ACCOUNT.id) {
      notify('Super Admin Mulugeta Ababi cannot be suspended.', 'warning');
      return;
    }
    setUsers((prev) =>
      prev.map((u) =>
        u.id === userId ? { ...u, status: u.status === 'Active' ? 'Suspended' : 'Active' } : u
      )
    );
    notify('Account status updated', 'info');
  };

  const deleteUser = (userId: string) => {
    if (userId === SUPER_ADMIN_ACCOUNT.id) {
      notify('Super Admin Mulugeta Ababi cannot be removed.', 'warning');
      return;
    }
    setUsers((prev) => prev.filter((u) => u.id !== userId));
    notify('User account removed', 'info');
  };

  const addVehicle = (vehicle: Vehicle) => {
    setVehicles((prev) => [vehicle, ...prev]);
    pushNotification(
      'New Car Listed',
      `${vehicle.dealerName} added ${vehicle.name} — now visible on the main page!`
    );
    notify(`${vehicle.name} is now live on the Main Page & Marketplace!`, 'success');
  };

  const updateVehicleStatus = (id: string, status: Vehicle['listingStatus']) => {
    setVehicles((prev) => prev.map((v) => (v.id === id ? { ...v, listingStatus: status } : v)));
    notify(`Listing status updated to ${status}`, 'success');
  };

  const deleteVehicle = (id: string) => {
    setVehicles((prev) => prev.filter((v) => v.id !== id));
    setFavorites((prev) => prev.filter((fid) => fid !== id));
    setCompareIds((prev) => prev.filter((cid) => cid !== id));
    notify('Vehicle listing removed', 'info');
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

  const createOrder: AppContextValue['createOrder'] = (order) => {
    const newOrder: PurchaseOrder = {
      ...order,
      id: `ANX-ORD-${Math.floor(1000 + Math.random() * 9000)}`,
      transactionRef: `TXN-${Date.now().toString().slice(-6)}-${Math.floor(10 + Math.random() * 89)}`,
      status: order.paymentStatus === 'Paid (Sandbox)' ? 'Confirmed' : 'Pending Review',
      createdAt: new Date().toLocaleString(),
    };
    setOrders((prev) => [newOrder, ...prev]);
    if (order.paymentStatus === 'Paid (Sandbox)') {
      setVehicles((prev) =>
        prev.map((v) => (v.id === order.vehicleId ? { ...v, listingStatus: 'Sold' } : v))
      );
    }
    pushNotification(
      order.paymentStatus === 'Paid (Sandbox)' ? 'Vehicle Paid (Sandbox)' : 'Purchase Request Created',
      `${newOrder.id} · ${newOrder.vehicleName} by ${newOrder.buyerName}`
    );
    notify(
      order.paymentStatus === 'Paid (Sandbox)'
        ? `Payment complete! Receipt ${newOrder.transactionRef}`
        : `Order ${newOrder.id} submitted for verification!`,
      'success'
    );
    return newOrder;
  };

  const updateOrderStatus = (id: string, status: PurchaseOrder['status']) => {
    setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status } : o)));
    notify(`Order ${id} marked as ${status}`, 'info');
  };

  const updateOrderPaymentStatus = (id: string, paymentStatus: PurchaseOrder['paymentStatus']) => {
    setOrders((prev) =>
      prev.map((o) =>
        o.id === id
          ? {
              ...o,
              paymentStatus,
              status: paymentStatus === 'Paid (Sandbox)' ? 'Confirmed' : paymentStatus === 'Refunded' ? 'Cancelled' : o.status,
            }
          : o
      )
    );
    notify(`Payment ${id} updated to ${paymentStatus}`, 'success');
  };

  const createTestDrive = (
    booking: Omit<TestDriveBooking, 'id' | 'createdAt' | 'status'>
  ): TestDriveBooking => {
    const newBooking: TestDriveBooking = {
      ...booking,
      id: `ANX-TD-${Math.floor(1000 + Math.random() * 9000)}`,
      status: 'Scheduled',
      createdAt: new Date().toLocaleString(),
    };
    setTestDrives((prev) => [newBooking, ...prev]);
    pushNotification('Test Drive Scheduled', `${newBooking.vehicleName} on ${newBooking.preferredDate}`);
    notify(`Test drive ${newBooking.id} scheduled!`, 'success');
    return newBooking;
  };

  const updateTestDriveStatus = (id: string, status: TestDriveBooking['status']) => {
    setTestDrives((prev) => prev.map((td) => (td.id === id ? { ...td, status } : td)));
    notify(`Test drive ${id} updated to ${status}`, 'info');
  };

  const createShipment = (
    data: Pick<
      DeliveryShipment,
      'vehicle' | 'origin' | 'destination' | 'method' | 'estimatedCostETB'
    >
  ): DeliveryShipment => {
    const trackingId = `ANX-DEL-2026-${Math.floor(5000 + Math.random() * 4999)}`;
    const newShipment: DeliveryShipment = {
      trackingId,
      vehicle: data.vehicle,
      origin: data.origin,
      destination: data.destination,
      method: data.method,
      estimatedCostETB: data.estimatedCostETB,
      status: 'Requested',
      eta: 'Pending carrier confirmation (Demo)',
      carrier: 'Awaiting AutoNexa Dispatch Assignment',
      driver: 'To be assigned',
      progressPct: 14,
      createdAt: new Date().toLocaleString(),
    };
    setShipments((prev) => [newShipment, ...prev]);
    pushNotification('Delivery Requested', `${trackingId}: ${data.origin} → ${data.destination}`);
    notify(`Delivery created! Tracking ID: ${trackingId}`, 'success');
    return newShipment;
  };

  const advanceShipmentStatus = (trackingId: string) => {
    setShipments((prev) =>
      prev.map((s) => {
        if (s.trackingId !== trackingId) return s;
        const idx = DELIVERY_LIFECYCLE.indexOf(s.status);
        if (idx >= DELIVERY_LIFECYCLE.length - 1) return s;
        const nextStatus = DELIVERY_LIFECYCLE[idx + 1];
        const nextPct = Math.round(((idx + 2) / DELIVERY_LIFECYCLE.length) * 100);
        pushNotification('Delivery Status Updated', `${trackingId} moved to ${nextStatus}`);
        notify(`${trackingId} → ${nextStatus}`, 'success');
        return {
          ...s,
          status: nextStatus,
          progressPct: nextPct,
          carrier: idx === 0 ? 'AutoNexa Enclosed Express #07' : s.carrier,
          driver: idx === 1 ? 'Abebe Kebede (Assigned Demo)' : s.driver,
          eta: nextStatus === 'Delivered' ? 'Delivered (Demo Record)' : s.eta,
        };
      })
    );
  };

  const markAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const resetDemoData = () => {
    Object.values(STORAGE_KEYS).forEach((k) => localStorage.removeItem(k));
    setVehicles(FEATURED_VEHICLES.map((v) => ({ ...v, listingStatus: 'Approved' })));
    setUsers(DEFAULT_USERS);
    setShipments(SAMPLE_SHIPMENTS);
    setOrders([]);
    setTestDrives([]);
    setFavorites(['veh-lc300']);
    setUser(null);
    setNotifications(DEFAULT_NOTIFICATIONS);
    notify('Demo data reset to defaults.', 'info');
  };

  const t = (key: string) => TRANSLATIONS[lang][key] ?? TRANSLATIONS.en[key] ?? key;

  return (
    <AppContext.Provider
      value={{
        lang,
        setLang,
        t,
        darkMode,
        toggleDarkMode,
        user,
        users,
        registerUser,
        authenticateUser,
        login,
        loginAsSuperAdmin,
        logout,
        switchRole,
        toggleUserVerified,
        toggleUserStatus,
        deleteUser,
        vehicles,
        addVehicle,
        updateVehicleStatus,
        deleteVehicle,
        favorites,
        toggleFavorite,
        compareIds,
        toggleCompare,
        clearCompare,
        orders,
        createOrder,
        updateOrderStatus,
        updateOrderPaymentStatus,
        testDrives,
        createTestDrive,
        updateTestDriveStatus,
        shipments,
        createShipment,
        advanceShipmentStatus,
        notifications,
        markAllNotificationsRead,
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
        resetDemoData,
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
