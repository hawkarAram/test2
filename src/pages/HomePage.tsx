import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import HeroSwiper from '../components/HeroSwiper';
import TrendingSection from '../components/TrendingSection';
import RecommendedSection from '../components/RecommendedSection';
import LoginModal from '../components/LoginModal';

const HomePage: React.FC = () => {
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-900">
      <Navbar onOpenLogin={() => setIsLoginModalOpen(true)} />
      <HeroSwiper />
      <div className="max-w-7xl mx-auto px-4 py-8 space-y-12">
        <TrendingSection />
        <RecommendedSection />
      </div>
      <LoginModal 
        isOpen={isLoginModalOpen}
        onClose={() => setIsLoginModalOpen(false)}
      />
    </div>
  );
};

export default HomePage;