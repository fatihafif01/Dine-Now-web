// src/app/about/page.tsx
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center">
          <Link href="/" className="flex items-center gap-2 text-gray-600 hover:text-gray-800">
            <ArrowLeft className="w-5 h-5" />
            Kembali ke Beranda
          </Link>
        </div>
      </header>

      {/* Konten */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">Tentang Kami</h1>
        
        <div className="prose prose-gray max-w-none">
          <p className="text-gray-700 leading-relaxed mb-6">
            <strong>DineNow</strong> adalah platform reservasi restoran terkemuka di Indonesia yang membantu Anda menemukan, memesan, dan menikmati pengalaman kuliner terbaik di berbagai kota seperti Jakarta, Bogor, Depok, Tangerang, dan Bekasi.
          </p>
          
          <p className="text-gray-700 leading-relaxed mb-6">
            Didirikan pada tahun 2024, misi kami adalah menyederhanakan proses reservasi restoran dan memberikan akses mudah ke berbagai pilihan kuliner berkualitas tinggi, dari restoran lokal hingga tempat makan premium.
          </p>

          <h2 className="text-xl font-semibold text-gray-900 mt-8 mb-4">Nilai Kami</h2>
          <ul className="list-disc pl-5 space-y-2 text-gray-700">
            <li>Kemudahan dan kenyamanan dalam pemesanan</li>
            <li>Kemitraan dengan restoran berkualitas</li>
            <li>Komitmen terhadap kepuasan pelanggan</li>
            <li>Inovasi berkelanjutan dalam teknologi</li>
          </ul>

          <div className="mt-10 p-6 bg-orange-50 rounded-xl border border-orange-100">
            <h3 className="font-bold text-orange-800 mb-2">Hubungi Kami</h3>
            <p className="text-orange-700">
              Email: <a href="mailto:info@dinenow.com" className="underline">info@dinenow.com</a><br />
              Telepon: (021) 1234-5678
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}