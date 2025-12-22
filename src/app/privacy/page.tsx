// src/app/privacy/page.tsx
import Link from 'next/link';
import { ArrowLeft, Shield } from 'lucide-react';

export default function PrivacyPage() {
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
          <Shield className="w-8 h-8 text-green-600" />
          <h1 className="text-3xl font-bold text-gray-900">Kebijakan Privasi</h1>
        </div>

        <div className="prose prose-gray max-w-none space-y-6 text-gray-700">
          <p>
            DineNow menghargai privasi Anda. Kebijakan ini menjelaskan bagaimana kami mengumpulkan, menggunakan, dan melindungi informasi pribadi Anda.
          </p>

          <h2 className="text-xl font-semibold text-gray-900">Informasi yang Kami Kumpulkan</h2>
          <ul className="list-disc pl-5 space-y-1">
            <li>Nama lengkap</li>
            <li>Email</li>
            <li>Nomor telepon</li>
            <li>Preferensi makanan</li>
            <li>Riwayat reservasi</li>
          </ul>

          <h2 className="text-xl font-semibold text-gray-900">Penggunaan Informasi</h2>
          <p>
            Informasi Anda digunakan untuk:
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li>Memproses reservasi restoran</li>
            <li>Memberikan rekomendasi yang relevan</li>
            <li>Memberikan layanan pelanggan</li>
            <li>Memperbaiki pengalaman pengguna</li>
          </ul>

          <h2 className="text-xl font-semibold text-gray-900">Keamanan Data</h2>
          <p>
            Kami menerapkan langkah-langkah keamanan teknis dan organisasi untuk melindungi data Anda dari akses, pengungkapan, atau penghancuran yang tidak sah.
          </p>

          <h2 className="text-xl font-semibold text-gray-900">Perubahan Kebijakan</h2>
          <p>
            Kami dapat memperbarui kebijakan ini sewaktu-waktu. Perubahan terbaru akan ditampilkan di halaman ini.
          </p>

          <p className="mt-6 italic">
            Terakhir diperbarui: 1 Januari 2025
          </p>
        </div>
      </div>
    </div>
  );
}