import { ApiError } from '@/services/api/apiClient';
import { getAuthToken } from '@/services/api/authToken';
import type {
  Address,
  Order,
  OrderLine,
  PlaceOrderInput,
  Product,
} from '@/services/contracts';
import type { OrderService } from '@/services/orderService';
import productsData from '@/services/mock/data/products.json';
import { delay, readStorage, writeStorage } from '@/services/mock/mockUtils';

const ORDERS_KEY = 'northstar.mock.orders';
const products = productsData as Product[];

const demoAddress: Address = {
  fullName: 'Alex Morgan',
  email: 'demo@northstar.co',
  phone: '+1 (415) 555-0138',
  addressLine1: '48 Linden Street',
  addressLine2: 'Apt 3B',
  city: 'San Francisco',
  state: 'CA',
  postalCode: '94102',
  country: 'United States',
};

function seedDemoOrders(): Order[] {
  const item = (slug: string, quantity: number): OrderLine => {
    const product = products.find((candidate) => candidate.slug === slug);
    if (!product) throw new Error(`Missing seed product: ${slug}`);
    return {
      productId: product.id,
      name: product.name,
      slug: product.slug,
      image: product.image ?? product.images[0] ?? '',
      price: product.price,
      quantity,
    };
  };

  const firstItems = [item('linen-throw-blanket', 1), item('cedar-candle', 2)];
  const secondItems = [item('field-notes-journal', 2), item('studio-pen-set', 1)];
  const build = (
    id: string,
    items: OrderLine[],
    createdAt: string,
    status: Order['status'],
  ): Order => {
    const subtotal = items.reduce((sum, line) => sum + line.price * line.quantity, 0);
    const tax = Math.round(subtotal * 0.08 * 100) / 100;
    const shipping = subtotal >= 75 ? 0 : 6.95;
    return {
      id,
      userId: 'user_demo',
      items,
      subtotal,
      tax,
      shipping,
      total: Math.round((subtotal + tax + shipping) * 100) / 100,
      currency: 'USD',
      country: demoAddress.country,
      status,
      address: demoAddress,
      paymentMethod: 'card',
      createdAt,
    };
  };

  return [
    build('NS-26081', firstItems, '2026-11-28T16:42:00.000Z', 'delivered'),
    build('NS-24956', secondItems, '2026-10-09T11:18:00.000Z', 'delivered'),
  ];
}

function loadOrders(): Order[] {
  const stored = readStorage<Order[] | null>(ORDERS_KEY, null);
  if (stored) return stored;
  const seeded = seedDemoOrders();
  writeStorage(ORDERS_KEY, seeded);
  return seeded;
}

function currentUserId(): string {
  const token = getAuthToken();
  const userId = token?.split('.')[1];
  if (!userId) {
    throw new ApiError('Please sign in to view your orders.', 401, 'UNAUTHORIZED');
  }
  return userId;
}

export const orderServiceMock: OrderService = {
  async getOrders(signal) {
    await delay(450, signal);
    const userId = currentUserId();
    return loadOrders()
      .filter((order) => order.userId === userId)
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  },

  async getOrderById(id, signal) {
    await delay(300, signal);
    const userId = currentUserId();
    return (
      loadOrders().find((order) => order.id === id && order.userId === userId) ?? null
    );
  },

  async placeOrder(input: PlaceOrderInput) {
    await delay(850);
    const userId = currentUserId();
    const order: Order = {
      id: `NS-${Math.floor(100000 + Math.random() * 900000)}`,
      userId,
      items: input.items,
      subtotal: input.subtotal,
      tax: input.tax,
      shipping: input.shipping,
      total: input.total,
      currency: input.currency,
      country: input.country,
      status: 'processing',
      address: input.address,
      paymentMethod: input.payment.method,
      createdAt: new Date().toISOString(),
    };

    writeStorage(ORDERS_KEY, [order, ...loadOrders()]);
    return order;
  },
};
