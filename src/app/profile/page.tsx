// src/app/customer/profile/page.tsx
'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  User,
  CreditCard,
  Bell,
  Settings,
  Edit,
  Camera,
  Mail,
  Phone,
  MapPin,
  Save,
  Trash2,
} from 'lucide-react';
import Navbar from '@/components/customer/navbar';

type ProfileTab = 'info' | 'payment' | 'notifications' | 'settings';

interface UserData {
  name: string;
  email: string;
  phone: string;
  location: string;
  memberSince: string;
  preferences: string[];
  avatar: string; // data URL atau URL gambar
  stats: {
    reservations: number;
    reviews: number;
    favorites: number;
  };
  paymentMethods: { id: string; type: string; number: string }[];
}

export default function CustomerProfilePage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<ProfileTab>('info');
  const [isEditing, setIsEditing] = useState(false);
  const [isEditingPreferences, setIsEditingPreferences] = useState(false);
  const [preferencesInput, setPreferencesInput] = useState('');
  const [paymentInput, setPaymentInput] = useState({ type: '', number: '' });

  // State untuk menyimpan data profil dari localStorage
  const [user, setUser] = useState<UserData>({
    name: 'Pengguna',
    email: 'budi@example.com',
    phone: '+62 812-3456-7890',
    location: 'Jakarta Selatan, DKI Jakarta',
    memberSince: 'Januari 2024',
    preferences: ['Halal', 'Vegetarian Friendly', 'Pedas', 'Outdoor Seating', 'Live Music'],
    avatar:
      'https://images.unsplash.com/photo-1599566150163-29194dcaad36?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdmF0YXIlMjBtYW58ZW58MXx8fHwxNzY1NjMwMDAwfDA&ixlib=rb-4.1.0&q=80&w=400  ',
    stats: {
      reservations: 12,
      reviews: 8,
      favorites: 5,
    },
    paymentMethods: [],
  });

  const [formData, setFormData] = useState({
    name: user.name,
    email: user.email,
    phone: user.phone,
    location: user.location,
  });

  // 💾 Muat data dari localStorage saat pertama kali komponen mount
  useEffect(() => {
    const storedUser = localStorage.getItem('customerProfile');
    if (storedUser) {
      try {
        const parsed = JSON.parse(storedUser);
        setUser(parsed);
        setFormData({
          name: parsed.name,
          email: parsed.email,
          phone: parsed.phone,
          location: parsed.location,
        });
      } catch (e) {
        console.error('Gagal memuat profil dari localStorage');
      }
    }

    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    const userRole = localStorage.getItem('userRole');
    if (!isLoggedIn || userRole !== 'customer') {
      router.push('/auth/login');
    }
  }, [router]);

  // 💾 Simpan data ke localStorage setiap kali `user` berubah
  useEffect(() => {
    localStorage.setItem('customerProfile', JSON.stringify(user));
  }, [user]);

  const handleSaveProfile = () => {
    setUser({ ...user, ...formData });
    setIsEditing(false);
  };

  const handleAddPreference = () => {
    if (preferencesInput.trim() && !user.preferences.includes(preferencesInput.trim())) {
      setUser({
        ...user,
        preferences: [...user.preferences, preferencesInput.trim()],
      });
      setPreferencesInput('');
    }
  };

  const handleRemovePreference = (pref: string) => {
    setUser({
      ...user,
      preferences: user.preferences.filter((p) => p !== pref),
    });
  };

  const handleAddPaymentMethod = () => {
    if (paymentInput.type.trim() && paymentInput.number.trim()) {
      setUser({
        ...user,
        paymentMethods: [
          ...user.paymentMethods,
          { id: crypto.randomUUID(), type: paymentInput.type, number: paymentInput.number },
        ],
      });
      setPaymentInput({ type: '', number: '' });
    }
  };

  const handleRemovePaymentMethod = (id: string) => {
    setUser({
      ...user,
      paymentMethods: user.paymentMethods.filter((p) => p.id !== id),
    });
  };

  // 🖼️ Handler Upload Gambar
  const handleAvatarChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        setUser((prev) => ({ ...prev, avatar: result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'info':
        return (
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Informasi Pribadi</h2>
            {isEditing ? (
              <div className="space-y-4">
                {(['name', 'email', 'phone', 'location'] as const).map((key) => (
                  <div key={key}>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      {key === 'name' ? 'Nama' : 
                       key === 'email' ? 'Email' :
                       key === 'phone' ? 'Telepon' : 'Lokasi'}
                    </label>
                    <input
                      type={key === 'email' ? 'email' : 'text'}
                      value={formData[key]}
                      onChange={(e) => setFormData({ ...formData, [key]: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg text-black"
                    />
                  </div>
                ))}
                <div className="flex gap-3">
                  <button
                    onClick={handleSaveProfile}
                    className="flex items-center gap-2 px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700"
                  >
                    <Save className="w-4 h-4" />
                    Simpan
                  </button>
                  <button
                    onClick={() => {
                      setIsEditing(false);
                      setFormData({
                        name: user.name,
                        email: user.email,
                        phone: user.phone,
                        location: user.location,
                      });
                    }}
                    className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                  >
                    Batal
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-gray-500" />
                  <span className="text-black">{user.email}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-gray-500" />
                  <span className="text-black">{user.phone}</span>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-gray-500 mt-0.5" />
                  <span className="text-black">{user.location}</span>
                </div>

                <div className="pt-4 border-t">
                  <h3 className="font-medium text-gray-900 mb-2">Preferensi Makanan</h3>
                  {isEditingPreferences ? (
                    <div className="flex gap-2 mb-2">
                      <input
                        type="text"
                        value={preferencesInput}
                        onChange={(e) => setPreferencesInput(e.target.value)}
                        placeholder="Tambah preferensi..."
                        className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm text-black"
                        onKeyDown={(e) => e.key === 'Enter' && handleAddPreference()}
                      />
                      <button
                        onClick={handleAddPreference}
                        className="px-3 py-2 bg-orange-600 text-white rounded-lg text-sm hover:bg-orange-700"
                      >
                        Tambah
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => setIsEditingPreferences(true)}
                      className="text-sm text-orange-600 hover:underline mb-2"
                    >
                      Edit preferensi
                    </button>
                  )}

                  <div className="flex flex-wrap gap-2">
                    {user.preferences.map((pref) => (
                      <span
                        key={pref}
                        className="px-3 py-1 bg-orange-100 text-orange-800 rounded-full text-sm flex items-center gap-1"
                      >
                        {pref}
                        {isEditingPreferences && (
                          <button
                            onClick={() => handleRemovePreference(pref)}
                            className="ml-1 hover:text-red-600"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        )}
                      </span>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => setIsEditing(true)}
                  className="mt-4 flex items-center gap-2 px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700"
                >
                  <Edit className="w-4 h-4" />
                  Edit Profil
                </button>
              </div>
            )}
          </div>
        );

      case 'payment':
        return (
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Metode Pembayaran</h2>
            <div className="space-y-4">
              {user.paymentMethods.length === 0 && (
                <p className="text-gray-500 text-center py-8">
                  Belum ada metode pembayaran yang ditambahkan.
                </p>
              )}

              {user.paymentMethods.map((method) => (
                <div
                  key={method.id}
                  className="flex justify-between items-center p-3 border rounded-lg"
                >
                  <div className="text-black">
                    {method.type} **** {method.number.slice(-4)}
                  </div>
                  <button
                    onClick={() => handleRemovePaymentMethod(method.id)}
                    className="text-red-600 hover:text-red-800"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}

              <div className="flex gap-2 mt-4">
                <input
                  type="text"
                  placeholder="Jenis kartu (Visa, Mastercard)"
                  value={paymentInput.type}
                  onChange={(e) =>
                    setPaymentInput({ ...paymentInput, type: e.target.value })
                  }
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-black"
                />
                <input
                  type="text"
                  placeholder="Nomor kartu"
                  value={paymentInput.number}
                  onChange={(e) =>
                    setPaymentInput({ ...paymentInput, number: e.target.value })
                  }
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-black"
                />
                <button
                  onClick={handleAddPaymentMethod}
                  className="px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700"
                >
                  Tambah
                </button>
              </div>
            </div>
          </div>
        );

      case 'notifications':
        return (
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Notifikasi</h2>
            <div className="space-y-4">
              {[
                { id: 'reservasi', label: 'Pembaruan Reservasi' },
                { id: 'promo', label: 'Promo & Diskon' },
                { id: 'ulasan', label: 'Permintaan Ulasan' },
                { id: 'akun', label: 'Keamanan Akun' },
              ].map((item) => (
                <div key={item.id} className="flex items-center justify-between">
                  <span className="text-black">{item.label}</span>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" defaultChecked />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-orange-300 rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-orange-600"></div>
                  </label>
                </div>
              ))}
            </div>
          </div>
        );

      case 'settings':
        return (
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Pengaturan Akun</h2>
            <div className="space-y-4">
              <button className="w-full text-left px-4 py-3 text-red-600 hover:bg-red-50 rounded-lg">
                Hapus Akun
              </button>
              <button
                onClick={() => {
                  localStorage.removeItem('isLoggedIn');
                  localStorage.removeItem('userRole');
                  localStorage.removeItem('customerProfile'); // ✅ Hapus data profil juga
                  router.push('/');
                }}
                className="w-full text-left px-4 py-3 text-red-600 hover:bg-red-50 rounded-lg"
              >
                Logout
              </button>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-16">
      <Navbar />

      {/* 🔥 Tambahkan padding top agar tidak tertutup Navbar */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-8 md:pt-16">
        <button
          onClick={() => router.push('/customer/dashboard')}
          className="mb-6 text-gray-600 hover:text-orange-600 flex items-center gap-2 font-medium"
        >
          ← Kembali ke Beranda
        </button>

        <div className="flex flex-col md:flex-row gap-8">
          {/* Sidebar */}
          <div className="w-full md:w-1/3 space-y-6">
            <div className="bg-white rounded-xl shadow-sm p-6 text-center">
              <div className="relative inline-block mb-4 group">
                <div className="relative overflow-hidden rounded-full border-4 border-orange-50 w-32 h-32 mx-auto">
                  <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <Camera className="w-8 h-8 text-white" />
                  </div>
                </div>
                {/* Input File Tersembunyi */}
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleAvatarChange}
                  className="hidden"
                  id="avatar-upload"
                />
                <label
                  htmlFor="avatar-upload"
                  className="absolute bottom-0 right-0 z-10 bg-orange-600 text-white p-2 rounded-full hover:bg-orange-700 transition-colors shadow-sm cursor-pointer"
                >
                  <Edit className="w-4 h-4" />
                </label>
              </div>
              <h2 className="text-xl font-bold text-gray-900 mb-1">{user.name}</h2>
              <p className="text-gray-500 text-sm mb-4">Member sejak {user.memberSince}</p>

              <div className="flex justify-center gap-4 border-t pt-4">
                <div className="text-center">
                  <div className="font-bold text-gray-900">{user.stats.reservations}</div>
                  <div className="text-xs text-gray-500">Reservasi</div>
                </div>
                <div className="text-center">
                  <div className="font-bold text-gray-900">{user.stats.reviews}</div>
                  <div className="text-xs text-gray-500">Ulasan</div>
                </div>
                <div className="text-center">
                  <div className="font-bold text-gray-900">{user.stats.favorites}</div>
                  <div className="text-xs text-gray-500">Favorit</div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm overflow-hidden">
              <div className="p-4 border-b">
                <h3 className="font-semibold text-gray-900">Menu Profil</h3>
              </div>
              <div className="divide-y">
                {[
                  { id: 'info', label: 'Informasi Pribadi', icon: User },
                  { id: 'payment', label: 'Metode Pembayaran', icon: CreditCard },
                  { id: 'notifications', label: 'Notifikasi', icon: Bell },
                  { id: 'settings', label: 'Pengaturan Akun', icon: Settings },
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id as ProfileTab)}
                    className={`w-full text-left px-4 py-3 flex items-center gap-3 transition-colors ${
                      activeTab === item.id
                        ? 'text-orange-600 bg-orange-50 border-l-4 border-l-orange-600'
                        : 'text-gray-600 hover:bg-gray-50 border-l-4 border-l-transparent'
                    }`}
                  >
                    <item.icon className="w-5 h-5" />
                    <span>{item.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Konten Utama */}
          <div className="w-full md:w-2/3">{renderContent()}</div>
        </div>
      </div>
    </div>
  );
}