'use client';

import { Product } from '@/types';
import Image from 'next/image';
import { useRouter } from 'next/navigation';

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  const router = useRouter();

  const handleContact = () => {
    router.push('/contacto');
  };

  return (
    <div className="group bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100 hover:border-gray-200 transform hover:-translate-y-1">
      {/* Image Section with Badge */}
      <div className="relative h-52 bg-gray-100 overflow-hidden">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
        />
        {/* Status Badge */}
        <div className="absolute top-3 left-3 z-10">
          <span className="bg-green-500 text-white text-xs font-semibold px-2 py-1 rounded-full shadow-sm">
            Disponible
          </span>
        </div>
      </div>
      
      {/* Content Section */}
      <div className="p-5">
        {/* Product Name */}
        <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors duration-200">
          {product.name}
        </h3>
        
        {/* Algorithm */}
        <div className="mb-3">
          <span className="inline-block bg-blue-50 text-blue-700 text-xs font-medium px-2 py-1 rounded-md">
            {product.algorithm}
          </span>
        </div>
        
        {/* Specifications */}
        <div className="space-y-2 mb-5">
          {product.hashRate && (
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-500 font-medium">Hash Rate:</span>
              <span className="text-gray-900 font-semibold">{product.hashRate}</span>
            </div>
          )}
          {product.powerConsumption && (
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-500 font-medium">Consumo:</span>
              <span className="text-gray-900 font-semibold">{product.powerConsumption}</span>
            </div>
          )}
        </div>
        
        {/* Price and Button */}
        <div className="flex items-center justify-between pt-3 border-t border-gray-100">
          <div>
            <p className="text-xs text-gray-500 mb-1">Precio USD</p>
            <p className="text-2xl font-bold" style={{color: '#ffcc2a'}}>
              ${product.price.toLocaleString()}
            </p>
          </div>
          <button 
            onClick={handleContact}
            className="px-6 py-2.5 rounded-lg font-semibold text-black transition-all duration-200 hover:scale-105 hover:shadow-md transform cursor-pointer"
            style={{backgroundColor: '#ffcc2a'}}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#e6b800';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = '#ffcc2a';
            }}
          >
            Contactar
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;