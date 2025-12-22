// src/app/admin/restoran/page.tsx
'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

interface Restoran {
  objectId: string;
  nama: string;
  cuisine: string;
  priceRange: string;
  rating: number;
  city: string;
  location: string;
  imageUrl: string;
  description: string;
  noRek: string;
}

const BACKENDLESS_APP_ID = '32DD7093-95AA-4875-842D-24AB30654CF2';
const BACKENDLESS_API_KEY = '936BFAD8-8AD1-4426-82F4-C07331E4D87E';
const API_URL = `https://api.backendless.com/${BACKENDLESS_APP_ID}/${BACKENDLESS_API_KEY}/data/Restoran`;

export default function RestoranTerdaftarPage() {
  const [restoranList, setRestoranList] = useState<Restoran[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchRestoran = async () => {
    try {
      const response = await fetch(API_URL);
      if (response.ok) {
        const data = await response.json();
        setRestoranList(data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRestoran();
    const interval = setInterval(fetchRestoran, 10000);
    return () => clearInterval(interval);
  }, []);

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
          <Link href="/admin/status-denah" className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-800 text-white">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
            </svg>
            Status Denah
          </Link>
          <Link href="/admin/reservasi" className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-800 text-white">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14" />
            </svg>
            Reservasi
          </Link>
          <Link href="/admin/restoran" className="flex items-center gap-3 px-4 py-3 rounded-lg bg-orange-500 border border-white text-white font-medium">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 6a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            Restoran Terdaftar
          </Link>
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
          <h1 className="text-xl font-bold text-black">Restoran Terdaftar</h1>
          <Link
            href="/admin/tambah-restoran"
            className="px-4 py-2 bg-orange-500 text-white rounded-md font-medium"
          >
            + Tambah Restoran
          </Link>
        </div>

        {loading ? (
          <p className="text-gray-500">Memuat data...</p>
        ) : restoranList.length === 0 ? (
          <div className="bg-white rounded-lg p-8 text-center">
            <p className="text-gray-500">Belum ada restoran terdaftar.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {restoranList.map((restoran) => (
              <div key={restoran.objectId} className="bg-white rounded-lg shadow overflow-hidden">
                <div className="h-48 overflow-hidden">
                  <img
                    src={restoran.imageUrl}
                    alt={restoran.nama}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-4">
                  <h2 className="font-bold text-lg text-gray-900">{restoran.nama}</h2>
                  <p className="text-sm text-gray-600">{restoran.cuisine} • {restoran.city}</p>
                  <div className="mt-2 flex items-center gap-1">
                    <span className="text-yellow-500">★</span>
                    <span className="text-sm">{restoran.rating}</span>
                  </div>
                  <p className="text-xs mt-2 text-gray-500 line-clamp-2">{restoran.description}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}