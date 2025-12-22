'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { User, UtensilsCrossed, LogOut } from 'lucide-react';

export default function Navbar() {
  const router = useRouter();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userRole, setUserRole] = useState<'customer' | 'admin' | null>(null);

  useEffect(() => {
    const loggedIn = localStorage.getItem('isLoggedIn') === 'true';
    const role = localStorage.getItem('userRole') as 'customer' | 'admin' | null;
    setIsLoggedIn(loggedIn);
    setUserRole(role);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('userRole');
    setIsLoggedIn(false);
    setUserRole(null);
    router.push('/');
  };

  const handleNavigation = (path: string) => {
    if (isLoggedIn) {
      router.push(path);
    } else {
      // Jika belum login, arahkan ke halaman login
      router.push('/auth/login');
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-200 shadow-md transition-transform duration-500 ease-out">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-3 cursor-pointer transform transition-transform duration-300 hover:scale-110 hover:rotate-3"
        >
          <UtensilsCrossed className="w-8 h-8 text-orange-400" strokeWidth={2.5} />
          <span className="text-3xl font-bold text-orange-400">DineNow</span>
        </Link>

        {/* Menu + Auth */}
        <div className="flex items-center gap-10">
          {/* Reservasi */}
          <button
            onClick={() => handleNavigation('/customer/reservation')}
            className="text-lg text-gray-600 font-medium transition-transform duration-300 hover:scale-105 hover:text-orange-400"
          >
            Reservasi
          </button>

          {/* Favorit */}
          <button
            onClick={() => handleNavigation('/customer/favorite')}
            className="text-lg text-gray-600 font-medium transition-transform duration-300 hover:scale-105 hover:text-orange-400"
          >
            Favorit
          </button>

          {/* Auth Area */}
          <div className="flex items-center gap-4">
            {isLoggedIn ? (
              <>
                {/* Profil — ikon orang */}
                <Link
                  href={userRole === 'admin' ? '/admin/dashboard' : '/profile'}
                  className="flex items-center gap-2 px-6 py-2.5 text-lg bg-orange-600 text-white rounded-lg font-medium shadow-sm hover:scale-105 hover:bg-orange-700 transition-all"
                >
                  <User className="w-5 h-5" />
                  Profil
                </Link>

                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 px-6 py-2.5 text-lg border border-orange-400 text-orange-400 rounded-lg font-medium transition-all duration-300 hover:scale-105 hover:bg-orange-50"
                >
                  <LogOut className="w-5 h-5" />
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/auth/register"
                  className="px-6 py-2.5 text-lg border border-orange-400 text-orange-400 rounded-lg font-medium transition-all duration-300 hover:scale-105 hover:bg-orange-50"
                >
                  Daftar
                </Link>

                <Link
                  href="/auth/login"
                  className="flex items-center gap-2 px-6 py-2.5 text-lg bg-orange-600 text-white rounded-lg font-medium shadow-sm hover:scale-105 hover:bg-orange-700"
                >
                  <User className="w-5 h-5" />
                  Masuk
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}