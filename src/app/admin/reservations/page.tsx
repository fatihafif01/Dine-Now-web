// src/app/admin/reservasi/page.tsx
'use client';

import { useEffect, useState } from 'react';

interface Reservasi {
  objectId: string;
  nama: string;
  email: string;
  telepon: string;
  tanggal: string;
  waktu: string;
  jumlahTamu: number;
  meja: string;
  status: 'Tertunda' | 'Terkonfirmasi' | 'Selesai';
  fotoTransaksi?: string;
  restaurantName: string;
}

const BACKENDLESS_APP_ID = '32DD7093-95AA-4875-842D-24AB30654CF2';
const BACKENDLESS_API_KEY = '936BFAD8-8AD1-4426-82F4-C07331E4D87E';
const API_URL = `https://api.backendless.com/${BACKENDLESS_APP_ID}/${BACKENDLESS_API_KEY}/data/Reservasi`;

const getStatusColor = (status: Reservasi['status']) => {
  switch (status) {
    case 'Tertunda': return 'bg-yellow-100 text-yellow-800 border-yellow-300';
    case 'Terkonfirmasi': return 'bg-blue-100 text-blue-800 border-blue-300';
    case 'Selesai': return 'bg-green-100 text-green-800 border-green-300';
    default: return 'bg-gray-100 text-gray-800';
  }
};

const formatDate = (dateString: string): string => {
  const options: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'short' };
  return new Date(dateString).toLocaleDateString('id-ID', options);
};

export default function ReservasiPage() {
  const [reservasiList, setReservasiList] = useState<Reservasi[]>([]);
  const [loading, setLoading] = useState(true);

  // Ambil data dari Backendless
  const fetchReservations = async () => {
    try {
      const response = await fetch(API_URL);
      if (!response.ok) throw new Error('Gagal memuat data');
      const data = await response.json();
      setReservasiList(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReservations();
    const interval = setInterval(fetchReservations, 10000); // refresh tiap 10 detik
    return () => clearInterval(interval);
  }, []);

  // Update status tanpa modal
  const updateStatus = async (id: string, newStatus: Reservasi['status'], fotoBaru?: string) => {
    try {
      const payload: Partial<Reservasi> = { status: newStatus };
      if (fotoBaru) payload.fotoTransaksi = fotoBaru;

      const response = await fetch(`${API_URL}/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        fetchReservations(); // refresh list
      }
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) {
    return (
      <div className="flex h-screen bg-gray-50">
        <aside className="w-64 bg-gray-900"></aside>
        <main className="flex-1 flex items-center justify-center">
          <p className="text-gray-600">Memuat data...</p>
        </main>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-900 text-white flex flex-col">
        <div className="p-6 border-b border-gray-700">
          <h1 className="text-xl font-bold text-orange-400">DineNow</h1>
          <p className="text-sm text-gray-300">Admin Dashboard</p>
        </div>
        <nav className="flex-1 py-4 space-y-2 px-4">
          <a href="/admin/dashboard" className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-800 text-white">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 001 1h3m-6 0a1 1 0 001-1v-4a1 1 0 00-1-1h-2a1 1 0 00-1 1v4a1 1 0 001 1h2z" />
            </svg>
            Dashboard
          </a>
          <a href="/admin/statusdenah" className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-800 text-white">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
            </svg>
            Status Denah
          </a>
          <a href="/admin/reservations" className="flex items-center gap-3 px-4 py-3 rounded-lg bg-orange-500 border border-white text-white font-medium">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14" />
            </svg>
            Reservasi
          </a>
          <a href="/admin/restoran" className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-800 text-white">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 6a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            Restoran Terdaftar
          </a>
        </nav>
        <div className="p-6 border-t border-gray-700">
          <a href="/logout" className="flex items-center gap-3 text-gray-300 hover:text-white">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 6v.01M6 12h12v-2H6v2z" />
            </svg>
            Keluar
          </a>
        </div>
        <div className="absolute bottom-4 left-4 w-10 h-10 rounded-full bg-black text-white flex items-center justify-center text-lg font-bold">N</div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 overflow-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-xl font-bold text-black">Daftar Reservasi</h1>
          <div className="flex gap-2">
            <button className="px-4 py-2 bg-gray-200 text-black rounded-md text-sm font-medium hover:bg-gray-300">
              Hari Ini
            </button>
            <button className="px-4 py-2 bg-gray-200 text-black rounded-md text-sm font-medium hover:bg-gray-300">
              Minggu Ini
            </button>
          </div>
        </div>

        {/* Tabel Reservasi */}
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Pelanggan</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tanggal & Waktu</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Jumlah Tamu</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Meja</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Kontak</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Aksi</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {reservasiList.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-6 py-4 text-center text-gray-500">
                    Tidak ada reservasi.
                  </td>
                </tr>
              ) : (
                reservasiList.map((reservasi) => (
                  <tr key={reservasi.objectId}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{reservasi.nama}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      <div className="flex items-center gap-2">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14" />
                        </svg>
                        {formatDate(reservasi.tanggal)}
                      </div>
                      <div className="flex items-center gap-2 mt-1">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        {reservasi.waktu}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      <div className="flex items-center gap-1">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-5.356-5.357M15 21H9m11-11.5a4 4 0 10-8 0v7.5a4 4 0 008 0z" />
                        </svg>
                        {reservasi.jumlahTamu}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-orange-100 text-orange-800">
                        {reservasi.meja}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      <div className="flex flex-col gap-1">
                        <div className="flex items-center gap-1">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14v-2H5v2z" />
                          </svg>
                          {reservasi.email}
                        </div>
                        <div className="flex items-center gap-1">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 010.948 0.684l1.498 4.493a1 1 0 01-0.502 0.95l-1.498 4.493a1 1 0 01-0.502 0.95m0 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2zm7-2a2 2 0 012 2h6a2 2 0 012 2v6a2 2 0 01-2 2H9a2 2 0 01-2-2v-6a2 2 0 012-2z" />
                          </svg>
                          {reservasi.telepon}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(reservasi.status)}`}>
                        {reservasi.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                      {reservasi.status === 'Tertunda' && (
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => updateStatus(reservasi.objectId, 'Terkonfirmasi')}
                            className="px-3 py-1 bg-blue-100 text-blue-800 rounded-md text-sm font-medium hover:bg-blue-200"
                          >
                            Konfirmasi
                          </button>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => {
                              const file = e.target.files?.[0];
                              if (file) {
                                const reader = new FileReader();
                                reader.onloadend = () => {
                                  updateStatus(reservasi.objectId, 'Terkonfirmasi', reader.result as string);
                                };
                                reader.readAsDataURL(file);
                              }
                            }}
                            className="hidden"
                            id={`upload-${reservasi.objectId}`}
                          />
                          <label
                            htmlFor={`upload-${reservasi.objectId}`}
                            className="cursor-pointer px-3 py-1 bg-orange-100 text-orange-800 rounded-md text-sm font-medium hover:bg-orange-200"
                          >
                            Upload Foto
                          </label>
                        </div>
                      )}
                      {reservasi.status === 'Terkonfirmasi' && (
                        <button
                          onClick={() => updateStatus(reservasi.objectId, 'Selesai')}
                          className="px-3 py-1 bg-green-100 text-green-800 rounded-md text-sm font-medium hover:bg-green-200"
                        >
                          Selesai
                        </button>
                      )}
                      {reservasi.status === 'Selesai' && (
                        <span className="px-3 py-1 bg-gray-100 text-gray-800 rounded-md text-sm font-medium">
                          Selesai
                        </span>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}