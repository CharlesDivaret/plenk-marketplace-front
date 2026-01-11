import { Suspense } from 'react';
import ErrorPageClient from './client';

export default function ErrorPage() {
  return (
    <Suspense fallback={<div>Chargement...</div>}>
      <ErrorPageClient />
    </Suspense>
  );
}