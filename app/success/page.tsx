import { Suspense } from 'react';
import SuccessPageClient from './client';

export default function SuccessPage() {
  return (
    <Suspense fallback={<div>Chargement...</div>}>
      <SuccessPageClient />
    </Suspense>
  );
}