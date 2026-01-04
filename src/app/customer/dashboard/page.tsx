'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Navbar from '@/components/customer/navbar';
import HeroSection from '@/components/customer/Hero';
import MenuReservation from '@/components/customer/MenuReservation';
import WhyChooseDineNow from '@/components/customer/WhyChooseDineNow';
import Footer from '@/components/customer/Footer';

export default function CustomerDashboard() {
  const router = useRouter();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userRole, setUserRole] = useState<'customer' | 'admin' | null>(null);
  const [selectedLocation, setSelectedLocation] = useState('Jakarta Pusat');


  useEffect(() => {
    const loggedIn = localStorage.getItem('isLoggedIn') === 'true';
    const role = localStorage.getItem('userRole') as 'customer' | 'admin' | null;
    setIsLoggedIn(loggedIn);
    setUserRole(role);

    // Proteksi: hanya customer yang boleh di sini
    if (!loggedIn || role !== 'customer') {
      router.push('/auth/login');
    }
    // cek status reservasi jika ada
    // notification handled in Hero component
  }, [router]);

  // Polling handled in Hero component when needed

  // Tampilkan loading sementara jika belum tahu status login
  if (!isLoggedIn || userRole !== 'customer') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <p className="text-gray-500">Memuat...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      {/* Notifications are rendered inside Hero component */}

      <main className="pt-20"> {/* pt-20 untuk menghindari navbar fixed */}
        <HeroSection onSearch={setSelectedLocation} />
        <MenuReservation selectedLocation={selectedLocation} />
        <WhyChooseDineNow />
      </main>
      <Footer />
    </div>
  );
}