'use client';

import Link from 'next/link';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

export default function AdminDashboardPage() {
  const router = useRouter();

  useEffect(() => {
    const loggedIn = localStorage.getItem('isLoggedIn') === 'true';
    const role = localStorage.getItem('userRole') as 'admin' | 'customer' | null;

    if (!loggedIn || role !== 'admin') {
      router.push('/auth/login');
    }
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('userRole');
    router.push('/');
  };

  // Mock data
  const dailyRevenue = [
    { date: 'Sen', revenue: 4500000 },
    { date: 'Sel', revenue: 3800000 },
    { date: 'Rab', revenue: 5200000 },
    { date: 'Kam', revenue: 6100000 },
    { date: 'Jum', revenue: 8500000 },
    { date: 'Sab', revenue: 9200000 },
    { date: 'Min', revenue: 7000000 },
  ];

  const peakHours = [
    { hour: '11:00', bookings: 5 },
    { hour: '12:00', bookings: 12 },
    { hour: '13:00', bookings: 15 },
    { hour: '18:00', bookings: 20 },
    { hour: '19:00', bookings: 28 },
    { hour: '20:00', bookings: 25 },
    { hour: '21:00', bookings: 18 },
  ];

  const totalRevenue = dailyRevenue.reduce((sum, day) => sum + day.revenue, 0);
  const avgRevenue = totalRevenue / dailyRevenue.length;
  const totalBookings = peakHours.reduce((sum, hour) => sum + hour.bookings, 0);

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar — disesuaikan persis seperti restoran/page.tsx */}
      <aside className="w-64 bg-gray-900 text-white flex flex-col">
        <div className="p-6 border-b border-gray-700">
          <h1 className="text-xl font-bold text-orange-400">DineNow</h1>
          <p className="text-sm text-gray-300">Admin Dashboard</p>
        </div>
        <nav className="flex-1 py-4 space-y-2 px-4">
          <Link href="/admin/dashboard" className="flex items-center gap-3 px-4 py-3 rounded-lg bg-orange-500 border border-white text-white font-medium">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 001 1h3m-6 0a1 1 0 001-1v-4a1 1 0 00-1-1h-2a1 1 0 00-1 1v4a1 1 0 001 1h2z" />
            </svg>
            Dashboard
          </Link>
          <Link href="/admin/statusdenah" className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-800 text-white">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
            </svg>
            Status Denah
          </Link>
          <Link href="/admin/reservations" className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-800 text-white">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14" />
            </svg>
            Reservasi
          </Link>
          <Link href="/admin/restoran" className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-800 text-white">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 6a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            Restoran Terdaftar
          </Link>
        </nav>
        <div className="p-6 border-t border-gray-700">
          <button type="button" onClick={handleLogout} className="w-full text-left flex items-center gap-3 text-gray-300 hover:text-white">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 6v.01M6 12h12v-2H6v2z" />
            </svg>
            Keluar
          </button>
        </div>
        <div className="absolute bottom-4 left-4 w-10 h-10 rounded-full bg-black text-white flex items-center justify-center text-lg font-bold">N</div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 overflow-auto">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-xl font-bold text-gray-900">Dashboard Analitik</h1>
        </div>

        {/* Stat Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <StatCard
            title="Pendapatan Mingguan"
            value={`Rp ${totalRevenue.toLocaleString('id-ID')}`}
            icon="dollar"
            color="from-orange-500 to-orange-600"
          />
          <StatCard
            title="Total Reservasi"
            value={totalBookings.toString()}
            icon="calendar"
            color="from-blue-500 to-blue-600"
          />
          <StatCard
            title="Rata-rata Harian"
            value={`Rp ${avgRevenue.toLocaleString('id-ID', {
              maximumFractionDigits: 0,
            })}`}
            icon="dollar"
            color="from-green-500 to-green-600"
          />
          <StatCard
            title="Tingkat Okupansi"
            value="89%"
            icon="users"
            color="from-purple-500 to-purple-600"
          />
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Pendapatan Harian */}
          <div className="bg-white text-black rounded-xl shadow-md p-6">
            <h2 className="text-xl text-black font-semibold mb-6">Pendapatan Harian</h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={dailyRevenue}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis
                  tickFormatter={(value) => `Rp${(value / 1_000_000).toFixed(1)}jt`}
                />
                <Tooltip
                  formatter={((value: any) => [`Rp ${Number(value).toLocaleString('id-ID')}`, 'Pendapatan']) as any}
                  labelFormatter={(label) => `Hari: ${label}`}
                />
                <Line
                  type="monotone"
                  dataKey="revenue"
                  stroke="#D2691E"
                  strokeWidth={3}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Jam Sibuk */}
          <div className="bg-white text-black rounded-xl shadow-md p-6">
            <h2 className="text-xl text-black font-semibold mb-6">Jam Sibuk</h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={peakHours}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="hour" />
                <YAxis />
                <Tooltip
                  formatter={((value: any) => [`${value}`, 'Reservasi']) as any}
                  labelFormatter={(label) => `Jam: ${label}`}
                />
                <Line
                  type="monotone"
                  dataKey="bookings"
                  stroke="#DC143C"
                  strokeWidth={3}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </main>
    </div>
  );
}

// Komponen StatCard sederhana tanpa Lucide (pakai SVG inline atau teks)
function StatCard({
  title,
  value,
  icon,
  color,
}: {
  title: string;
  value: string;
  icon: string;
  color: string;
}) {
  const getIcon = () => {
    switch (icon) {
      case 'dollar':
        return (
          <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        );
      case 'calendar':
        return (
          <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
        );
      case 'users':
        return (
          <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
          </svg>
        );
      default:
        return null;
    }
  };

  return (
    <div className={`bg-linear-to-r ${color} text-white p-6 rounded-xl shadow-md`}>
      {getIcon()}
      <p className="text-2xl font-bold mt-2">{value}</p>
      <p className="text-sm">{title}</p>
      {/* Simbol tren naik kecil */}
      <svg xmlns="http://www.w3.org/2000/svg" className="mt-2 w-4 h-4 opacity-70" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
      </svg>
    </div>
  );
}