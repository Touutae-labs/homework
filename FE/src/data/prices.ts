import type { PriceEntry } from '../types';

export const prices: PriceEntry[] = [
  { itemId: 'Item-1', supplierId: 'SP-001', price: 123.49, priceTier: 'EMERGENCY', percentage: 125 },
  { itemId: 'Item-1', supplierId: 'SP-001', price: 99.75, priceTier: 'OVER_DUE', percentage: 100 },
  { itemId: 'Item-1', supplierId: 'SP-001', price: 99.75, priceTier: 'DAILY', percentage: 90 },
  { itemId: 'Item-1', supplierId: 'SP-002', price: 118.2, priceTier: 'EMERGENCY', percentage: 123 },
  { itemId: 'Item-1', supplierId: 'SP-002', price: 96.15, priceTier: 'OVER_DUE', percentage: 100 },
  { itemId: 'Item-1', supplierId: 'SP-002', price: 96.15, priceTier: 'DAILY', percentage: 89 },
  { itemId: 'Item-2', supplierId: 'SP-001', price: 88.4, priceTier: 'EMERGENCY', percentage: 118 },
  { itemId: 'Item-2', supplierId: 'SP-001', price: 74.8, priceTier: 'OVER_DUE', percentage: 100 },
  { itemId: 'Item-2', supplierId: 'SP-001', price: 74.8, priceTier: 'DAILY', percentage: 92 },
  { itemId: 'Item-2', supplierId: 'SP-002', price: 84.75, priceTier: 'EMERGENCY', percentage: 122 },
  { itemId: 'Item-2', supplierId: 'SP-002', price: 71.5, priceTier: 'OVER_DUE', percentage: 100 },
  { itemId: 'Item-2', supplierId: 'SP-002', price: 71.5, priceTier: 'DAILY', percentage: 95 },
];
