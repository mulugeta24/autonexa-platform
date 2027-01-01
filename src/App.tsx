import React, { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { AppProvider } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { SearchPanel } from './components/SearchPanel';
import { SmartCarTypeScroller } from './components/SmartCarTypeScroller';
import { ServicesSection } from './components/ServicesSection';
import { FeaturedVehicles } from './components/FeaturedVehicles';
import { BrandSection } from './components/BrandSection';
import { LogisticsSection } from './components/LogisticsSection';
import { EcosystemSections } from './components/EcosystemSections';
import { Footer } from './components/Footer';
import { Modals } from './components/Modals';
import { MarketplacePage } from './pages/MarketplacePage';
import { VehicleDetailPage } from './pages/VehicleDetailPage';
import { SellVehiclePage } from './pages/SellVehiclePage';
import { DeliveryPage } from './pages/DeliveryPage';
import { DashboardPage } from './pages/DashboardPage';
import { AdminPage } from './pages/AdminPage';
import { CustomerPage } from './pages/CustomerPage';

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
};

const HomePage: React.FC = () => (
  <>
    <HeroSection />
    <SearchPanel />
    <SmartCarTypeScroller />
    <ServicesSection />
    <FeaturedVehicles />
    <BrandSection />
    <LogisticsSection />
    <EcosystemSections />
  </>
);

export const App: React.FC = () => {
  return (
    <MotionConfig reducedMotion="user">
      <AppProvider>
        <BrowserRouter>
          <ScrollToTop />
          <div className="min-h-screen bg-[#FAFAF7] text-[#101614] dark:bg-[#07110E] dark:text-[#FAFAF7]">
            <Navbar />
            <main>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/marketplace" element={<MarketplacePage />} />
                <Route path="/vehicle/:id" element={<VehicleDetailPage />} />
                <Route path="/sell" element={<SellVehiclePage />} />
                <Route path="/delivery" element={<DeliveryPage />} />
                <Route path="/dashboard" element={<DashboardPage />} />
                <Route path="/customer" element={<CustomerPage />} />
                <Route path="/admin" element={<AdminPage />} />
                <Route path="*" element={<HomePage />} />
              </Routes>
            </main>
            <Footer />
            <Modals />
          </div>
        </BrowserRouter>
      </AppProvider>
    </MotionConfig>
  );
};

export default App;
