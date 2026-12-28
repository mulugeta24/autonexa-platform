import React from 'react';
import { MotionConfig } from 'framer-motion';
import { AppProvider } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { SearchPanel } from './components/SearchPanel';
import { ServicesSection } from './components/ServicesSection';
import { FeaturedVehicles } from './components/FeaturedVehicles';
import { BrandSection } from './components/BrandSection';
import { LogisticsSection } from './components/LogisticsSection';
import { EcosystemSections } from './components/EcosystemSections';
import { Footer } from './components/Footer';
import { Modals } from './components/Modals';

export const App: React.FC = () => {
  return (
    <MotionConfig reducedMotion="user">
      <AppProvider>
        <div className="min-h-screen bg-[#FAFAF7] text-[#101614] dark:bg-[#07110E] dark:text-[#FAFAF7]">
          <Navbar />
          <main>
            <HeroSection />
            <SearchPanel />
            <ServicesSection />
            <FeaturedVehicles />
            <BrandSection />
            <LogisticsSection />
            <EcosystemSections />
          </main>
          <Footer />
          <Modals />
        </div>
      </AppProvider>
    </MotionConfig>
  );
};

export default App;
