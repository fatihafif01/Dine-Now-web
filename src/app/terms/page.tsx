// src/app/terms/page.tsx
import Link from 'next/link';
import { ArrowLeft, FileText } from 'lucide-react';

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-white">
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center">
          <Link href="/" className="flex items-center gap-2 text-gray-600 hover:text-gray-800">
            <ArrowLeft className="w-5 h-5" />
            Kembali ke Beranda
          </Link>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
        <div className="flex items-center gap-3 mb-6">
          <FileText className="w-8 h-8 text-purple-600" />
          <h1 className="text-3xl font-bold text-gray-900">Syarat & Ketentuan</h1>
        </div>

        <div className="prose prose-gray max-w-none space-y-6 text-gray-700">
          <p>
            Dengan menggunakan layanan DineNow, Anda setuju untuk terikat oleh syarat dan ketentuan berikut:
          </p>

          <h2 className="text-xl font-semibold text-gray-900">1. Penggunaan Layanan</h2>
          <p>
            Layanan ini hanya boleh digunakan untuk keperluan pribadi dan non-komersial. Anda bertanggung jawab atas akurasi informasi yang Anda berikan.
          </p>

          <h2 className="text-xl font-semibold text-gray-900">2. Pembayaran & Deposit</h2>
          <p>
            Setiap reservasi memerlukan deposit sebesar Rp 300.000. Pembayaran harus dilakukan dalam waktu 30 menit setelah mengunggah bukti transfer.
          </p>

          <h2 className="text-xl font-semibold text-gray-900">3. Pembatalan</h2>
          <p>
            Pembatalan reservasi dikenakan biaya administrasi sebesar 20% dari deposit. Pembatalan dalam waktu 2 jam sebelum jadwal tidak dapat dikembalikan.
          </p>

          <h2 className="text-xl font-semibold text-gray-900">4. Perubahan oleh Restoran</h2>
          <p>
            Restoran berhak mengubah menu, harga, atau jam operasional tanpa pemberitahuan sebelumnya. DineNow tidak bertanggung jawab atas perubahan tersebut.
          </p>

          <h2 className="text-xl font-semibold text-gray-900">5. Hukum yang Berlaku</h2>
          <p>
            Syarat dan ketentuan ini diatur oleh hukum Republik Indonesia. Segala perselisihan akan diselesaikan di pengadilan yang berwenang di Jakarta.
          </p>

          <p className="mt-6 italic">
            Terakhir diperbarui: 1 Januari 2025
          </p>
        </div>
      </div>
    </div>
  );
}