// src/components/Hero.tsx
'use client';

import { useState, useEffect, useRef } from 'react';
import { Calendar, Clock, Users, MapPin, Search } from 'lucide-react';

interface LocationOption {
  value: string;
  label: string;
}

interface HeroSectionProps {
  onSearch: (location: string) => void;
}

const HeroSection = ({ onSearch }: HeroSectionProps) => {
  const [location, setLocation] = useState<string>('Jakarta Pusat');
  const [date, setDate] = useState<string>('');
  const [time, setTime] = useState<string>('19:00');
  const [guests, setGuests] = useState<number>(2);
  const [isLocationDropdownOpen, setIsLocationDropdownOpen] = useState<boolean>(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const locationOptions: LocationOption[] = [
    { value: 'Jakarta Pusat', label: 'Jakarta Pusat' },
    { value: 'Jakarta Selatan', label: 'Jakarta Selatan' },
    { value: 'Jakarta Barat', label: 'Jakarta Barat' },
    { value: 'Jakarta Timur', label: 'Jakarta Timur' },
    { value: 'Jakarta Utara', label: 'Jakarta Utara' },
    { value: 'Bogor', label: 'Bogor' },
    { value: 'Depok', label: 'Depok' },
    { value: 'Tangerang', label: 'Tangerang' },
    { value: 'Tangerang Selatan', label: 'Tangerang Selatan' },
    { value: 'Bekasi', label: 'Bekasi' },
  ];

  useEffect(() => {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');
    setDate(`${year}-${month}-${day}`);
  }, []);

  const getTodayDate = (): string => {
    return new Date().toISOString().split('T')[0];
  };

  const handleSearch = (): void => {
    onSearch(location);
  };

  // Tutup dropdown saat klik di luar
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsLocationDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-visible">
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&q=80)',
        }}
      >
        <div className="absolute inset-0 bg-black/50" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-5xl mx-auto px-4 py-20">

        {/* Hero Text */}
        <div className="text-center mb-10 -mt-3">
          <h1 className="text-3xl md:text-5xl lg:text-5xl font-bold text-white mb-4 leading-tight">
            Temukan Pengalaman Bersantap
            <br />
            Anda
          </h1>
          <p className="text-lg md:text-xl text-white/90">
            Reservasi meja terbaik di restoran-restoran pilihan
          </p>
        </div>

        {/* Search Card */}
        <div className="bg-white rounded-3xl shadow-2xl p-6 md:p-8 max-w-4xl mx-auto overflow-visible">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {/* Location — DIPERBAIKI */}
            <div className="relative location-dropdown-container overflow-visible" ref={dropdownRef}>
              <div
                onClick={() => setIsLocationDropdownOpen(!isLocationDropdownOpen)}
                className="flex items-center gap-3 px-4 py-3 border-2 border-gray-200 rounded-xl hover:border-orange-500 transition-colors cursor-pointer bg-white"
              >
                <MapPin className="w-5 h-5 text-gray-400 flex-shrink-0" />
                <span className="flex-1 text-left text-sm text-gray-700 truncate">
                  {location}
                </span>
              </div>

              {isLocationDropdownOpen && (
                <div
                  className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-xl shadow-xl z-50 max-h-56 overflow-y-auto"
                  style={{
                    // Pastikan dropdown tidak terpotong
                    maxHeight: '200px',
                    overflowY: 'auto',
                    willChange: 'transform',
                  }}
                >
                  {locationOptions.map((opt) => (
                    <div
                      key={opt.value}
                      onClick={() => {
                        setLocation(opt.value);
                        setIsLocationDropdownOpen(false);
                      }}
                      className={`px-4 py-2.5 text-sm cursor-pointer text-gray-800 hover:bg-orange-50 transition-colors ${
                        location === opt.value ? 'bg-orange-100 font-medium' : ''
                      }`}
                    >
                      {opt.label}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Date */}
            <div>
              <div className="flex items-center gap-3 px-4 py-3 border-2 border-gray-200 rounded-xl hover:border-orange-500 transition-colors">
                <Calendar className="w-5 h-5 text-gray-400 flex-shrink-0" />
                <input
                  type="date"
                  value={date}
                  min={getTodayDate()}
                  onChange={(e) => setDate(e.target.value)}
                  className="flex-1 outline-none bg-transparent text-sm text-gray-700 cursor-pointer"
                />
              </div>
            </div>

            {/* Time */}
            <div>
              <div className="flex items-center gap-3 px-4 py-3 border-2 border-gray-200 rounded-xl hover:border-orange-500 transition-colors">
                <Clock className="w-5 h-5 text-gray-400 flex-shrink-0" />
                <input
                  type="time"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className="flex-1 outline-none bg-transparent text-sm text-gray-700 cursor-pointer"
                />
              </div>
            </div>

            {/* Guests */}
            <div>
              <div className="flex items-center gap-3 px-4 py-3 border-2 border-gray-200 rounded-xl hover:border-orange-500 transition-colors">
                <Users className="w-5 h-5 text-gray-400 flex-shrink-0" />
                <select
                  value={guests}
                  onChange={(e) => setGuests(Number(e.target.value))}
                  className="flex-1 outline-none bg-transparent text-sm text-gray-700 cursor-pointer appearance-none"
                >
                  {[1,2,3,4,5,6,7,8,9,10].map((num) => (
                    <option key={num} value={num}>
                      {num} Orang
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <button
            onClick={handleSearch}
            className="w-full bg-orange-600 hover:bg-orange-700 text-white font-semibold py-4 rounded-xl flex items-center justify-center gap-3 text-lg shadow-lg"
          >
            <Search className="w-5 h-5" />
            Cari Meja Tersedia
          </button>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;