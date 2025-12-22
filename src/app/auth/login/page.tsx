'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { User, ShieldCheck, Mail, Lock, ArrowRight, ArrowLeft, ChefHat } from 'lucide-react';

export default function LoginPage() {
  const [activeTab, setActiveTab] = useState<'customer' | 'admin'>('customer');
  const [isLoading, setIsLoading] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const router = useRouter();

  // Auto-fill password untuk admin
  useEffect(() => {
    if (activeTab === 'admin') {
      setPassword('admin123');
    } else {
      setPassword('');
    }
  }, [activeTab]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMessage('');
    setSuccessMessage('');

    try {
      if (activeTab === 'admin') {
        // Login admin otomatis
        if (email.trim().toLowerCase() === 'admin1@gmail.com') {
          localStorage.setItem('isLoggedIn', 'true');
          localStorage.setItem('userRole', 'admin');
          setSuccessMessage('Admin berhasil login!');
          setTimeout(() => router.push('/admin/dashboard'), 800);
        } else {
          setErrorMessage('Email admin salah');
        }
      } else {
        // Login customer via Backendless
        const response = await fetch(
          `https://api.backendless.com/32DD7093-95AA-4875-842D-24AB30654CF2/936BFAD8-8AD1-4426-82F4-C07331E4D87E/data/Customers?where=email='${encodeURIComponent(
            email.trim()
          )}'`,
          { method: 'GET', headers: { 'Content-Type': 'application/json' } }
        );

        if (!response.ok) throw new Error('Gagal menghubungi server');

        const data = await response.json();

        if (data.length === 0) {
          setErrorMessage('Email tidak ditemukan');
        } else {
          const user = data[0];
          if (user.password !== password) {
            setErrorMessage('Password salah');
          } else {
            localStorage.setItem('isLoggedIn', 'true');
            localStorage.setItem('userRole', 'customer');
            setSuccessMessage('Customer berhasil login!');
            // Redirect ke dashboard customer
            setTimeout(() => router.push('/customer/dashboard'), 800);
          }
        }
      }
    } catch (err: any) {
      setErrorMessage(err.message || 'Terjadi kesalahan saat login');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        {/* Brand */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-orange-500 rounded-full mb-4 shadow-lg">
            <ChefHat className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">DineNow</h1>
          <p className="text-gray-500">Pengalaman bersantap terbaik Anda</p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl overflow-hidden p-8">
          {/* Tabs */}
          <div className="flex border-b border-gray-100 mb-6 relative">
            <button
              onClick={() => setActiveTab('customer')}
              className={`flex-1 py-4 text-sm font-medium ${
                activeTab === 'customer' ? 'text-orange-500' : 'text-gray-400 hover:text-gray-600'
              } relative`}
            >
              <div className="flex items-center justify-center gap-2">
                <User className="w-4 h-4" /> Pelanggan
              </div>
              {activeTab === 'customer' && (
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1/2 h-1 bg-orange-500" />
              )}
            </button>

            <button
              onClick={() => setActiveTab('admin')}
              className={`flex-1 py-4 text-sm font-medium ${
                activeTab === 'admin' ? 'text-orange-500' : 'text-gray-400 hover:text-gray-600'
              } relative`}
            >
              <div className="flex items-center justify-center gap-2">
                <ShieldCheck className="w-4 h-4" /> Admin
              </div>
              {activeTab === 'admin' && (
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1/2 h-1 bg-orange-500" />
              )}
            </button>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            {/* Email */}
            <div className="space-y-1">
              {activeTab === 'customer' && (
                <label className="text-xs font-semibold text-black uppercase tracking-wider">
                  Email Anda
                </label>
              )}
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 text-black transition-all"
                  placeholder={activeTab === 'customer' ? 'budi@contoh.com' : 'admin1@gmail.com'}
                />
              </div>
            </div>

            {/* Password */}
            <div className="space-y-1">
              {activeTab === 'customer' && (
                <label className="text-xs font-semibold text-black uppercase tracking-wider">
                  Password
                </label>
              )}
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 text-black transition-all"
                  placeholder={activeTab === 'customer' ? '••••••••' : 'admin123'}
                  readOnly={activeTab === 'admin'}
                />
              </div>
            </div>

            {/* Info password admin */}
            {activeTab === 'admin' && email.trim().toLowerCase() === 'admin1@gmail.com' && (
              <p className="text-xs text-orange-500 mt-1 italic">
                * Kata sandi akan diisi otomatis untuk akun ini.
              </p>
            )}

            {/* Pesan Error/Sukses */}
            {errorMessage && (
              <div className="text-red-500 text-sm font-medium bg-red-50 p-3 rounded-lg border border-red-200">
                {errorMessage}
              </div>
            )}
            {successMessage && (
              <div className="text-green-600 text-sm font-medium bg-green-50 p-3 rounded-lg border border-green-200">
                {successMessage}
              </div>
            )}

            {/* Buttons */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full mt-2 bg-orange-500 hover:bg-orange-600 text-white font-medium py-3 rounded-lg flex items-center justify-center gap-2 transition-all disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  Masuk
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => router.back()}
              className="w-full mt-2 flex items-center justify-center gap-2 border border-gray-300 hover:bg-orange-100 text-gray-700 font-medium py-3 rounded-lg transition-all"
            >
              <ArrowLeft className="w-4 h-4" />
              Kembali
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
