// src/app/admin/dashboard/page.tsx
'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Layout,
  CheckCircle,
  Plus,
  Calendar,
  Users,
  DollarSign,
  TrendingUp,
} from 'lucide-react';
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
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userRole, setUserRole] = useState<'admin' | 'customer' | null>(null);

  useEffect(() => {
    const loggedIn = localStorage.getItem('isLoggedIn') === 'true';
    const role = localStorage.getItem('userRole') as 'admin' | 'customer' | null;
    setIsLoggedIn(loggedIn);
    setUserRole(role);

    if (!loggedIn || role !== 'admin') {
      router.push('/auth/login');
    }
  }, [router]);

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

  if (!isLoggedIn || userRole !== 'admin') return null;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="fixed left-0 top-0 h-full w-64 bg-gray-800 text-white p-6">
        <div className="mb-8">
          <h1 className="text-xl font-bold text-orange-400">DineNow</h1>
          <p className="text-sm text-gray-300">Admin Dashboard</p>
        </div>

        <nav className="space-y-2">
          <button
            onClick={() => router.push('/admin/dashboard')}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg bg-orange-600 text-white font-medium"
          >
            <Layout className="w-5 h-5" />
            Dashboard
          </button>

          <button
            onClick={() => router.push('/admin/statusdenah')}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-700 transition-colors"
          >
            <CheckCircle className="w-5 h-5" />
            Status Denah
          </button>

          <button
            onClick={() => router.push('/admin/reservations')}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-700 transition-colors"
          >
            <Calendar className="w-5 h-5" />
            Reservasi
          </button>

          <button
            onClick={() => router.push('/admin/restoran')}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-700 transition-colors"
          >
            <CheckCircle className="w-5 h-5" />
            Restoran Terdaftar
          </button>

        </nav>
      </div>

      {/* Main Content */}
      <div className="ml-64 p-6">
        <h1 className="text-xl font-bold text-gray-900 mb-8">Dashboard Analitik</h1>

        {/* Stat Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <StatCard title="Pendapatan Mingguan" value={`Rp ${totalRevenue.toLocaleString('id-ID')}`} icon={DollarSign} color="from-orange-500 to-orange-600" />
          <StatCard title="Total Reservasi" value={totalBookings.toString()} icon={Calendar} color="from-blue-500 to-blue-600" />
          <StatCard title="Rata-rata Harian" value={`Rp ${avgRevenue.toLocaleString('id-ID', { maximumFractionDigits: 0 })}`} icon={DollarSign} color="from-green-500 to-green-600" />
          <StatCard title="Tingkat Okupansi" value={`${89}%`} icon={Users} color="from-purple-500 to-purple-600" />
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Daily Revenue Chart */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Pendapatan Harian</h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={dailyRevenue}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="date" stroke="#666" />
                <YAxis
                  stroke="#666"
                  tickFormatter={(value) => `Rp${(value / 1000000).toFixed(1)}jt`}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'white',
                    border: '1px solid #e0e0e0',
                    borderRadius: '8px',
                    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
                  }}
                  formatter={(value: number) => [`Rp ${value.toLocaleString('id-ID')}`, 'Pendapatan']}
                  labelFormatter={(label) => `Hari: ${label}`}
                />
                <Line
                  type="monotone"
                  dataKey="revenue"
                  stroke="#D2691E"
                  strokeWidth={3}
                  dot={{ fill: '#D2691E', r: 5 }}
                  activeDot={{ r: 7 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Peak Hours Chart */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Jam Sibuk</h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={peakHours}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="hour" stroke="#666" />
                <YAxis stroke="#666" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'white',
                    border: '1px solid #e0e0e0',
                    borderRadius: '8px',
                    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
                  }}
                  formatter={(value: number) => [`${value}`, 'Reservasi']}
                  labelFormatter={(label) => `Jam: ${label}`}
                />
                <Line
                  type="monotone"
                  dataKey="bookings"
                  stroke="#DC143C"
                  strokeWidth={3}
                  dot={{ fill: '#DC143C', r: 5 }}
                  activeDot={{ r: 7 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({
  title,
  value,
  icon: Icon,
  color,
}: {
  title: string;
  value: string;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
}) {
  return (
    <div className={`bg-gradient-to-r ${color} text-white p-6 rounded-xl shadow-md`}>
      <div className="flex justify-between items-start">
        <div>
          <Icon className="w-8 h-8 mb-2 opacity-90" />
          <p className="text-2xl font-bold">{value}</p>
          <p className="text-sm opacity-90">{title}</p>
        </div>
        <TrendingUp className="w-5 h-5 opacity-70" />
      </div>
    </div>
  );
}