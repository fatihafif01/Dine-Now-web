// src/app/help/page.tsx
import Link from 'next/link';
import { ArrowLeft, HelpCircle } from 'lucide-react';

export default function HelpPage() {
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
          <HelpCircle className="w-8 h-8 text-orange-600" />
          <h1 className="text-3xl font-bold text-gray-900">Pusat Bantuan</h1>
        </div>

        <div className="space-y-8">
          <div>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">Bagaimana cara membuat reservasi?</h2>
            <ol className="list-decimal pl-5 space-y-2 text-gray-700">
              <li>Pilih restoran dari daftar atau peta.</li>
              <li>Klik "Lihat Detail" untuk melihat menu dan informasi.</li>
              <li>Pilih tanggal, waktu, jumlah tamu, dan meja yang tersedia.</li>
              <li>Lanjutkan ke pembayaran dan unggah bukti transfer.</li>
              <li>Reservasi Anda akan dikonfirmasi dalam waktu 30 menit.</li>
            </ol>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">Bagaimana cara membatalkan reservasi?</h2>
            <p className="text-gray-700">
              Saat ini, pembatalan reservasi hanya dapat dilakukan dengan menghubungi kami langsung melalui email atau telepon. Pastikan untuk menyertakan ID reservasi Anda.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">Apa yang harus saya lakukan jika pembayaran belum dikonfirmasi?</h2>
            <p className="text-gray-700">
              Jika dalam waktu 30 menit pembayaran belum dikonfirmasi, silakan periksa ulang bukti transfer Anda. Jika sudah benar, hubungi tim support kami.
            </p>
          </div>

          <div className="mt-10 p-6 bg-blue-50 rounded-xl border border-blue-100">
            <h3 className="font-bold text-blue-800 mb-2">Butuh Bantuan Lebih Lanjut?</h3>
            <p className="text-blue-700">
              Hubungi kami: <a href="mailto:support@dinenow.com" className="underline">support@dinenow.com</a><br />
              Atau telepon: (021) 1234-5679 (Senin–Jumat, 09.00–17.00)
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}