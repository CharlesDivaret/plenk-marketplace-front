'use client';

import { Product } from '@/lib/api';
import { useState } from 'react';

interface ProductCardProps {
  product: Product;
  onBuy: (productId: number) => Promise<void>;
}

export default function ProductCard({ product, onBuy }: ProductCardProps) {
  const [loading, setLoading] = useState(false);

  const handleBuy = async () => {
    setLoading(true);
    try {
      await onBuy(product.id);
    } catch (error) {
      console.error('Payment error:', error);
      alert('Erreur lors de la création du paiement');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
      <div className="relative h-64 bg-gradient-to-br from-gray-100 to-gray-200">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="w-full h-full object-cover"
        />
        {product.stock < 5 && (
          <span className="absolute top-3 right-3 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full">
            Stock limité
          </span>
        )}
      </div>
      
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-2">{product.name}</h3>
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">{product.description}</p>
        
        <div className="flex items-center justify-between mb-4">
          <span className="text-3xl font-bold text-indigo-600">
            {product.price.toFixed(2)} €
          </span>
          <span className="text-sm text-gray-500">
            En stock: {product.stock}
          </span>
        </div>
        
        <button
          onClick={handleBuy}
          disabled={loading || product.stock === 0}
          className={`w-full py-3 px-6 rounded-lg font-semibold text-white transition-all duration-200 ${
            loading || product.stock === 0
              ? 'bg-gray-400 cursor-not-allowed'
              : 'bg-indigo-600 hover:bg-indigo-700 active:scale-95'
          }`}
        >
          {loading ? (
            <span className="flex items-center justify-center gap-2">
              <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              Chargement...
            </span>
          ) : product.stock === 0 ? (
            'Rupture de stock'
          ) : (
            'Acheter maintenant'
          )}
        </button>
      </div>
    </div>
  );
}