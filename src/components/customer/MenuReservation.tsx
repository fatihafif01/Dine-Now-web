// src/components/MenuReservation.tsx
'use client';

import { Heart, Star, MapPin } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

interface Restaurant {
  id: number;
  name: string;
  cuisine: string;
  priceRange: string;
  rating: number;
  city: string;
  location: string;
  imageUrl: string;
}

interface MenuReservationProps {
  selectedLocation?: string;
}

export default function MenuReservation({
  selectedLocation = 'Jakarta Pusat',
}: MenuReservationProps) {
  const router = useRouter();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userRole, setUserRole] = useState<'customer' | 'admin' | null>(null);
  const [favorites, setFavorites] = useState<Set<number>>(new Set());

  // Muat status login dan favorit saat komponen mount
  useEffect(() => {
    const loggedIn = localStorage.getItem('isLoggedIn') === 'true';
    const role = localStorage.getItem('userRole') as 'customer' | 'admin' | null;
    setIsLoggedIn(loggedIn);
    setUserRole(role);

    // Muat favorit dari localStorage
    const savedFavorites = localStorage.getItem('favoriteRestaurants');
    if (savedFavorites) {
      try {
        const parsed = JSON.parse(savedFavorites);
        const ids = parsed.map((r: any) => r.id);
        setFavorites(new Set(ids));
      } catch (e) {
        console.error('Gagal memuat favorit dari localStorage:', e);
      }
    }
  }, []);

  // Data restoran
  const restaurants: Restaurant[] = [
    { id: 1, name: 'Seribu Rasa Menteng', cuisine: 'Indonesian', priceRange: '$$$', rating: 4.8, city: 'Jakarta Pusat', location: 'Jl. H. Agus Salim No. 128, Menteng, Jakarta Pusat', imageUrl: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80' },
    { id: 2, name: 'Sushi Tei Senayan', cuisine: 'Japanese', priceRange: '$$$', rating: 4.9, city: 'Jakarta Pusat', location: 'Jl. Asia Afrika No. 8, Senayan, Jakarta Pusat', imageUrl: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=800&q=80' },
    { id: 3, name: 'Dapur Cikajang', cuisine: 'Indonesian', priceRange: '$$', rating: 4.6, city: 'Jakarta Timur', location: 'Jl. Raya Cikajang No. 45, Cijantung, Jakarta Timur', imageUrl: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&q=80' },
    { id: 4, name: 'West Side Grill', cuisine: 'Western', priceRange: '$$$', rating: 4.7, city: 'Jakarta Barat', location: 'Jl. Panjang No. 12, Kebon Jeruk, Jakarta Barat', imageUrl: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&q=80' },
    { id: 5, name: 'Seafood 68 Muara Karang', cuisine: 'Seafood', priceRange: '$$', rating: 4.8, city: 'Jakarta Utara', location: 'Jl. Muara Karang Raya No. 68, Penjaringan, Jakarta Utara', imageUrl: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800&q=80' },
    { id: 6, name: 'Saung Talaga', cuisine: 'Indonesian', priceRange: '$$', rating: 4.5, city: 'Depok', location: 'Jl. Raya Sawangan No. 50, Pancoran Mas, Depok', imageUrl: 'https://images.unsplash.com/photo-1528605248644-14dd04022da1?w=800&q=80' },
    { id: 7, name: 'The Bistro Bogor', cuisine: 'Western', priceRange: '$$$', rating: 4.6, city: 'Bogor', location: 'Jl. Pajajaran Indah V No. 7, Bogor Tengah, Bogor', imageUrl: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?w=800&q=80' },
    { id: 8, name: 'Kayu Kayu Restaurant', cuisine: 'Asian', priceRange: '$$$', rating: 4.7, city: 'Tangerang', location: 'Jl. MH Thamrin No. 10, Cikokol, Tangerang', imageUrl: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&q=80' },
    { id: 9, name: 'Breeze Lounge BSD', cuisine: 'International', priceRange: '$$$', rating: 4.8, city: 'Tangerang Selatan', location: 'The Breeze BSD City, Jl. Grand Boulevard, Tangerang Selatan', imageUrl: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?w=800&q=80' },
    { id: 10, name: 'Bebek Kaleyo Bekasi', cuisine: 'Indonesian', priceRange: '$$', rating: 4.6, city: 'Bekasi', location: 'Jl. KH. Noer Ali No. 25, Bekasi Selatan, Bekasi', imageUrl: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=80' },
    { id: 11, name: 'Plataran Dharmawangsa', cuisine: 'Indonesian', priceRange: '$$$', rating: 4.9, city: 'Jakarta Selatan', location: 'Jl. Dharmawangsa Raya No. 6, Kebayoran Baru, Jakarta Selatan', imageUrl: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80' },
  ];

  // Filter berdasarkan lokasi
  const filteredRestaurants = restaurants.filter(
    (r) => r.city.trim().toLowerCase() === selectedLocation.trim().toLowerCase()
  );

  // Arahkan ke halaman restoran
  const handleRestaurantClick = (id: number) => {
    if (isLoggedIn && userRole === 'customer') {
      router.push(`/restaurant/${id}`);
    } else {
      router.push('/auth/login');
    }
  };

  // Toggle favorit — hentikan propagasi klik!
  const toggleFavorite = (id: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setFavorites((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }

      // Simpan objek restoran lengkap ke localStorage
      const updatedFav = restaurants.filter((r) => newSet.has(r.id));
      localStorage.setItem('favoriteRestaurants', JSON.stringify(updatedFav));
      return newSet;
    });
  };

  if (filteredRestaurants.length === 0) {
    return (
      <div className="py-16 text-center text-gray-500 bg-white">
        Tidak ada restoran ditemukan di {selectedLocation}.
      </div>
    );
  }

  return (
    <section className="py-16 px-4 bg-white">
      <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-8">
        Restoran Populer di {selectedLocation}
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredRestaurants.map((restaurant) => (
          <button
            key={restaurant.id}
            onClick={() => handleRestaurantClick(restaurant.id)}
            className="bg-white rounded-2xl border border-gray-200/70 overflow-hidden transition-all hover:border-orange-400 hover:-translate-y-1 text-left w-full"
            aria-label={`Lihat detail ${restaurant.name}`}
          >
            <div className="relative h-48 border-b border-gray-200/60">
              <img
                src={restaurant.imageUrl}
                alt={restaurant.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-3 right-3 flex gap-2">
                {/* ✅ Ganti nested button dengan div role="button" */}
                <div
                  role="button"
                  tabIndex={0}
                  onClick={(e) => toggleFavorite(restaurant.id, e)}
                  className="bg-white/90 backdrop-blur p-2 rounded-full border border-gray-200/60 hover:bg-red-50 transition-colors"
                  aria-label={
                    favorites.has(restaurant.id)
                      ? 'Hapus dari favorit'
                      : 'Tambah ke favorit'
                  }
                >
                  <Heart
                    className={`w-5 h-5 ${
                      favorites.has(restaurant.id)
                        ? 'text-red-500 fill-red-500'
                        : 'text-gray-600'
                    }`}
                  />
                </div>

                <div className="bg-white/90 backdrop-blur px-2 py-1 rounded-full border border-gray-200/60 flex items-center gap-1">
                  <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                  <span className="text-sm text-black">{restaurant.rating}</span>
                </div>
              </div>
            </div>

            <div className="p-5">
              <h3 className="font-semibold text-lg text-gray-900 mb-1">
                {restaurant.name}
              </h3>
              <div className="flex items-center gap-3 mb-3">
                <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">
                  {restaurant.cuisine}
                </span>
                <span className="text-orange-600 font-semibold">
                  {restaurant.priceRange}
                </span>
              </div>
              <div className="flex items-start gap-1 text-sm text-gray-600">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0" />
                <span className="line-clamp-2">{restaurant.location}</span>
              </div>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}
