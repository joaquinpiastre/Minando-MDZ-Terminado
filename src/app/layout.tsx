import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Minando MDZ - Expertos en Minería de Criptomonedas',
  description: 'Expertos en minería de criptomonedas con equipos ASIC. Vendemos equipos nuevos, usados y brindamos asesoramiento profesional en Mendoza.',
  keywords: 'minería, criptomonedas, ASIC, Bitcoin, equipos mineros, Mendoza',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className={`${inter.className} bg-gray-50 min-h-screen`}>
        <div className="relative">
          {/* Background pattern */}
          <div 
            className="fixed inset-0 opacity-5 pointer-events-none z-0"
            style={{
              backgroundImage: 'url(/images/LOGO.png)',
              backgroundRepeat: 'repeat',
              backgroundSize: '300px'
            }}
          />
          
          {/* Main content */}
          <div className="relative z-10">
            <Header />
            <main className="min-h-screen">
              {children}
            </main>
            
            {/* Footer */}
            <footer className="bg-gradient-to-r from-gray-900 via-gray-800 to-black text-white py-8">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between">
                  {/* Texto del footer - Izquierda */}
                  <div className="text-center md:text-left">
                    <p className="text-gray-400 text-sm">
                      © 2025 Minando MDZ. Todos los derechos reservados.
                    </p>
                    <p className="text-gray-500 text-xs mt-2">
                      Expertos en minería de criptomonedas en Mendoza
                    </p>
                  </div>
                  
                  {/* Logo - Derecha */}
                  <div className="flex-shrink-0">
                    <img 
                      src="/images/image.png" 
                      alt="Minando MDZ" 
                      className="h-16 w-auto"
                    />
                  </div>
                </div>
              </div>
            </footer>
          </div>
        </div>
      </body>
    </html>
  );
}