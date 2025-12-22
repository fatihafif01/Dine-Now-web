// Footer.tsx
import Link from 'next/link';

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white py-12 px-4">
      <div className="max-w-6xl mx-auto text-center">
        {/* Logo / Brand */}
        <h2 className="text-2xl font-bold text-orange-500 mb-2">DineNow</h2>
        
        {/* Tagline */}
        <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
          Pintu gerbang Anda menuju pengalaman bersantap yang luar biasa.
        </p>

        {/* Links */}
        <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-400">
          <Link href="/about" className="hover:text-white transition-colors">
            Tentang Kami
          </Link>
          <Link href="/help" className="hover:text-white transition-colors">
            Bantuan
          </Link>
          <Link href="/privacy" className="hover:text-white transition-colors">
            Privasi
          </Link>
          <Link href="/terms" className="hover:text-white transition-colors">
            Syarat & Ketentuan
          </Link>
        </div>
        <p className="text-xs text-gray-500 mt-5">
          © {new Date().getFullYear()} DineNow. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;