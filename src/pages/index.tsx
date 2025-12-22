'use client';

import { useState } from 'react';
import Navbar from '@/components/customer/navbar';
import HeroSection from '@/components/customer/Hero';
import MenuReservation from '@/components/customer/MenuReservation';
import WhyChooseDineNow from '@/components/customer/WhyChooseDineNow';
import Footer from '@/components/customer/Footer';

export default function CustomerHome() {
  const [selectedLocation, setSelectedLocation] = useState('Jakarta Pusat');

  return (
    <div className="min-h-screen">
      <Navbar />
      <HeroSection onSearch={setSelectedLocation} />
      <MenuReservation />
      <WhyChooseDineNow />
      <Footer />
    </div>
  );
}
