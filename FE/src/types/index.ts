export type OrderType = 'DAILY' | 'EMERGENCY' | 'OVERDUE';
export type PriceTier = 'DAILY' | 'EMERGENCY' | 'OVER_DUE';

export interface Order {
  order: string;
  subOrder: string;
  itemId: string;
  warehouseId: string;
  supplierId: string;
  request: number;
  type: OrderType;
  createDate: string;
  customerId: string;
  remark: string;
}

export interface PriceEntry {
  itemId: string;
  supplierId: string;
  price: number;
  priceTier: PriceTier;
  percentage: number;
}
