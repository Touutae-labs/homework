import type { Order, OrderType } from '../types';

export const sampleOrders: Order[] = [
  {
    order: 'ORDER-0001',
    subOrder: 'ORDER-0001-001',
    itemId: 'Item-1',
    warehouseId: 'WH-001',
    supplierId: 'SP-001',
    request: 11,
    type: 'DAILY',
    createDate: '2025-01-01',
    customerId: 'CT-0001',
    remark: 'Regular replenishment',
  },
  {
    order: 'ORDER-0001',
    subOrder: 'ORDER-0001-002',
    itemId: 'Item-2',
    warehouseId: 'WH-002',
    supplierId: 'SP-000',
    request: 20,
    type: 'DAILY',
    createDate: '2025-01-01',
    customerId: 'CT-0001',
    remark: 'Supplier can flex',
  },
  {
    order: 'ORDER-0002',
    subOrder: 'ORDER-0002-001',
    itemId: 'Item-1',
    warehouseId: 'WH-001',
    supplierId: 'SP-002',
    request: 300,
    type: 'EMERGENCY',
    createDate: '2025-03-01',
    customerId: 'CT-0002',
    remark: 'VIP recovery request',
  },
  {
    order: 'ORDER-0002',
    subOrder: 'ORDER-0002-002',
    itemId: 'Item-2',
    warehouseId: 'WH-000',
    supplierId: 'SP-000',
    request: 100,
    type: 'EMERGENCY',
    createDate: '2025-03-01',
    customerId: 'CT-0002',
    remark: 'Wildcard stock source',
  },
  {
    order: 'ORDER-0003',
    subOrder: 'ORDER-0003-001',
    itemId: 'Item-1',
    warehouseId: 'WH-003',
    supplierId: 'SP-001',
    request: 80,
    type: 'OVERDUE',
    createDate: '2025-02-03',
    customerId: 'CT-0003',
    remark: 'Backlog from missed route',
  },
];

const orderTypes: OrderType[] = ['EMERGENCY', 'OVERDUE', 'DAILY'];
const warehouses = ['WH-001', 'WH-002', 'WH-003', 'WH-000'];
const suppliers = ['SP-001', 'SP-002', 'SP-000'];
const items = ['Item-1', 'Item-2'];
const customerIds = ['CT-0001', 'CT-0002', 'CT-0003', 'CT-0004'];
const remarksByType: Record<OrderType, string[]> = {
  EMERGENCY: ['Chef event shortfall', 'Airport client issue', 'VIP recovery request'],
  OVERDUE: ['Backlog from missed route', 'Dock slot rolled over', 'Late transfer request'],
  DAILY: ['Regular replenishment', 'Subscription cycle', 'Store opening stock'],
};

function formatDateFromOffset(offset: number): string {
  const date = new Date(Date.UTC(2025, 0, 1 + offset));
  return date.toISOString().slice(0, 10);
}

export function generateBulkOrders(count: number): Order[] {
  const orders: Order[] = [...sampleOrders];

  for (let index = orders.length; index < count; index += 1) {
    const orderGroup = Math.floor(index / 4) + 4;
    const subOrderNumber = (index % 4) + 1;
    const type = orderTypes[index % orderTypes.length];
    const request = ((index * 17) % 180) + 8;
    const itemId = items[(index * 5) % items.length];
    const warehouseId = warehouses[(index * 7) % warehouses.length];
    const supplierId = suppliers[(index * 11) % suppliers.length];
    const customerId = customerIds[(index * 13) % customerIds.length];
    const remarkPool = remarksByType[type];

    orders.push({
      order: `ORDER-${String(orderGroup).padStart(4, '0')}`,
      subOrder: `ORDER-${String(orderGroup).padStart(4, '0')}-${String(subOrderNumber).padStart(3, '0')}`,
      itemId,
      warehouseId,
      supplierId,
      request,
      type,
      createDate: formatDateFromOffset((index * 3) % 365),
      customerId,
      remark: remarkPool[index % remarkPool.length],
    });
  }

  return orders;
}
