// src/app/customer/reservations/page.tsx
'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Calendar,
  Clock,
  Users,
  MapPin,
  CheckCircle,
  ForkKnife,
} from 'lucide-react';
import Navbar from '@/components/customer/navbar';
import ReservationDetailModal from './components/BagianReservasi';

// Interface untuk data reservasi
interface Reservation {
  id: string;
  restaurantId: number;
  restaurantName: string;
  cuisine: string;
  date: string; // Format: YYYY-MM-DD
  time: string; // Format: HH:mm
  guests: number;
  location: string;
  imageUrl: string;
  totalPrice: number;
  status: 'confirmed' | 'pending' | 'cancelled';
  table: string;
  contactEmail: string;
  contactPhone: string;
}

export default function ReservationsPage() {
  const router = useRouter();
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [selectedReservation, setSelectedReservation] = useState<Reservation | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Cek login dan ambil data reservasi
  useEffect(() => {
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    const userRole = localStorage.getItem('userRole');
    if (!isLoggedIn || userRole !== 'customer') {
      router.push('/auth/login');
      return;
    }

    // Data dummy — ganti dengan API atau localStorage jika diperlukan
    const mockReservations: Reservation[] = [
      {
        id: '1',
        restaurantId: 1,
        restaurantName: 'Seribu Rasa Menteng',
        cuisine: 'Indonesian',
        date: '2025-12-15',
        time: '19:00',
        guests: 2,
        location: 'Jl. H. Agus Salim No. 128, Menteng, Jakarta Pusat',
        imageUrl: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80',
        totalPrice: 480000,
        status: 'confirmed',
        table: 'Meja 8',
        contactEmail: 'budi@example.com',
        contactPhone: '+62 812-3456-7890',
      },
      {
        id: '2',
        restaurantId: 2,
        restaurantName: 'Sushi Tei Senayan',
        cuisine: 'Japanese',
        date: '2025-12-20',
        time: '20:30',
        guests: 4,
        location: 'Plaza Senayan, Lt. 4, Jakarta Pusat',
        imageUrl: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&q=80',
        totalPrice: 850000,
        status: 'confirmed',
        table: 'Meja 12',
        contactEmail: 'budi@example.com',
        contactPhone: '+62 812-3456-7890',
      },
    ];

    setReservations(mockReservations);
  }, [router]);

  // Format rupiah
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  // Format tanggal menjadi "Senin, 15 Desember 2025"
  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    const options: Intl.DateTimeFormatOptions = {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    };
    return new Intl.DateTimeFormat('id-ID', options).format(date);
  };

  // Buka modal detail
  const handleViewDetails = (reservation: Reservation) => {
    setSelectedReservation(reservation);
    setIsModalOpen(true);
  };

  // Arahkan ke halaman restoran untuk pesan lagi
  const handleOrderAgain = (restaurantId: number) => {
    router.push(`/restaurant/${restaurantId}`);
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-16">
      <Navbar />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 md:pt-16">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Reservasi Saya</h1>
          <p className="text-gray-600 mt-1">Kelola pesanan dan reservasi restoran Anda</p>
        </div>

        {reservations.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500">Anda belum memiliki reservasi.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6">
            {reservations.map((res) => (
              <div
                key={res.id}
                className="bg-white rounded-xl shadow-sm overflow-hidden flex flex-col md:flex-row"
              >
                <div className="relative w-full md:w-1/3 h-48 md:h-auto">
                  <img
                    src={res.imageUrl}
                    alt={res.restaurantName}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-3 left-3">
                    <span
                      className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${
                        res.status === 'confirmed'
                          ? 'bg-green-100 text-green-800'
                          : res.status === 'pending'
                          ? 'bg-yellow-100 text-yellow-800'
                          : 'bg-red-100 text-red-800'
                      }`}
                    >
                      {res.status === 'confirmed' && <CheckCircle className="w-3 h-3" />}
                      {res.status === 'pending' && <Clock className="w-3 h-3" />}
                      {res.status === 'cancelled' && <ForkKnife className="w-3 h-3" />}
                      {res.status === 'confirmed' && 'Terkonfirmasi'}
                      {res.status === 'pending' && 'Pending'}
                      {res.status === 'cancelled' && 'Dibatalkan'}
                    </span>
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start mb-2">
                      <h2 className="text-xl font-bold text-gray-900">{res.restaurantName}</h2>
                      <span className="text-lg font-semibold text-orange-600">
                        {formatCurrency(res.totalPrice)}
                      </span>
                    </div>

                    <div className="space-y-2 text-sm text-gray-600 mb-4">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        <span>{formatDate(res.date)}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4" />
                        <span>{res.time} WIB</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Users className="w-4 h-4" />
                        <span>{res.guests} Tamu</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4" />
                        <span>{res.location}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-3 mt-4">
                    <button
                      onClick={() => handleViewDetails(res)}
                      className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                    >
                      Lihat Detail
                    </button>
                    <button
                      onClick={() => handleOrderAgain(res.restaurantId)}
                      className="px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 flex items-center gap-2"
                    >
                      <ForkKnife className="w-4 h-4" />
                      Pesan Lagi
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* ✅ Modal Detail Reservasi — TIDAK MENGUBAH MenuReservation.tsx */}
      {isModalOpen && selectedReservation && (
        <ReservationDetailModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          reservation={selectedReservation}
        />
      )}
    </div>
  );
}