'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';

// Sesuaikan struktur data agar cocok dengan tampilan (tanpa menu)
interface Restoran {
  id: string;
  nama: string;
  cuisine: string;
  priceRange: string;
  rating: number;
  city: string;
  location: string;
  imageUrl: string;
  noRek: string;
}

// Data restoran statis — diambil dari data Anda, disesuaikan field-nya
const RESTAURANTS: Restoran[] = [
  {
    id: '1',
    nama: 'Seribu Rasa Menteng',
    cuisine: 'Indonesian',
    priceRange: '$$$',
    rating: 4.8,
    city: 'Jakarta Pusat',
    location: 'Jl. H. Agus Salim No. 128, Menteng',
    imageUrl: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80',
    noRek: '1234-5678-9012 (BCA a/n Seribu Rasa)',
  },
  {
    id: '2',
    nama: 'Sushi Tei Senayan',
    cuisine: 'Japanese',
    priceRange: '$$$',
    rating: 4.9,
    city: 'Jakarta Pusat',
    location: 'Plaza Senayan, Lt. 4, Jakarta Pusat',
    imageUrl: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&q=80',
    noRek: '8765-4321-0987 (BCA a/n Sushi Tei)',
  },
  {
    id: '3',
    nama: 'Dapur Cikajang',
    cuisine: 'Indonesian',
    priceRange: '$$',
    rating: 4.6,
    city: 'Jakarta Timur',
    location: 'Jl. Raya Cikajang No. 45, Cijantung',
    imageUrl: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&q=80',
    noRek: '1122-3344-5566 (Mandiri a/n Dapur Cikajang)',
  },
  {
    id: '4',
    nama: 'West Side Grill',
    cuisine: 'Western',
    priceRange: '$$$',
    rating: 4.7,
    city: 'Jakarta Barat',
    location: 'Jl. Panjang No. 12, Kebon Jeruk',
    imageUrl: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&q=80',
    noRek: '2233-4455-6677 (BCA a/n West Side Grill)',
  },
  {
    id: '5',
    nama: 'Seafood 68 Muara Karang',
    cuisine: 'Seafood',
    priceRange: '$$',
    rating: 4.8,
    city: 'Jakarta Utara',
    location: 'Jl. Muara Karang Raya No. 68, Penjaringan',
    imageUrl: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800&q=80',
    noRek: '3344-5566-7788 (BNI a/n Seafood 68)',
  },
  {
    id: '6',
    nama: 'Saung Talaga',
    cuisine: 'Indonesian',
    priceRange: '$$',
    rating: 4.5,
    city: 'Depok',
    location: 'Jl. Raya Sawangan No. 50, Pancoran Mas',
    imageUrl: 'https://images.unsplash.com/photo-1528605248644-14dd04022da1?w=800&q=80',
    noRek: '4455-6677-8899 (BRI a/n Saung Talaga)',
  },
  {
    id: '7',
    nama: 'The Bistro Bogor',
    cuisine: 'Western',
    priceRange: '$$$',
    rating: 4.6,
    city: 'Bogor',
    location: 'Jl. Pajajaran Indah V No. 7, Bogor Tengah',
    imageUrl: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?w=800&q=80',
    noRek: '5566-7788-9900 (CIMB Niaga a/n The Bistro)',
  },
  {
    id: '8',
    nama: 'Kayu Kayu Restaurant',
    cuisine: 'Asian Fusion',
    priceRange: '$$$',
    rating: 4.7,
    city: 'Tangerang',
    location: 'Jl. MH Thamrin No. 10, Cikokol',
    imageUrl: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&q=80',
    noRek: '6677-8899-0011 (BCA a/n Kayu Kayu)',
  },
  {
    id: '9',
    nama: 'Breeze Lounge BSD',
    cuisine: 'International',
    priceRange: '$$$',
    rating: 4.8,
    city: 'Tangerang Selatan',
    location: 'The Breeze BSD City, Jl. Grand Boulevard',
    imageUrl: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?w=800&q=80',
    noRek: '7788-9900-1122 (Permata a/n Breeze Lounge)',
  },
  {
    id: '10',
    nama: 'Bebek Kaleyo Bekasi',
    cuisine: 'Indonesian',
    priceRange: '$$',
    rating: 4.6,
    city: 'Bekasi',
    location: 'Jl. KH. Noer Ali No. 25, Bekasi Selatan',
    imageUrl: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=80',
    noRek: '8899-0011-2233 (BSI a/n Bebek Kaleyo)',
  },
  {
    id: '11',
    nama: 'Plataran Dharmawangsa',
    cuisine: 'Indonesian',
    priceRange: '$$$',
    rating: 4.9,
    city: 'Jakarta Selatan',
    location: 'Jl. Dharmawangsa Raya No. 6, Kebayoran Baru',
    imageUrl: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80',
    noRek: '9900-1122-3344 (BCA a/n Plataran)',
  },
  {
    id: '12',
    nama: 'Union Senopati',
    cuisine: 'Western',
    priceRange: '$$$',
    rating: 4.8,
    city: 'Jakarta Selatan',
    location: 'Jl. Senopati No. 39, Kebayoran Baru',
    imageUrl: 'https://images.unsplash.com/photo-1551218808-94e220e084d2?w=800&q=80',
    noRek: '0011-2233-4455 (BCA a/n Union Senopati)',
  },
];

export default function RestoranTerdaftarPage() {
  const router = useRouter();

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('userRole');
    router.push('/');
  };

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
          <Link href="/admin/reservations" className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-800 text-white">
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
          <button onClick={handleLogout} className="flex items-center gap-3 text-gray-300 hover:text-white w-full text-left">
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
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-xl font-bold text-black">Restoran Terdaftar</h1>
        </div>

        {/* Tabel Restoran */}
        <div className="bg-white rounded-lg shadow overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-black uppercase tracking-wider">Nama</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-black uppercase tracking-wider">Kota</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-black uppercase tracking-wider">Lokasi</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-black uppercase tracking-wider">Rating</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-black uppercase tracking-wider">No. Rek</th>

              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {RESTAURANTS.map((restoran) => (
                <tr key={restoran.id}>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <img
                        src={restoran.imageUrl}
                        alt={restoran.nama}
                        className="w-10 h-10 rounded object-cover mr-3"
                        onError={(e) => (e.currentTarget.src = '/food.png')}
                      />
                      <div>
                        <div className="text-sm font-medium text-gray-900">{restoran.nama}</div>
                        <div className="text-sm text-gray-500">{restoran.cuisine}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{restoran.city}</td>
                  <td className="px-6 py-4 text-sm text-gray-900 max-w-xs truncate">{restoran.location}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                      ★ {restoran.rating}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">{restoran.noRek}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}