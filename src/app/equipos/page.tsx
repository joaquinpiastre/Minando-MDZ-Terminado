'use client';

import ProductCard from '@/components/ProductCard';
import { products } from '@/lib/data';

export default function EquiposPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Section */}
      <section className="bg-gradient-to-r from-gray-900 to-black text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            EQUIPOS NUEVOS
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Descubre nuestra amplia gama de equipos ASIC para minería de criptomonedas. 
            Todos nuestros equipos están garantizados y listos para usar.
          </p>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Info Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                ¿Por qué elegir nuestros equipos?
              </h2>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center" style={{backgroundColor: '#ffcc2a'}}>
                    <span className="text-black text-sm font-bold">✓</span>
                  </div>
                  <p className="text-gray-600">
                    <strong>Garantía completa:</strong> Todos nuestros equipos nuevos incluyen 1 año de garantía.
                  </p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center" style={{backgroundColor: '#ffcc2a'}}>
                    <span className="text-black text-sm font-bold">✓</span>
                  </div>
                  <p className="text-gray-600">
                    <strong>Testeados y verificados:</strong> Cada equipo pasa por rigurosas pruebas de funcionamiento.
                  </p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center" style={{backgroundColor: '#ffcc2a'}}>
                    <span className="text-black text-sm font-bold">✓</span>
                  </div>
                  <p className="text-gray-600">
                    <strong>Soporte técnico:</strong> Asistencia completa en instalación y configuración.
                  </p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center" style={{backgroundColor: '#ffcc2a'}}>
                    <span className="text-black text-sm font-bold">✓</span>
                  </div>
                  <p className="text-gray-600">
                    <strong>Precios competitivos:</strong> Los mejores precios del mercado con financiación disponible.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="bg-gray-100 p-8 rounded-xl">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                ¿Necesitas asesoramiento?
              </h3>
              <p className="text-gray-600 mb-6">
                Nuestro equipo de expertos está listo para ayudarte a elegir el equipo 
                perfecto según tu presupuesto y objetivos de minería.
              </p>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
                  <span className="text-gray-700">Análisis de rentabilidad</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
                  <span className="text-gray-700">Configuración inicial</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
                  <span className="text-gray-700">Mantenimiento preventivo</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
                  <span className="text-gray-700">Optimización de rendimiento</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
