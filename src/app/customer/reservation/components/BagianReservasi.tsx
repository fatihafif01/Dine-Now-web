'use client';

import { X } from 'lucide-react';

// Interface khusus untuk data reservasi
interface ReservationDetailData {
  id: string;
  restaurantName: string;
  cuisine: string;
  date: string; // Format: YYYY-MM-DD
  time: string; // Format: HH:mm
  guests: number;
  table: string;
  location: string;
  imageUrl: string;
  contactEmail: string;
  contactPhone: string;
}

interface ReservationDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  reservation: ReservationDetailData;
}

export default function ReservationDetailModal({
  isOpen,
  onClose,
  reservation,
}: ReservationDetailModalProps) {
  if (!isOpen) return null;

  // Format tanggal: 2025-12-15 → 15/12/2025
  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    return `${day}/${month}/${year}`;
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-lg max-w-md w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="p-6 border-b">
          <div className="flex justify-between items-start">
            <div>
              <h2 className="text-sm text-gray-500">ID Reservasi: #{reservation.id}</h2>
              <div className="flex items-center gap-3 mt-2">
                <img
                  src={reservation.imageUrl}
                  alt={reservation.restaurantName}
                  className="w-12 h-12 rounded-lg object-cover"
                />
                <div>
                  <h3 className="text-xl font-bold text-gray-900">{reservation.restaurantName}</h3>
                  <p className="text-sm text-gray-500">{reservation.cuisine}</p>
                </div>
              </div>
            </div>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="p-6 space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <h4 className="text-xs font-semibold text-gray-500 mb-1">TANGGAL</h4>
              <div className="flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14" />
                </svg>
                <span className="text-sm text-gray-900">{formatDate(reservation.date)}</span>
              </div>
            </div>
            <div>
              <h4 className="text-xs font-semibold text-gray-500 mb-1">WAKTU</h4>
              <div className="flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="text-sm text-gray-900">{reservation.time} WIB</span>
              </div>
            </div>
            <div>
              <h4 className="text-xs font-semibold text-gray-500 mb-1">TAMU</h4>
              <div className="flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.196A6.003 6.003 0 0012 18v1z" />
                </svg>
                <span className="text-sm text-gray-900">{reservation.guests} Orang</span>
              </div>
            </div>
            <div>
              <h4 className="text-xs font-semibold text-gray-500 mb-1">MEJA</h4>
              <div className="flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9M5 11V9m2 2a2 2 0 100 4h12a2 2 0 100-4M5 13a2 2 0 002-2V9m0 4h12" />
                </svg>
                <span className="text-sm text-gray-900">{reservation.table}</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-semibold text-gray-500 mb-1">LOKASI</h4>
            <div className="flex items-start gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-orange-500 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.995 1.995 0 01-2.828 0l-4.244-4.244a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <span className="text-sm text-gray-900">{reservation.location}</span>
            </div>
          </div>

          <div className="pt-4 border-t">
            <h4 className="font-semibold text-gray-900 mb-2">Informasi Kontak</h4>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14a4 4 0 01-4-4V6a4 4 0 118 0v4a4 4 0 01-4 4z" />
                </svg>
                <span className="text-sm text-gray-900">Pengguna DineNow</span>
              </div>
              <div className="flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14v-2H5v2z" />
                </svg>
                <span className="text-sm text-gray-900">{reservation.contactEmail}</span>
              </div>
              <div className="flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.707.293l2.414 2.414A1 1 0 0113 7.414V13a1 1 0 01-1 1h-2a1 1 0 01-1-1V8.586l-2.414-2.414A1 1 0 016.586 5H4a2 2 0 01-2-2z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 5a2 2 0 012 2v3.28a1 1 0 01-.707.293l-2.414 2.414A1 1 0 0117 14v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6a1 1 0 011-1h2a1 1 0 011-1h2a1 1 0 011-1z" />
                </svg>
                <span className="text-sm text-gray-900">{reservation.contactPhone}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 border-t">
          <button
            onClick={onClose}
            className="w-full py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
}