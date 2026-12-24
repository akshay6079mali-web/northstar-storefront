import type { Order, PlaceOrderInput } from '@/services/contracts';

export interface OrderService {
  getOrders(signal?: AbortSignal): Promise<Order[]>;
  getOrderById(id: string, signal?: AbortSignal): Promise<Order | null>;
  placeOrder(input: PlaceOrderInput): Promise<Order>;
}
