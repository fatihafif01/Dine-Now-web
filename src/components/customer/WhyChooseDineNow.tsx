// WhyChooseDineNow.tsx
import { Star } from 'lucide-react';

const WhyChooseDineNow = () => {
  const features = [
    {
      title: 'Banyak pilihan restoran',
      description:
        'Pilih restoran favorit Anda dengan denah interaktif kami untuk pengalaman bersantap yang sempurna.',
      icon: <Star className="w-6 h-6 text-orange-600" />,
    },
    {
      title: 'banyak Manu yang sedang trending',
      description:
        'Lihat menu unggulan dan pesan hidangan favorit Anda sebelumnya untuk pengalaman bersantap yang lancar.',
      icon: <Star className="w-6 h-6 text-orange-600" />,
    },
    {
      title: 'Konfirmasi Instan',
      description:
        'Dapatkan konfirmasi segera dan amankan meja Anda dengan pembayaran deposit yang mudah.',
      icon: <Star className="w-6 h-6 text-orange-600" />,
    },
  ];

  return (
    <section className="py-16 px-4 bg-amber-50">
      <div className="max-w-6xl mx-auto">
        {/* Title */}
        <h2 className="text-3xl md:text-4xl font-semibold text-black text-center mb-12">
          Mengapa Memilih DineNow?
        </h2>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow flex flex-col items-center text-center"
            >
              {/* Icon */}
              <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                {feature.icon}
              </div>

              {/* Text */}
              <h3 className="text-xl font-semibold text-black mb-3">
                {feature.title}
              </h3>

              <p className="text-black leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseDineNow;
