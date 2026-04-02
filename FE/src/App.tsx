import { useMemo, useState } from 'react';
import { generateBulkOrders, sampleOrders } from './data/orders';
import { prices } from './data/prices';
import type { Order, OrderType } from './types';

type OrderTypeFilter = OrderType | 'ALL';

const orderTypeOptions: OrderTypeFilter[] = ['ALL', 'EMERGENCY', 'OVERDUE', 'DAILY'];

function formatAmount(value: number): string {
  return value.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

function matchesSearch(order: Order, query: string): boolean {
  if (!query.trim()) {
    return true;
  }

  const normalized = query.toLowerCase();
  return (
    order.order.toLowerCase().includes(normalized) ||
    order.subOrder.toLowerCase().includes(normalized) ||
    order.itemId.toLowerCase().includes(normalized) ||
    order.customerId.toLowerCase().includes(normalized) ||
    order.warehouseId.toLowerCase().includes(normalized) ||
    order.supplierId.toLowerCase().includes(normalized) ||
    order.remark.toLowerCase().includes(normalized)
  );
}

function sectionTitleClassName(): string {
  return 'text-3xl font-semibold tracking-tight text-slate-950';
}

function cardClassName(): string {
  return 'rounded-[28px] border border-white/70 bg-white/80 p-5 shadow-[0_20px_60px_-38px_rgba(97,55,28,0.45)] backdrop-blur';
}

function fieldClassName(): string {
  return 'w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-orange-300 focus:ring-4 focus:ring-orange-100';
}

function App() {
  const [useBulkData, setUseBulkData] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState<OrderTypeFilter>('ALL');
  const [selectedSubOrder, setSelectedSubOrder] = useState(sampleOrders[0]?.subOrder ?? '');
  const [manualQty, setManualQty] = useState('');

  const orders = useMemo(
    () => (useBulkData ? generateBulkOrders(6000) : sampleOrders),
    [useBulkData],
  );

  const activeSelectedSubOrder = orders.some((order) => order.subOrder === selectedSubOrder)
    ? selectedSubOrder
    : (orders[0]?.subOrder ?? '');

  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      const matchesType = selectedType === 'ALL' || order.type === selectedType;
      return matchesType && matchesSearch(order, searchTerm);
    });
  }, [orders, searchTerm, selectedType]);

  const selectedOrder = useMemo(
    () => orders.find((order) => order.subOrder === activeSelectedSubOrder) ?? null,
    [activeSelectedSubOrder, orders],
  );

  return (
    <div className="min-h-screen bg-[linear-gradient(180deg,#fffaf6_0%,#fff7f1_48%,#fffdfb_100%)] text-slate-900">
      <main className="mx-auto flex max-w-[1440px] flex-col gap-6 px-4 py-6 md:px-6">
        <section className={cardClassName()}>
          <div className="flex flex-col gap-4 xl:flex-row xl:items-start xl:justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
                FE Scaffold
              </p>
              <h1 className="mt-2 text-4xl font-semibold tracking-tight text-slate-950">
                Salmon Allocation UI
              </h1>
              <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-600">
                This is a first-pass UI scaffold only. It keeps the screen structure and the
                minimum client state we need before wiring allocation logic in detail.
              </p>
            </div>

            <div className="rounded-[24px] border border-orange-200 bg-orange-50 px-4 py-3 text-sm text-orange-800">
              <p className="font-semibold">Current scope</p>
              <p className="mt-1">Scaffold first, logic later.</p>
            </div>
          </div>
        </section>

        <section className={cardClassName()}>
          <h2 className="text-xl font-semibold tracking-tight text-slate-950">State We Need Now</h2>
          <div className="mt-4 grid gap-3 md:grid-cols-2 xl:grid-cols-5">
            <div className="rounded-3xl border border-slate-200 bg-white p-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
                useBulkData
              </p>
              <p className="mt-2 text-sm text-slate-700">Toggle 5,000+ sample orders</p>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-white p-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
                searchTerm
              </p>
              <p className="mt-2 text-sm text-slate-700">Find the order the user wants</p>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-white p-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
                selectedType
              </p>
              <p className="mt-2 text-sm text-slate-700">Filter by Emergency, Overdue, Daily</p>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-white p-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
                selectedSubOrder
              </p>
              <p className="mt-2 text-sm text-slate-700">Track the order being edited</p>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-white p-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
                manualQty
              </p>
              <p className="mt-2 text-sm text-slate-700">Hold the user&apos;s manual allocation input</p>
            </div>
          </div>
        </section>

        <section className={cardClassName()}>
          <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_220px_220px]">
            <label>
              <span className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
                Search order
              </span>
              <input
                className={fieldClassName()}
                onChange={(event) => setSearchTerm(event.currentTarget.value)}
                placeholder="Order, sub order, customer, item..."
                type="text"
                value={searchTerm}
              />
            </label>

            <label>
              <span className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
                Order type
              </span>
              <select
                className={fieldClassName()}
                onChange={(event) => setSelectedType(event.currentTarget.value as OrderTypeFilter)}
                value={selectedType}
              >
                {orderTypeOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex items-end">
              <span className="flex w-full items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700">
                <input
                  checked={useBulkData}
                  className="h-4 w-4 rounded border-slate-300 text-orange-500 focus:ring-orange-300"
                  onChange={() => setUseBulkData((current) => !current)}
                  type="checkbox"
                />
                5,000+ orders
              </span>
            </label>
          </div>
        </section>

        <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_360px]">
          <section className={cardClassName()}>
            <div className="flex items-center justify-between gap-4">
              <div>
                <h2 className={sectionTitleClassName()}>Order</h2>
                <p className="mt-2 text-sm text-slate-500">
                  UI scaffold for the order list and row selection.
                </p>
              </div>
              <p className="text-sm text-slate-500">
                {filteredOrders.length.toLocaleString()} / {orders.length.toLocaleString()} orders
              </p>
            </div>

            <div className="mt-5 overflow-hidden rounded-[24px] border border-slate-200 bg-white">
              <div className="overflow-x-auto">
                <table className="min-w-[980px] divide-y divide-slate-200">
                  <thead className="bg-slate-100">
                    <tr className="text-left text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
                      <th className="px-4 py-3">Order</th>
                      <th className="px-4 py-3">Sub Order</th>
                      <th className="px-4 py-3">Item ID</th>
                      <th className="px-4 py-3">Warehouse ID</th>
                      <th className="px-4 py-3">Supplier ID</th>
                      <th className="px-4 py-3">Request</th>
                      <th className="px-4 py-3">Type</th>
                      <th className="px-4 py-3">Create Date</th>
                      <th className="px-4 py-3">Customer ID</th>
                      <th className="px-4 py-3">Remark</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {filteredOrders.slice(0, 20).map((order) => (
                      <tr
                        className={
                          order.subOrder === activeSelectedSubOrder
                            ? 'bg-orange-50'
                            : 'bg-white hover:bg-slate-50'
                        }
                        key={order.subOrder}
                        onClick={() => setSelectedSubOrder(order.subOrder)}
                      >
                        <td className="px-4 py-3 text-sm text-slate-700">{order.order}</td>
                        <td className="px-4 py-3 text-sm font-semibold text-slate-900">
                          {order.subOrder}
                        </td>
                        <td className="px-4 py-3 text-sm text-slate-700">{order.itemId}</td>
                        <td className="px-4 py-3 text-sm text-slate-700">{order.warehouseId}</td>
                        <td className="px-4 py-3 text-sm text-slate-700">{order.supplierId}</td>
                        <td className="px-4 py-3 text-right text-sm text-slate-700">
                          {order.request}
                        </td>
                        <td className="px-4 py-3 text-sm text-slate-700">{order.type}</td>
                        <td className="px-4 py-3 text-sm text-slate-700">{order.createDate}</td>
                        <td className="px-4 py-3 text-sm text-slate-700">{order.customerId}</td>
                        <td className="px-4 py-3 text-sm text-slate-700">{order.remark || '-'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          <section className={`${cardClassName()} h-fit`}>
            <h2 className={sectionTitleClassName()}>Manual Allocation</h2>
            <p className="mt-2 text-sm text-slate-500">
              Scaffold for selecting one order and entering quantity manually.
            </p>

            <div className="mt-5 space-y-4">
              <div className="rounded-3xl border border-slate-200 bg-white p-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
                  Selected order
                </p>
                <p className="mt-2 font-semibold text-slate-950">
                  {selectedOrder?.subOrder ?? 'No order selected'}
                </p>
                <p className="mt-1 text-sm text-slate-500">
                  {selectedOrder
                    ? `${selectedOrder.customerId} · ${selectedOrder.itemId} · ${selectedOrder.type}`
                    : 'Pick a row from the order table first.'}
                </p>
              </div>

              <label className="block">
                <span className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
                  Quantity
                </span>
                <input
                  className={fieldClassName()}
                  onChange={(event) => setManualQty(event.currentTarget.value)}
                  placeholder="Enter quantity"
                  type="number"
                  value={manualQty}
                />
              </label>

              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-3xl border border-dashed border-slate-300 bg-slate-50 p-4">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
                    Remaining stock
                  </p>
                  <p className="mt-2 text-sm text-slate-400">Wire later</p>
                </div>
                <div className="rounded-3xl border border-dashed border-slate-300 bg-slate-50 p-4">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
                    Remaining credit
                  </p>
                  <p className="mt-2 text-sm text-slate-400">Wire later</p>
                </div>
              </div>

              <button
                className="w-full rounded-full bg-orange-500 px-4 py-3 text-sm font-semibold text-white transition hover:bg-orange-600"
                type="button"
              >
                Save Allocation
              </button>
            </div>
          </section>
        </div>

        <section className={cardClassName()}>
          <h2 className={sectionTitleClassName()}>Price</h2>
          <p className="mt-2 text-sm text-slate-500">
            Reference table for supplier pricing and order-type price tiers.
          </p>

          <div className="mt-5 overflow-hidden rounded-[24px] border border-slate-200 bg-white">
            <div className="overflow-x-auto">
              <table className="min-w-[760px] divide-y divide-slate-200">
                <thead className="bg-slate-100">
                  <tr className="text-left text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
                    <th className="px-4 py-3">Item ID</th>
                    <th className="px-4 py-3">Supplier ID</th>
                    <th className="px-4 py-3">Price</th>
                    <th className="px-4 py-3">Price Tier</th>
                    <th className="px-4 py-3">%</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {prices.map((price, index) => (
                    <tr className="bg-white" key={`${price.itemId}-${price.supplierId}-${price.priceTier}-${index}`}>
                      <td className="px-4 py-3 text-sm text-slate-700">{price.itemId}</td>
                      <td className="px-4 py-3 text-sm text-slate-700">{price.supplierId}</td>
                      <td className="px-4 py-3 text-right text-sm text-slate-700">
                        {formatAmount(price.price)}
                      </td>
                      <td className="px-4 py-3 text-sm text-slate-700">{price.priceTier}</td>
                      <td className="px-4 py-3 text-right text-sm text-slate-700">
                        {price.percentage}%
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
