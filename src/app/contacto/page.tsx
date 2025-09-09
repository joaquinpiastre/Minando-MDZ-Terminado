'use client';

import Link from 'next/link';
import { FaWhatsapp, FaInstagram } from 'react-icons/fa';

export default function ContactoPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Section */}
      <section className="bg-gradient-to-r from-gray-900 to-black text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            CONTACTO
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Estamos aquí para ayudarte con todas tus necesidades de minería. 
            Contáctanos y te responderemos lo antes posible.
          </p>
        </div>
      </section>

      {/* Main Content - Modern Design */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Content Section */}
            <div className="order-1 lg:order-1">
              <div className="max-w-lg">
                <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8 leading-tight">
                  ¿Listo para comenzar a{' '}
                  <span style={{color: '#ffcc2a'}}>minar?</span>
                </h2>
                
                <div className="space-y-6 text-gray-600 leading-relaxed text-lg">
                  <p>
                    En <strong className="text-gray-900">Minando MDZ</strong> somos expertos en minería de criptomonedas con más de 4 años de experiencia en el mercado.
                  </p>
                  <p>
                    Te ayudamos a encontrar el equipo perfecto para tus necesidades y presupuesto, con asesoramiento personalizado y soporte técnico completo.
                  </p>
                </div>

                {/* Contact Methods - Modern Cards */}
                <div className="mt-12">
                  <h3 className="text-2xl font-bold text-gray-900 mb-8">
                    Elige tu canal preferido
                  </h3>
                  <div className="space-y-4">
                    {/* WhatsApp - Primary */}
                    <Link
                      href="https://wa.me/message/Y35PQDU5V3JPP1"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between p-6 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-100 hover:border-green-200"
                    >
                      <div className="flex items-center space-x-4">
                        <div className="w-14 h-14 rounded-2xl bg-green-500 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                          <FaWhatsapp className="w-7 h-7 text-white" />
                        </div>
                        <div>
                          <h4 className="font-bold text-gray-900 text-lg">WhatsApp</h4>
                          <p className="text-gray-600 text-sm">Respuesta inmediata</p>
                        </div>
                      </div>
                      <div className="text-green-500 group-hover:translate-x-1 transition-transform duration-300">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </div>
                    </Link>

                    {/* Instagram */}
                    <Link
                      href="https://www.instagram.com/minando.mdz/#"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between p-6 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-100 hover:border-pink-200"
                    >
                      <div className="flex items-center space-x-4">
                        <div className="w-14 h-14 rounded-2xl bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                          <FaInstagram className="w-7 h-7 text-white" />
                        </div>
                        <div>
                          <h4 className="font-bold text-gray-900 text-lg">Instagram</h4>
                          <p className="text-gray-600 text-sm">Síguenos para novedades</p>
                        </div>
                      </div>
                      <div className="text-pink-500 group-hover:translate-x-1 transition-transform duration-300">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </div>
                    </Link>

                    {/* TikTok */}
                    <Link
                      href="https://www.tiktok.com/@minandomdz"
                      className="group flex items-center justify-between p-6 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-100 hover:border-red-200"
                    >
                      <div className="flex items-center space-x-4">
                        <div className="w-14 h-14 rounded-2xl bg-red-500 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                          <svg className="w-7 h-7 text-white" viewBox="0 0 32 32" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                            <path d="M16.656 1.029c1.637-0.025 3.262-0.012 4.886-0.025 0.054 2.031 0.878 3.859 2.189 5.213l-0.002-0.002c1.411 1.271 3.247 2.095 5.271 2.235l0.028 0.002v5.036c-1.912-0.048-3.71-0.489-5.331-1.247l0.082 0.034c-0.784-0.377-1.447-0.764-2.077-1.196l0.052 0.034c-0.012 3.649 0.012 7.298-0.025 10.934-0.103 1.853-0.719 3.543-1.707 4.954l0.020-0.031c-1.652 2.366-4.328 3.919-7.371 4.011l-0.014 0c-0.123 0.006-0.268 0.009-0.414 0.009-1.73 0-3.347-0.482-4.725-1.319l0.040 0.023c-2.508-1.509-4.238-4.091-4.558-7.094l-0.004-0.041c-0.025-0.625-0.037-1.25-0.012-1.862 0.49-4.779 4.494-8.476 9.361-8.476 0.547 0 1.083 0.047 1.604 0.136l-0.056-0.008c0.025 1.849-0.050 3.699-0.050 5.548-0.423-0.153-0.911-0.242-1.42-0.242-1.868 0-3.457 1.194-4.045 2.861l-0.009 0.030c-0.133 0.427-0.21 0.918-0.21 1.426 0 0.206 0.013 0.41 0.037 0.61l-0.002-0.024c0.332 2.046 2.086 3.59 4.201 3.59 0.061 0 0.121-0.001 0.181-0.004l-0.009 0c1.463-0.044 2.733-0.831 3.451-1.994l0.010-0.018c0.267-0.372 0.45-0.822 0.511-1.311l0.001-0.014c0.125-2.237 0.075-4.461 0.087-6.698 0.012-5.036-0.012-10.060 0.025-15.083z" />
                          </svg>
                        </div>
                        <div>
                          <h4 className="font-bold text-gray-900 text-lg">Tik Tok</h4>
                          <p className="text-gray-600 text-sm">Contenido informativo</p>
                        </div>
                      </div>
                      <div className="text-red-500 group-hover:translate-x-1 transition-transform duration-300">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </div>
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* Image Section - Enhanced */}
            <div className="order-2 lg:order-2">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-3xl transform rotate-3"></div>
                <div className="relative bg-white rounded-3xl p-8 shadow-2xl">
                  <img
                    src="/images/logo-clear.png"
                    alt="Contacto Minando MDZ"
                    className="w-full h-auto"
                  />
                  <div className="mt-6 text-center">
                    <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full" style={{backgroundColor: '#ffcc2a'}}>
                      <span className="text-black font-semibold">✓</span>
                      <span className="text-black font-semibold text-sm">Equipos Garantizados</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Additional Info Section - Modern Cards */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              ¿Por qué elegirnos?
            </h2>
            <div className="w-24 h-1 mx-auto" style={{backgroundColor: '#ffcc2a'}}></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="group text-center bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300" style={{backgroundColor: '#ffcc2a'}}>
                <span className="text-3xl">⚡</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Atención Rápida
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Respondemos todas las consultas en menos de 24 horas con soporte técnico especializado
              </p>
            </div>
            
            <div className="group text-center bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300" style={{backgroundColor: '#ffcc2a'}}>
                <span className="text-3xl">🛡️</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Garantía Total
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Todos nuestros equipos incluyen garantía completa y soporte post-venta
              </p>
            </div>
            
            <div className="group text-center bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300" style={{backgroundColor: '#ffcc2a'}}>
                <span className="text-3xl">🚚</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Envío Seguro
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Entregamos en todo el país con seguimiento completo y embalaje especializado
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
