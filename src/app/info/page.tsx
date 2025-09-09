'use client';

import Link from 'next/link';
import { infoBlocks } from '@/lib/data';

export default function InfoPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Section */}
      <section className="bg-gradient-to-r from-gray-900 to-black text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            INFORMACIÓN SOBRE MINERÍA
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Aprende todo lo que necesitas saber sobre minería de criptomonedas 
            y cómo elegir el equipo adecuado para ti.
          </p>
        </div>
      </section>

      {/* Info Blocks - Modern Design */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {infoBlocks.map((block, index) => (
              <div 
                key={index}
                className="group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden border border-gray-100 hover:border-gray-200 transform hover:-translate-y-2"
              >
                {/* Gradient Background */}
                <div className="absolute inset-0 bg-gradient-to-br from-gray-50 to-white opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                {/* Content */}
                <div className="relative p-8">
                  {/* Icon/Emoji */}
                  <div className="mb-6">
                    <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl shadow-lg group-hover:scale-110 transition-transform duration-300" style={{backgroundColor: '#ffcc2a'}}>
                      {block.title.includes('🧠') && '🧠'}
                      {block.title.includes('⚙️') && '⚙️'}
                      {block.title.includes('💰') && '💰'}
                    </div>
                  </div>
                  
                  {/* Title */}
                  <h2 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-gray-700 transition-colors duration-300">
                    {block.title.replace(/[🧠⚙️💰]/g, '').trim()}
                  </h2>
                  
                  {/* Content */}
                  <p className="text-gray-600 leading-relaxed text-sm">
                    {block.content}
                  </p>
                  
                  {/* Decorative Line */}
                  <div className="mt-6 w-12 h-1 rounded-full transition-all duration-300 group-hover:w-20" style={{backgroundColor: '#ffcc2a'}}></div>
                </div>
                
                {/* Hover Effect Overlay */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-10 transition-opacity duration-500 transform -skew-x-12 translate-x-full group-hover:translate-x-[-100%]"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Information */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Tips Section */}
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-8">
                💡 Consejos para Principiantes
              </h2>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center" style={{backgroundColor: '#ffcc2a'}}>
                    <span className="text-black font-bold">1</span>
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-2">Calcula tu rentabilidad</h3>
                    <p className="text-gray-600">
                      Antes de comprar, usa calculadoras online para estimar tus ganancias 
                      considerando el costo de electricidad.
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center" style={{backgroundColor: '#ffcc2a'}}>
                    <span className="text-black font-bold">2</span>
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-2">Considera el consumo eléctrico</h3>
                    <p className="text-gray-600">
                      Los equipos ASIC consumen mucha energía. Asegúrate de tener 
                      una instalación eléctrica adecuada.
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center" style={{backgroundColor: '#ffcc2a'}}>
                    <span className="text-black font-bold">3</span>
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-2">Planifica la refrigeración</h3>
                    <p className="text-gray-600">
                      Los equipos generan mucho calor. Necesitarás ventilación 
                      adecuada o aire acondicionado.
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center" style={{backgroundColor: '#ffcc2a'}}>
                    <span className="text-black font-bold">4</span>
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-2">Diversifica tu inversión</h3>
                    <p className="text-gray-600">
                      No pongas todos tus huevos en una canasta. Considera 
                      diferentes algoritmos y criptomonedas.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* FAQ Section */}
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-8">
                ❓ Preguntas Frecuentes
              </h2>
              <div className="space-y-6">
                <div className="pl-4" style={{borderLeft: '4px solid #ffcc2a'}}>
                  <h3 className="font-bold text-gray-900 mb-2">
                    ¿Cuánto tiempo tarda en ser rentable un equipo?
                  </h3>
                  <p className="text-gray-600">
                    Depende del precio de la criptomoneda, la dificultad de la red 
                    y el costo de electricidad. Generalmente entre 8-18 meses.
                  </p>
                </div>
                
                <div className="pl-4" style={{borderLeft: '4px solid #ffcc2a'}}>
                  <h3 className="font-bold text-gray-900 mb-2">
                    ¿Qué garantía ofrecen?
                  </h3>
                  <p className="text-gray-600">
                    Todos nuestros equipos nuevos incluyen 1 año de garantía. 
                    Los usados tienen 3 meses de garantía.
                  </p>
                </div>
                
                <div className="pl-4" style={{borderLeft: '4px solid #ffcc2a'}}>
                  <h3 className="font-bold text-gray-900 mb-2">
                    ¿Hacen envíos a todo el país?
                  </h3>
                  <p className="text-gray-600">
                    Sí, enviamos a todo el país con seguimiento completo. 
                    Los envíos en todo mendoza son de manera personal.
                  </p>
                </div>
                
                <div className="pl-4" style={{borderLeft: '4px solid #ffcc2a'}}>
                  <h3 className="font-bold text-gray-900 mb-2">
                    ¿Ofrecen financiación?
                  </h3>
                  <p className="text-gray-600">
                    Sí, trabajamos con diferentes planes de financiación. 
                    Contáctanos para más información.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16" style={{background: 'linear-gradient(to right, #ffcc2a, #e6b800)'}}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-black mb-6">
            ¿Tienes más preguntas?
          </h2>
          <p className="text-xl text-black mb-8 opacity-90">
            Nuestro equipo de expertos está listo para ayudarte con cualquier duda 
            sobre minería de criptomonedas.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/contacto"
              className="bg-black hover:bg-gray-800 text-white px-8 py-4 rounded-lg font-bold text-lg transition-all duration-300 transform hover:scale-105"
            >
              Contactar Expertos
            </Link>
            <Link 
              href="/equipos"
              className="border-2 border-black text-black hover:bg-black hover:text-white px-8 py-4 rounded-lg font-bold text-lg transition-all duration-300"
            >
              Ver Equipos Disponibles
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
