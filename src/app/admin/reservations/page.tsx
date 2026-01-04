// src/app/admin/reservations/page.tsx
'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { CheckCircle, XCircle, Eye } from 'lucide-react';

interface Reservation {
  objectId: string;
  nama: string;
  email: string;
  telepon: string;
  tanggal: string;
  waktu: string;
  jumlahTamu: number;
  meja: string;
  status: string;
  restaurantId: number;
  restaurantName: string;
  metodePembayaran: string;
  created: number;
}

const BACKENDLESS_APP_ID = '32DD7093-95AA-4875-842D-24AB30654CF2';
const BACKENDLESS_API_KEY = '936BFAD8-8AD1-4426-82F4-C07331E4D87E';
const API_URL = `https://api.backendless.com/${BACKENDLESS_APP_ID}/${BACKENDLESS_API_KEY}/data/Reservasi`;

export default function ReservationsPage() {
  const router = useRouter();
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [filter, setFilter] = useState<'all' | 'Tertunda' | 'Dikonfirmasi' | 'Ditolak'>('all');

  // ✅ Ambil foto dari localStorage berdasarkan objectId
  const getPaymentProof = (objectId: string): string | null => {
    return localStorage.getItem(`payment_proof_${objectId}`);
  };

  const fetchReservations = async () => {
    try {
      const response = await fetch(`${API_URL}?sortBy=created%20desc`);
      if (response.ok) {
        const data = await response.json();
        setReservations(data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (id: string, newStatus: string) => {
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      });
      if (response.ok) {
        fetchReservations();
      }
    } catch (err) {
      console.error('Gagal update status:', err);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('userRole');
    localStorage.removeItem('userName');
    localStorage.removeItem('userEmail');
    router.push('/');
  };

  useEffect(() => {
    // Cek autentikasi
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    const userRole = localStorage.getItem('userRole');
    
    if (!isLoggedIn || userRole !== 'admin') {
      router.push('/auth/login');
      return;
    }

    fetchReservations();
    const interval = setInterval(fetchReservations, 10000);
    return () => clearInterval(interval);
  }, [router]);

  const filteredReservations = filter === 'all' 
    ? reservations 
    : reservations.filter(r => r.status === filter);

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-900 text-white flex flex-col">
        <div className="p-6 border-b border-gray-700">
          <h1 className="text-xl font-bold text-orange-400">DineNow</h1>
          <p className="text-sm text-gray-300">Admin Dashboard</p>
        </div>
        <nav className="flex-1 py-4 space-y-2 px-4">
          <Link href="/admin/dashboard" className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-800 text-white">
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
          <Link href="/admin/reservations" className="flex items-center gap-3 px-4 py-3 rounded-lg bg-orange-500 border border-white text-white font-medium">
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
          <button onClick={handleLogout} className="flex items-center gap-3 text-gray-300 hover:text-white w-full">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
            Keluar
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 overflow-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-black">Daftar Reservasi</h1>
        </div>

        {/* Filter */}
        <div className="flex gap-2 mb-6">
          {['all', 'Tertunda', 'Dikonfirmasi', 'Ditolak'].map((status) => (
            <button
              key={status}
              onClick={() => setFilter(status as any)}
              className={`px-4 py-2 rounded-lg font-medium transition ${
                filter === status
                  ? 'bg-orange-500 text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-300'
              }`}
            >
              {status === 'all' ? 'Semua' : status}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="bg-white rounded-lg p-8 text-center">
            <p className="text-gray-500">Memuat data...</p>
          </div>
        ) : filteredReservations.length === 0 ? (
          <div className="bg-white rounded-lg p-8 text-center">
            <p className="text-gray-500">
              {filter === 'all' ? 'Belum ada reservasi.' : `Tidak ada reservasi dengan status ${filter}.`}
            </p>
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Nama</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Kontak</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Restoran</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tanggal & Waktu</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Meja</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tamu</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Metode</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Bukti</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Aksi</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredReservations.map((r) => {
                  const paymentProof = getPaymentProof(r.objectId);
                  
                  return (
                    <tr key={r.objectId} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{r.nama}</td>
                      <td className="px-6 py-4 text-sm text-gray-900">
                        <div>{r.email}</div>
                        <div className="text-gray-500">{r.telepon}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{r.restaurantName}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        <div>{new Date(r.tanggal).toLocaleDateString('id-ID')}</div>
                        <div className="text-gray-500">{r.waktu}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{r.meja}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{r.jumlahTamu}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          r.metodePembayaran === 'upload'
                            ? 'bg-blue-100 text-blue-800'
                            : 'bg-purple-100 text-purple-800'
                        }`}>
                          {r.metodePembayaran === 'upload' ? 'Upload' : 'QRIS'}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm">
                        {paymentProof ? (
                          <button
                            onClick={() => setSelectedImage(paymentProof)}
                            className="flex items-center gap-1 text-blue-600 hover:text-blue-800 font-medium"
                          >
                            <Eye className="w-4 h-4" />
                            Lihat
                          </button>
                        ) : (
                          <span className="text-gray-400 text-xs">Tidak ada</span>
                        )}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          r.status === 'Dikonfirmasi'
                            ? 'bg-green-100 text-green-800'
                            : r.status === 'Tertunda'
                            ? 'bg-yellow-100 text-yellow-800'
                            : 'bg-red-100 text-red-800'
                        }`}>
                          {r.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm">
                        {r.status === 'Tertunda' ? (
                          <div className="flex gap-2">
                            <button
                              onClick={() => updateStatus(r.objectId, 'Dikonfirmasi')}
                              className="p-1.5 text-green-600 hover:bg-green-50 rounded-lg transition"
                              title="Konfirmasi"
                            >
                              <CheckCircle className="w-5 h-5" />
                            </button>
                            <button
                              onClick={() => updateStatus(r.objectId, 'Ditolak')}
                              className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg transition"
                              title="Tolak"
                            >
                              <XCircle className="w-5 h-5" />
                            </button>
                          </div>
                        ) : (
                          <span className="text-gray-400">-</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </main>

      {/* Modal Preview Foto */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative max-w-4xl max-h-[90vh]">
            <img
              src={selectedImage}
              alt="Bukti Pembayaran"
              className="max-w-full max-h-[90vh] object-contain rounded-lg shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute -top-4 -right-4 bg-white text-gray-900 px-4 py-2 rounded-lg font-medium hover:bg-gray-100 shadow-lg"
            >
              ✕ Tutup
            </button>
          </div>
        </div>
      )}
    </div>
  );
}