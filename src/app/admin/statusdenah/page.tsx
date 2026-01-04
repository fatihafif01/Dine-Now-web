'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

type Meja = {
  id: string;
  kursi: number;
  status: 'Available' | 'Reserved' | 'Occupied' | 'Cleaning';
  shape: 'circle' | 'square';
};

const mejaData: Meja[] = [
  { id: 'T1', kursi: 2, status: 'Available', shape: 'circle' },
  { id: 'T2', kursi: 2, status: 'Occupied', shape: 'circle' },
  { id: 'T3', kursi: 4, status: 'Available', shape: 'square' },
  { id: 'T5', kursi: 6, status: 'Available', shape: 'square' },
  { id: 'T6', kursi: 2, status: 'Cleaning', shape: 'circle' },
  { id: 'T7', kursi: 4, status: 'Available', shape: 'square' },
  { id: 'T8', kursi: 8, status: 'Available', shape: 'square' },
];

const getStatusColor = (status: Meja['status']) => {
  switch (status) {
    case 'Available': return 'bg-green-500 text-white';
    case 'Reserved': return 'bg-blue-500 text-white';
    case 'Occupied': return 'bg-gray-500 text-white';
    case 'Cleaning': return 'bg-red-500 text-white';
    default: return 'bg-gray-300 text-black';
  }
};

const countStatus = (mejaList: Meja[]) => {
  return mejaList.reduce(
    (acc, meja) => ({ ...acc, [meja.status]: acc[meja.status] + 1 }),
    { Available: 0, Reserved: 0, Occupied: 0, Cleaning: 0 }
  );
};

export default function StatusDenahPage() {
  const router = useRouter();

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('userRole');
    router.push('/');
  };
  const [mejaList, setMejaList] = useState<Meja[]>(mejaData);
  const statusCounts = countStatus(mejaList);

  const updateStatus = (id: string, newStatus: Meja['status']) => {
    setMejaList(prev =>
      prev.map(meja => (meja.id === id ? { ...meja, status: newStatus } : meja))
    );
  };

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar - Konsisten dengan restoran/page.tsx */}
      <aside className="w-64 bg-gray-900 text-white flex flex-col">
        {/* Header */}
        <div className="p-6 border-b border-gray-700">
          <h1 className="text-xl font-bold text-orange-400">DineNow</h1>
          <p className="text-sm text-gray-300">Admin Dashboard</p>
        </div>

        {/* Menu */}
        <nav className="flex-1 py-4 space-y-2 px-4">
          <a href="/admin/dashboard" className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-800 text-white">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 001 1h3m-6 0a1 1 0 001-1v-4a1 1 0 00-1-1h-2a1 1 0 00-1 1v4a1 1 0 001 1h2z" />
            </svg>
            Dashboard
          </a>

          <a href="/admin/statusdenah" className="flex items-center gap-3 px-4 py-3 rounded-lg bg-orange-500 border border-white text-white font-medium">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9M9 9a2 2 0 002-2h2a2 2 0 002 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5m0 12h4m-4 0a2 2 0 00-2-2h-2a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2z" />
            </svg>
            Status Denah
          </a>

          <a href="/admin/reservations" className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-800 text-white">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14" />
            </svg>
            Reservasi
          </a>

          {/* ✅ DI SINI SUDAH DIPERBAIKI: ICON CENTANG, BUKAN PLUS */}
          <a href="/admin/restoran" className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-800 text-white">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 6a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            Restaurant Terdaftar
          </a>
        </nav>

        {/* Footer */}
        <div className="p-6 border-t border-gray-700">
          <button onClick={handleLogout} className="flex items-center gap-3 text-gray-300 hover:text-white w-full text-left">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 6v.01M6 12h12v-2H6v2z" />
            </svg>
            Keluar
          </button>
        </div>

        {/* Inisial N di pojok bawah kiri */}
        <div className="absolute bottom-4 left-4 w-10 h-10 rounded-full bg-black text-white flex items-center justify-center text-lg font-bold">
          N
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 overflow-auto">
        <h1 className="text-xl font-bold text-black mb-4">Live Floor Management</h1>

        {/* Ringkasan Status */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <div className={`p-4 rounded-lg border ${statusCounts.Available > 0 ? 'bg-green-50 border-green-200' : 'bg-gray-50 border-gray-200'}`}>
            <div className="text-2xl font-bold text-green-700">{statusCounts.Available}</div>
            <div className="text-sm text-gray-600">Available</div>
          </div>
          <div className={`p-4 rounded-lg border ${statusCounts.Reserved > 0 ? 'bg-blue-50 border-blue-200' : 'bg-gray-50 border-gray-200'}`}>
            <div className="text-2xl font-bold text-blue-700">{statusCounts.Reserved}</div>
            <div className="text-sm text-gray-600">Reserved</div>
          </div>
          <div className={`p-4 rounded-lg border ${statusCounts.Occupied > 0 ? 'bg-gray-50 border-gray-200' : 'bg-gray-50 border-gray-200'}`}>
            <div className="text-2xl font-bold text-gray-700">{statusCounts.Occupied}</div>
            <div className="text-sm text-gray-600">Occupied</div>
          </div>
          <div className={`p-4 rounded-lg border ${statusCounts.Cleaning > 0 ? 'bg-red-50 border-red-200' : 'bg-gray-50 border-gray-200'}`}>
            <div className="text-2xl font-bold text-red-700">{statusCounts.Cleaning}</div>
            <div className="text-sm text-gray-600">Needs Cleaning</div>
          </div>
        </div>

        {/* Denah Restoran */}
        <div className="bg-yellow-50 p-6 rounded-lg shadow">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold text-black">Restaurant Floor Plan</h2>
          </div>

          {/* Legenda */}
          <div className="flex items-center gap-6 mb-4 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-green-500"></div>
              <span className="text-black">Available</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-blue-500"></div>
              <span className="text-black">Reserved</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-gray-500"></div>
              <span className="text-black">Occupied</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-red-500"></div>
              <span className="text-black">Needs Cleaning</span>
            </div>
          </div>

          {/* Layout Meja */}
          <div className="relative w-full h-125 bg-white rounded-lg p-6 flex flex-wrap justify-start items-start gap-6">
            {mejaList.map((meja) => (
              <div
                key={meja.id}
                className={`relative ${
                  meja.shape === 'circle' ? 'rounded-full' : 'rounded-lg'
                } ${getStatusColor(meja.status)} p-3 w-20 h-20 flex flex-col items-center justify-center text-xs font-medium cursor-pointer`}
                onClick={() => document.getElementById(`dropdown-${meja.id}`)?.classList.toggle('hidden')}
              >
                <div className="font-bold">{meja.id}</div>
                <div>{meja.kursi} seats</div>
                <div className="text-[0.6rem] mt-1">{meja.status}</div>

                {/* Dropdown */}
                <div
                  id={`dropdown-${meja.id}`}
                  className="hidden absolute top-full left-0 mt-1 w-32 text-black bg-white border border-gray-700 rounded shadow-lg z-10"
                >
                  {(['Available', 'Reserved', 'Occupied', 'Cleaning'] as const).map((status) => (
                    <button
                      key={status}
                      onClick={(e) => {
                        e.stopPropagation();
                        updateStatus(meja.id, status);
                        document.getElementById(`dropdown-${meja.id}`)?.classList.add('hidden');
                      }}
                      className="block w-full text-left px-3 py-2 text-sm hover:bg-gray-100"
                    >
                      {status}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}