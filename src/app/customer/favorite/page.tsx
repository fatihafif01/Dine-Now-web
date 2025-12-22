// src/app/customer/favorites/page.tsx
'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Heart, Star, MapPin } from 'lucide-react';
import Navbar from '@/components/customer/navbar';

interface FavoriteRestaurant {
  id: number;
  name: string;
  cuisine: string;
  rating: number;
  location: string;
  city: string;
  imageUrl: string;
  priceRange: string;
}

export default function FavoritesPage() {
  const router = useRouter();
  const [favorites, setFavorites] = useState<FavoriteRestaurant[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    const userRole = localStorage.getItem('userRole');
    if (!isLoggedIn || userRole !== 'customer') {
      router.push('/auth/login');
      return;
    }

    // Simulasi mengambil data dari localStorage
    const savedFavorites = localStorage.getItem('favoriteRestaurants');
    if (savedFavorites) {
      try {
        const parsed = JSON.parse(savedFavorites);
        setFavorites(parsed);
      } catch (e) {
        console.error('Gagal memuat favorit:', e);
        setFavorites([]);
      }
    } else {
      // Data dummy jika belum ada
      const mockFavorites: FavoriteRestaurant[] = [
        {
          id: 1,
          name: 'Seribu Rasa Menteng',
          cuisine: 'Indonesian',
          rating: 4.8,
          location: 'Jl. H. Agus Salim No. 128, Menteng',
          city: 'Jakarta Pusat',
          imageUrl: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80',
          priceRange: '$$$',
        },
        {
          id: 2,
          name: 'Sushi Tei Senayan',
          cuisine: 'Japanese',
          rating: 4.9,
          location: 'Plaza Senayan, Lt. 4',
          city: 'Jakarta Pusat',
          imageUrl: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&q=80',
          priceRange: '$$$',
        },
        {
          id: 11,
          name: 'Plataran Dharmawangsa',
          cuisine: 'Indonesian',
          rating: 4.9,
          location: 'Jl. Dharmawangsa Raya No. 6',
          city: 'Jakarta Selatan',
          imageUrl: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80',
          priceRange: '$$$',
        },
      ];
      setFavorites(mockFavorites);
    }

    setLoading(false);
  }, [router]);

  const handleRestaurantClick = (id: number) => {
    router.push(`/restaurant/${id}`);
  };

  const handleRemoveFavorite = (id: number) => {
    const updated = favorites.filter((fav) => fav.id !== id);
    setFavorites(updated);
    localStorage.setItem('favoriteRestaurants', JSON.stringify(updated));
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <p className="text-gray-500">Memuat...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-16">
      <Navbar />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 md:pt-16">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Restoran Favorit</h1>
          <p className="text-gray-600 mt-1">Restoran yang telah Anda sukai</p>
        </div>

        {favorites.length === 0 ? (
          <div className="text-center py-12">
            <Heart className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500">Belum ada restoran favorit.</p>
            <p className="text-gray-400 text-sm mt-2">
              Kunjungi restoran dan klik ❤️ untuk menambahkan ke favorit.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {favorites.map((restaurant) => (
              <div
                key={restaurant.id}
                className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-200"
              >
                <div className="relative h-48">
                  <img
                    src={restaurant.imageUrl}
                    alt={restaurant.name}
                    className="w-full h-full object-cover"
                  />
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleRemoveFavorite(restaurant.id);
                    }}
                    className="absolute top-3 right-3 bg-white/90 backdrop-blur p-2 rounded-full border border-gray-200/60 hover:bg-red-50"
                    aria-label="Hapus dari favorit"
                  >
                    <Heart className="w-5 h-5 text-red-500 fill-red-500" />
                  </button>
                </div>

                <div className="p-4">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-bold text-lg text-gray-900">{restaurant.name}</h3>
                    <span className="text-orange-600 font-semibold">{restaurant.priceRange}</span>
                  </div>

                  <div className="flex items-center gap-2 mb-2">
                    <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">
                      {restaurant.cuisine}
                    </span>
                  </div>

                  <div className="flex items-center gap-1 text-sm text-gray-600 mb-3">
                    <MapPin className="w-4 h-4" />
                    <span>{restaurant.city}</span>
                  </div>

                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                    <span className="text-sm text-gray-700">{restaurant.rating}</span>
                  </div>

                  <button
                    onClick={() => handleRestaurantClick(restaurant.id)}
                    className="mt-4 w-full py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors text-sm font-medium"
                  >
                    Lihat Restoran
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}