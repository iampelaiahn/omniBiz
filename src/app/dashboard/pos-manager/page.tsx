import { Suspense } from 'react';
import POSManagerContent from './pos-manager-content';

export default function POSManagerPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <POSManagerContent />
    </Suspense>
  );
}
