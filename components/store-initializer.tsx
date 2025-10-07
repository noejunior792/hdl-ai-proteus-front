'use client';

import { useInitializeStore, initializeStore } from '@/lib/store';
import { useEffect } from 'react';

export function StoreInitializer() {
  // Initialize the store instance for actions
  useInitializeStore();
  
  // Ensure store is initialized on client side
  useEffect(() => {
    if (typeof window !== 'undefined') {
      initializeStore();
    }
  }, []);
  
  return null; // This component doesn't render anything
}