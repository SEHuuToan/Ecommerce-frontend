import { useSyncExternalStore } from 'react';

/*
 * Recently viewed motorcycles.
 *
 * Kept in memory only (module variable), so a full page reload (F5) clears it,
 * while in-app navigation keeps it. Each browser tab has its own copy.
 */
const MAX_ITEMS = 8;

let items = [];
const listeners = new Set();

function emit() {
  listeners.forEach((listener) => listener());
}

function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function recordView(product) {
  if (!product?._id) return;
  const snapshot = {
    _id: product._id,
    name: product.name,
    price: product.price,
    model: product.model,
    category: product.category,
    image: product.image,
  };
  // Most recent first, no duplicates
  items = [snapshot, ...items.filter((p) => p._id !== snapshot._id)].slice(0, MAX_ITEMS);
  emit();
}

export function useRecentlyViewed() {
  return useSyncExternalStore(subscribe, () => items);
}
