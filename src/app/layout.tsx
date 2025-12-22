import '@/styles/globals.css';

export const metadata = {
  title: 'DineNow',
  description: 'Aplikasi reservasi restoran',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body>
        {/* Navbar dihapus */}
        {children}
      </body>
    </html>
  );
}
