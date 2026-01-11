'use client';

import { useSearchParams } from 'next/navigation';
import Header from '@/components/Header';

export default function ErrorPageClient() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get('orderId');

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <Header />
      
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-xl p-8">
          <div className="text-center">
            <div className="mb-6">
              <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto">
                <svg 
                  className="w-10 h-10 text-red-600" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    strokeWidth="2" 
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </div>
            </div>
            
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Paiement échoué
            </h1>
            <p className="text-gray-600 mb-8">
              Le paiement n'a pas pu être finalisé. Aucun montant n'a été débité.
            </p>
            
            {orderId && (
              <div className="bg-gray-50 rounded-lg p-6 mb-6">
                <p className="text-sm text-gray-500">Numéro de commande</p>
                <p className="font-semibold">#{orderId}</p>
              </div>
            )}
            
            <div className="space-y-3">
              <a
                href="/"
                className="block w-full bg-indigo-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-indigo-700 transition-colors"
              >
                Retour à l'accueil
              </a>
              <p className="text-sm text-gray-500">
                Besoin d'aide ? Contactez notre support
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}