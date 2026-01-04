// src/app/restaurant/[id]/page.tsx
'use client';

import { useEffect, useState, useRef } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { Star, MapPin, Heart, ArrowLeft, QrCode, Upload } from 'lucide-react';

interface MenuItem {
  name: string;
  description: string;
  price: number;
  image: string;
}

interface Restaurant {
  id: number;
  name: string;
  cuisine: string;
  priceRange: string;
  rating: number;
  city: string;
  location: string;
  imageUrl: string;
  description: string;
  noRek: string;
  menu: MenuItem[];
}

const MOCK_RESTAURANTS: Restaurant[] = [
  {
    id: 1,
    name: 'Seribu Rasa Menteng',
    cuisine: 'Indonesian',
    priceRange: '$$$',
    rating: 4.8,
    city: 'Jakarta Pusat',
    location: 'Jl. H. Agus Salim No. 128, Menteng',
    imageUrl: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80',
    description: 'Restoran Indonesia dengan nuansa elegan dan hidangan laut segar.',
    noRek: '1234-5678-9012 (BCA a/n Seribu Rasa)',
    menu: [
      { name: 'Gulai Kepala Ikan', description: 'Kepala ikan kakap dalam kuah gulai', price: 180000, image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&q=80' },
      { name: 'Nasi Goreng Seafood', description: 'Nasi goreng dengan udang dan cumi', price: 85000, image: 'https://images.unsplash.com/photo-1551218808-94e220e084d2?w=800&q=80' },
      { name: 'Es Campur', description: 'Hidangan penutup segar dengan buah', price: 45000, image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=80' },
    ],
  },
    {
    id: 2,
    name: 'Sushi Tei Senayan',
    cuisine: 'Japanese',
    priceRange: '$$$',
    rating: 4.9,
    city: 'Jakarta Pusat',
    location: 'Plaza Senayan, Lt. 4, Jakarta Pusat',
    imageUrl: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&q=80',
    description: 'Menyajikan sushi otentik dan kreasi modern dengan bahan-bahan segar berkualitas tinggi.',
    noRek: '8765-4321-0987 (BCA a/n Sushi Tei)',
    menu: [
      { name: 'Sushi Platter Spesial', description: '12 pilihan sushi premium', price: 350000, image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=80' },
      { name: 'Salmon Sashimi', description: 'Irisan salmon segar dengan wasabi', price: 120000, image: 'https://images.unsplash.com/photo-1551218808-94e220e084d2?w=800&q=80' },
      { name: 'Matcha Mochi', description: 'Mochi lembut dengan isian matcha', price: 45000, image: '/food.png' },
    ],
  },
  {
    id: 3,
    name: 'Dapur Cikajang',
    cuisine: 'Indonesian',
    priceRange: '$$',
    rating: 4.6,
    city: 'Jakarta Timur',
    location: 'Jl. Raya Cikajang No. 45, Cijantung',
    imageUrl: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&q=80',
    description: 'Hidangan rumahan Sunda dengan bumbu khas dan suasana nyaman.',
    noRek: '1122-3344-5566 (Mandiri a/n Dapur Cikajang)',
    menu: [
      { name: 'Nasi Timbel', description: 'Nasi hangat dengan lauk komplit', price: 65000, image: '/food.png' },
      { name: 'Sambal Cibiuk', description: 'Sambal segar dengan kemangi dan tomat', price: 25000, image: '/food.png' },
      { name: 'Es Doger', description: 'Minuman khas Sunda dengan santan dan tape', price: 20000, image: '/food.png' },
    ],
  },
  {
    id: 4,
    name: 'West Side Grill',
    cuisine: 'Western',
    priceRange: '$$$',
    rating: 4.7,
    city: 'Jakarta Barat',
    location: 'Jl. Panjang No. 12, Kebon Jeruk',
    imageUrl: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&q=80',
    description: 'Steak dan grill premium dengan bumbu eksklusif.',
    noRek: '2233-4455-6677 (BCA a/n West Side Grill)',
    menu: [
      { name: 'Ribeye Steak', description: 'Daging sapi import dengan saus jamur', price: 290000, image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&q=80' },
      { name: 'Truffle Fries', description: 'Kentang goreng dengan minyak truffle', price: 75000, image: '/food.png' },
      { name: 'Cheesecake', description: 'Kue keju klasik dengan saus berry', price: 60000, image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=800&q=80' },
    ],
  },
  {
    id: 5,
    name: 'Seafood 68 Muara Karang',
    cuisine: 'Seafood',
    priceRange: '$$',
    rating: 4.8,
    city: 'Jakarta Utara',
    location: 'Jl. Muara Karang Raya No. 68, Penjaringan',
    imageUrl: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800&q=80',
    description: 'Seafood segar langsung dari nelayan lokal dengan bumbu pedas mantap.',
    noRek: '3344-5566-7788 (BNI a/n Seafood 68)',
    menu: [
      { name: 'Kepiting Saus Padang', description: 'Kepiting ukuran besar dengan saus pedas', price: 220000, image: '/food.png' },
      { name: 'Udang Goreng Mentega', description: 'Udang besar dengan saus mentega', price: 150000, image: '/food.png' },
      { name: 'Es Kelapa Muda', description: 'Kelapa muda segar tanpa gula', price: 25000, image: '/food.png' },
    ],
  },
  {
    id: 6,
    name: 'Saung Talaga',
    cuisine: 'Indonesian',
    priceRange: '$$',
    rating: 4.5,
    city: 'Depok',
    location: 'Jl. Raya Sawangan No. 50, Pancoran Mas',
    imageUrl: 'https://images.unsplash.com/photo-1528605248644-14dd04022da1?w=800&q=80',
    description: 'Restoran alam dengan kolam ikan dan saung bambu.',
    noRek: '4455-6677-8899 (BRI a/n Saung Talaga)',
    menu: [
      { name: 'Ikan Bakar Kecombrang', description: 'Ikan bakar bumbu kecombrang', price: 95000, image: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800&q=80' },
      { name: 'Sayur Asem', description: 'Sayur asem khas Jawa Barat', price: 35000, image: '/food.png' },
      { name: 'Es Cincau', description: 'Minuman dingin dengan cincau hitam', price: 18000, image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=80' },
    ],
  },
  {
    id: 7,
    name: 'The Bistro Bogor',
    cuisine: 'Western',
    priceRange: '$$$',
    rating: 4.6,
    city: 'Bogor',
    location: 'Jl. Pajajaran Indah V No. 7, Bogor Tengah',
    imageUrl: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?w=800&q=80',
    description: 'Bistro Eropa dengan suasana tenang di tengah kota hujan.',
    noRek: '5566-7788-9900 (CIMB Niaga a/n The Bistro)',
    menu: [
      { name: 'Beef Bourguignon', description: 'Daging sapi slow-cooked dengan anggur merah', price: 195000, image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&q=80' },
      { name: 'Caesar Salad', description: 'Salad dengan dressing klasik dan crouton', price: 70000, image: '/food.png' },
      { name: 'Tiramisu', description: 'Dessert Italia dengan kopi dan mascarpone', price: 65000, image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=800&q=80' },
    ],
  },
  {
    id: 8,
    name: 'Kayu Kayu Restaurant',
    cuisine: 'Asian Fusion',
    priceRange: '$$$',
    rating: 4.7,
    city: 'Tangerang',
    location: 'Jl. MH Thamrin No. 10, Cikokol',
    imageUrl: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&q=80',
    description: 'Fusi rasa Asia dengan presentasi modern.',
    noRek: '6677-8899-0011 (BCA a/n Kayu Kayu)',
    menu: [
      { name: 'Lumpia Udang Truffle', description: 'Lumpia isi udang dengan truffle oil', price: 85000, image: '/food.png' },
      { name: 'Nasi Goreng XO', description: 'Nasi goreng dengan saus XO premium', price: 110000, image: 'https://images.unsplash.com/photo-1551218808-94e220e084d2?w=800&q=80' },
      { name: 'Lychee Lemonade', description: 'Minuman segar dengan leci dan lemon', price: 40000, image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=80' },
    ],
  },
  {
    id: 9,
    name: 'Breeze Lounge BSD',
    cuisine: 'International',
    priceRange: '$$$',
    rating: 4.8,
    city: 'Tangerang Selatan',
    location: 'The Breeze BSD City, Jl. Grand Boulevard',
    imageUrl: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?w=800&q=80',
    description: 'Lounge modern dengan pemandangan dan hidangan internasional.',
    noRek: '7788-9900-1122 (Permata a/n Breeze Lounge)',
    menu: [
      { name: 'Grilled Salmon', description: 'Salmon panggang dengan sayuran panggang', price: 180000, image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&q=80' },
      { name: 'Mushroom Risotto', description: 'Nasi Italia dengan jamur dan parmesan', price: 135000, image: '/food.png' },
      { name: 'Avocado Smoothie', description: 'Smoothie alpukat dengan susu almond', price: 50000, image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=80' },
    ],
  },
  {
    id: 10,
    name: 'Bebek Kaleyo Bekasi',
    cuisine: 'Indonesian',
    priceRange: '$$',
    rating: 4.6,
    city: 'Bekasi',
    location: 'Jl. KH. Noer Ali No. 25, Bekasi Selatan',
    imageUrl: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=80',
    description: 'Bebek goreng krispi dengan sambal matah dan lalapan.',
    noRek: '8899-0011-2233 (BSI a/n Bebek Kaleyo)',
    menu: [
      { name: 'Bebek Goreng Spesial', description: 'Bebek utuh goreng krispi', price: 120000, image: '/food.png' },
      { name: 'Pepes Tahu', description: 'Tahu pepes dengan daun kemangi', price: 30000, image: '/food.png' },
      { name: 'Es Teh Manis', description: 'Teh manis dingin khas rumahan', price: 10000, image: '/food.png' },
    ],
  },
  {
    id: 11,
    name: 'Plataran Dharmawangsa',
    cuisine: 'Indonesian',
    priceRange: '$$$',
    rating: 4.9,
    city: 'Jakarta Selatan',
    location: 'Jl. Dharmawangsa Raya No. 6, Kebayoran Baru',
    imageUrl: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80',
    description: 'Restoran premium dengan suasana taman tropis dan kuliner Nusantara.',
    noRek: '9900-1122-3344 (BCA a/n Plataran)',
    menu: [
      { name: 'Rendang Sapi', description: 'Rendang daging sapi dengan rempah khas Minang', price: 160000, image: '/food.png' },
      { name: 'Soto Betawi', description: 'Soto sapi dengan santan dan jeroan', price: 75000, image: '/food.png' },
      { name: 'Pisang Goreng Madu', description: 'Pisang goreng dengan madu dan keju', price: 55000, image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=800&q=80' },
    ],
  },
  {
    id: 12,
    name: 'Union Senopati',
    cuisine: 'Western',
    priceRange: '$$$',
    rating: 4.8,
    city: 'Jakarta Selatan',
    location: 'Jl. Senopati No. 39, Kebayoran Baru',
    imageUrl: 'https://images.unsplash.com/photo-1551218808-94e220e084d2?w=800&q=80',
    description: 'Restoran modern dengan interior industrial dan hidangan Eropa.',
    noRek: '0011-2233-4455 (BCA a/n Union Senopati)',
    menu: [
      { name: 'Duck Confit', description: 'Bebek panggang perlahan dengan kentang', price: 210000, image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&q=80' },
      { name: 'Beetroot Salad', description: 'Salad bit dengan goat cheese dan walnut', price: 95000, image: 'https://images.unsplash.com/photo-1603105150735-2b55e0a2d4f7?w=800&q=80' },
      { name: 'Dark Chocolate Mousse', description: 'Mousse cokelat pekat dengan raspberry', price: 70000, image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=800&q=80' },
    ],
  },
];

export default function RestaurantDetailPage() {
  const router = useRouter();
  const params = useParams();
  const [restaurant, setRestaurant] = useState<Restaurant | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedTable, setSelectedTable] = useState<string | null>(null);
  const [guests, setGuests] = useState(2);
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [time, setTime] = useState('19:00');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');
  const [showPaymentForm, setShowPaymentForm] = useState(false);
  const [paymentProof, setPaymentProof] = useState<string | null>(null);
  const [paymentStatus, setPaymentStatus] = useState<'idle' | 'pending' | 'confirmed'>('idle');
  const [isUploading, setIsUploading] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<'upload' | 'qris'>('upload');

  const BACKENDLESS_APP_ID = '32DD7093-95AA-4875-842D-24AB30654CF2';
  const BACKENDLESS_API_KEY = '936BFAD8-8AD1-4426-82F4-C07331E4D87E';
  const API_URL = `https://api.backendless.com/${BACKENDLESS_APP_ID}/${BACKENDLESS_API_KEY}/data/Reservasi`;

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Notification handling moved to Hero component

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!['image/jpeg', 'image/png', 'image/jpg'].includes(file.type)) {
      alert('Hanya file JPEG/PNG yang diperbolehkan.');
      if (fileInputRef.current) fileInputRef.current.value = '';
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      alert('File terlalu besar. Maksimal 2 MB.');
      if (fileInputRef.current) fileInputRef.current.value = '';
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      setPaymentProof(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleUploadProof = async () => {
    if (!paymentProof || !selectedTable || !restaurant || isUploading) return;

    setIsUploading(true);

    try {
      const valid = /^data:image\/(jpeg|png|jpg);base64,/i.test(paymentProof);
      if (!valid) {
        throw new Error('Format file tidak valid.');
      }

      const payload = {
        nama: localStorage.getItem('userName') || 'Pelanggan DineNow',
        email: localStorage.getItem('userEmail') || 'user@example.com',
        telepon: localStorage.getItem('userPhone') || '081234567890',
        tanggal: date,
        waktu: time,
        jumlahTamu: guests,
        meja: selectedTable,
        status: 'Tertunda',
        restaurantId: restaurant.id,
        restaurantName: restaurant.name,
        metodePembayaran: 'upload',
      };

      const dataResponse = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (dataResponse.ok) {
        const reservation = await dataResponse.json();
        localStorage.setItem(`payment_proof_${reservation.objectId}`, paymentProof);
        localStorage.setItem('reservationId', reservation.objectId);

        setPaymentStatus('pending'); // ✅ Langsung set status "sedang diproses"
        setShowPaymentForm(false);
        setPaymentProof(null);
        if (fileInputRef.current) fileInputRef.current.value = '';
      } else {
        throw new Error('Gagal menyimpan reservasi.');
      }
    } catch (err) {
      console.error(err);
      alert('Gagal mengunggah bukti. Silakan coba lagi.');
    } finally {
      setIsUploading(false);
    }
  };

  const handleQrisPayment = () => {
    if (!selectedTable || !restaurant) return;

    const payload = {
      nama: localStorage.getItem('userName') || 'Pelanggan DineNow',
      email: localStorage.getItem('userEmail') || 'user@example.com',
      telepon: localStorage.getItem('userPhone') || '081234567890',
      tanggal: date,
      waktu: time,
      jumlahTamu: guests,
      meja: selectedTable,
      status: 'Tertunda',
      restaurantId: restaurant.id,
      restaurantName: restaurant.name,
      metodePembayaran: 'qris',
    };

    fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
      .then(res => res.json())
      .then(reservation => {
        localStorage.setItem('reservationId', reservation.objectId);
        setPaymentStatus('pending');
        setShowPaymentForm(false);
      })
      .catch(() => {
        alert('Gagal menyimpan reservasi QRIS.');
      });
  };

  const handleCancelUpload = () => {
    setPaymentProof(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
    setShowPaymentForm(false);
  };

  // Reservation status polling handled in Hero component

  // Load restaurant
  useEffect(() => {
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    const userRole = localStorage.getItem('userRole');
    if (!isLoggedIn || userRole !== 'customer') {
      router.push('/auth/login');
      return;
    }

    if (!params?.id) {
      setIsLoading(false);
      return;
    }

    const id = parseInt(params.id as string, 10);
    const found = MOCK_RESTAURANTS.find((r) => r.id === id);
    if (!found) {
      setIsLoading(false);
      setTimeout(() => router.push('/'), 1000);
      return;
    }

    setRestaurant(found);
    setIsLoading(false);
  }, [params, router]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <p className="text-gray-500">Memuat...</p>
      </div>
    );
  }

  if (!restaurant) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <p className="text-red-500">Restoran tidak ditemukan.</p>
      </div>
    );
  }

  const sortedMenu = [...restaurant.menu].sort((a, b) =>
    sortOrder === 'asc' ? a.price - b.price : b.price - a.price
  );

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
        <button
          onClick={() => router.back()}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-800"
        >
          <ArrowLeft className="w-5 h-5" />
          Tutup
        </button>
        <h1 className="text-lg font-semibold text-gray-800 mx-auto max-w-[60%] text-center truncate">
          {restaurant.name}
        </h1>
        <div className="w-10" />
      </header>

      {/* Hero Image */}
      <div className="relative h-64 md:h-80 overflow-hidden">
        <img
          src={restaurant.imageUrl}
          alt={restaurant.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-4 right-4 flex items-center gap-2">
          <button className="bg-white/90 backdrop-blur p-2 rounded-full border border-gray-200/60">
            <Heart className="w-5 h-5 text-black" />
          </button>
          <div className="bg-white/90 backdrop-blur px-2 py-1 rounded-full border border-gray-200/60 flex items-center gap-1">
            <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
            <span className="text-sm text-black">{restaurant.rating}</span>
          </div>
        </div>
      </div>

      {/* Notifications are displayed in Hero component */}

      <div className="max-w-6xl mx-auto px-6 py-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Info & Menu */}
        <div className="lg:col-span-1 space-y-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-1">{restaurant.name}</h1>
            <span className="inline-block bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full mb-3">
              {restaurant.cuisine}
            </span>
            <div className="space-y-2 text-sm text-black mb-4">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0" />
                <span>{restaurant.location}</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="w-4 h-4 mt-0.5 shrink-0">⏰</span>
                <span>Sel-Min: 11:00 - 22:00</span>
              </div>
            </div>
            <h2 className="font-semibold text-gray-800 mb-2">Tentang</h2>
            <p className="text-gray-600 text-sm leading-relaxed">{restaurant.description}</p>
          </div>

          <div className="bg-yellow-50 rounded-xl p-4">
            <div className="mb-4">
              <h2 className="text-xl font-bold text-gray-800 mb-3">Menu Favorit</h2>
              <div className="flex gap-2">
                <button
                  onClick={() => setSortOrder('asc')}
                  className={`px-3 py-1 rounded-md text-sm font-medium transition ${
                    sortOrder === 'asc'
                      ? 'bg-orange-500 text-white'
                      : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
                  }`}
                >
                  Termurah
                </button>
                <button
                  onClick={() => setSortOrder('desc')}
                  className={`px-3 py-1 rounded-md text-sm font-medium transition ${
                    sortOrder === 'desc'
                      ? 'bg-orange-500 text-white'
                      : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
                  }`}
                >
                  Termahal
                </button>
              </div>
            </div>

            <div className="space-y-4">
              {sortedMenu.map((item, index) => (
                <div key={index} className="flex gap-3">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-16 h-16 object-cover rounded-lg"
                  />
                  <div className="flex-1">
                    <h3 className="font-medium text-gray-900">{item.name}</h3>
                    <p className="text-xs text-gray-600 line-clamp-2">{item.description}</p>
                    <p className="text-sm font-semibold text-orange-600 mt-1">
                      Rp {item.price.toLocaleString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Form Reservasi */}
        <div className="lg:col-span-2 space-y-6 text-black">
          {showPaymentForm ? (
            <div className="bg-yellow-50 rounded-xl p-6">
              <h2 className="text-xl font-bold mb-4">Metode Pembayaran</h2>

              <div className="flex border-b mb-4">
                <button
                  onClick={() => setPaymentMethod('upload')}
                  className={`px-4 py-2 font-medium transition ${
                    paymentMethod === 'upload'
                      ? 'border-b-2 border-orange-500 text-orange-600'
                      : 'text-gray-600 hover:text-gray-800'
                  }`}
                >
                  <Upload className="inline w-4 h-4 mr-1" /> Upload Bukti
                </button>
                <button
                  onClick={() => setPaymentMethod('qris')}
                  className={`px-4 py-2 font-medium transition ${
                    paymentMethod === 'qris'
                      ? 'border-b-2 border-orange-500 text-orange-600'
                      : 'text-gray-600 hover:text-gray-800'
                  }`}
                >
                  <QrCode className="inline w-4 h-4 mr-1" /> QRIS (Dummy)
                </button>
              </div>

              {paymentMethod === 'upload' && (
                <>
                  <p className="text-sm mb-2">Transfer ke:</p>
                  <p className="text-black font-medium mb-4">{restaurant.noRek}</p>

                  <div className="mb-4">
                    <label className="block text-sm font-medium mb-2">Unggah Bukti Transfer</label>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleFileChange}
                      className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-orange-100 file:text-orange-700 hover:file:bg-orange-200"
                    />
                  </div>

                  {paymentProof && (
                    <div className="mb-4">
                      <p className="text-sm mb-2">Pratinjau:</p>
                      <img
                        src={paymentProof}
                        alt="Bukti transfer"
                        className="max-h-40 object-contain border rounded"
                      />
                    </div>
                  )}

                  <div className="flex gap-3">
                    <button
                      onClick={handleCancelUpload}
                      className="flex-1 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                    >
                      Batalkan
                    </button>
                    <button
                      onClick={handleUploadProof}
                      disabled={!paymentProof || isUploading}
                      className={`flex-1 py-3 rounded-lg font-medium transition ${
                        paymentProof && !isUploading
                          ? 'bg-orange-500 text-white hover:bg-orange-600'
                          : 'bg-gray-300 text-gray-500 cursor-not-allowed opacity-50'
                      }`}
                    >
                      {isUploading ? 'Mengirim...' : 'Kirim Bukti'}
                    </button>
                  </div>
                </>
              )}

              {paymentMethod === 'qris' && (
                <div className="text-center py-8">
                  <div className="bg-white p-4 rounded-lg inline-block mb-4">
                    <div className="w-32 h-32 bg-white border flex items-center justify-center">
                      <QrCode className="w-20 h-20 text-black" />
                    </div>
                  </div>
                  <p className="text-sm mb-4">Scan QRIS dummy untuk bayar</p>
                  <button
                    onClick={handleQrisPayment}
                    className="px-6 py-2 bg-orange-500 text-white rounded-lg font-medium hover:bg-orange-600"
                  >
                    Konfirmasi Pembayaran
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="bg-yellow-50 rounded-xl p-6">
              <h2 className="text-xl font-bold mb-4">Pilih Meja Anda</h2>
              <div className="flex items-center gap-4 mb-4 text-sm">
                <div className="flex items-center gap-1">
                  <div className="w-4 h-4 bg-green-500 rounded-full"></div>
                  <span>Available</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="w-4 h-4 bg-gray-400 rounded-full"></div>
                  <span>Occupied</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="w-4 h-4 bg-orange-500 rounded-full"></div>
                  <span>Selected</span>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-6">
                {['T1', 'T2', 'T3', 'T4', 'T5', 'T6'].map((table) => {
                  let statusClass = 'bg-gray-300';
                  if (['T1', 'T3', 'T5'].includes(table)) statusClass = 'bg-green-500';
                  if (table === selectedTable) statusClass = 'bg-orange-500';

                  return (
                    <button
                      key={table}
                      onClick={() => setSelectedTable(table)}
                      disabled={statusClass === 'bg-gray-300'}
                      className={`p-4 rounded-lg text-center transition-all ${
                        statusClass === 'bg-gray-300' ? 'opacity-50 cursor-not-allowed' : ''
                      }`}
                    >
                      <div
                        className={`w-12 h-12 mx-auto rounded-full flex items-center justify-center text-white font-bold text-lg ${statusClass}`}
                      >
                        {table}
                      </div>
                      <div className="text-xs text-black mt-1">
                        {['T1', 'T3', 'T5'].includes(table) ? '4 seats' : '2 seats'}
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="border-t pt-4 text-black">
                <div className="flex items-center justify-between mb-4">
                  <label className="text-sm font-medium">Jumlah Tamu</label>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setGuests(Math.max(1, guests - 1))}
                      className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center hover:bg-gray-300"
                    >
                      -
                    </button>
                    <span className="w-8 text-center">{guests}</span>
                    <button
                      onClick={() => setGuests(Math.min(10, guests + 1))}
                      className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center hover:bg-gray-300"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between text-sm text-gray-600 mb-2">
                  <span>Pilihan Anda:</span>
                  <span>
                    {new Date(date).toLocaleDateString()} • {time} • {guests} orang
                  </span>
                </div>

                <div className="flex items-center justify-between font-semibold text-black text-lg mb-4">
                  <span>Deposit</span>
                  <span className="text-orange-600">Rp 300.000</span>
                </div>

                <button
                  onClick={() => setShowPaymentForm(true)}
                  disabled={!selectedTable}
                  className={`w-full py-3 rounded-lg font-medium transition-all ${
                    selectedTable
                      ? 'bg-orange-500 text-white hover:bg-orange-600'
                      : 'bg-gray-300 text-gray-500 cursor-not-allowed opacity-50'
                  }`}
                >
                  Lanjut ke Pembayaran
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}