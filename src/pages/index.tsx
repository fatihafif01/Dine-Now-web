'use client';

import { useState } from 'react';
import Navbar from '@/components/customer/navbar';
import HeroSection from '@/components/customer/Hero';
import MenuReservation from '@/components/customer/MenuReservation';
import WhyChooseDineNow from '@/components/customer/WhyChooseDineNow';
import Footer from '@/components/customer/Footer';

export default function CustomerHome() {
  const [selectedLocation, setSelectedLocation] = useState('Jakarta Pusat');

  const handleLocationSearch = (location: string) => {
    console.log('Location changed to:', location);
    setSelectedLocation(location);
    
    // Scroll ke section MenuReservation setelah search
    const menuSection = document.getElementById('menu-reservation-section');
    if (menuSection) {
      menuSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      <HeroSection onSearch={handleLocationSearch} />
      <div id="menu-reservation-section">
        <MenuReservation selectedLocation={selectedLocation} />
      </div>
      <WhyChooseDineNow />
      <Footer />
    </div>
  );
}