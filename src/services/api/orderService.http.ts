import { apiClient } from '@/services/api/apiClient';
import type { Order, PlaceOrderInput } from '@/services/contracts';
import type { OrderService } from '@/services/orderService';

export const orderServiceHttp: OrderService = {
  // TODO(backend): GET /orders
  async getOrders(signal) {
    return apiClient.get<Order[]>('/orders', signal);
  },

  // TODO(backend): GET /orders/:id
  async getOrderById(id, signal) {
    return apiClient.get<Order>(`/orders/${encodeURIComponent(id)}`, signal);
  },

  // TODO(backend): POST /orders
  async placeOrder(input: PlaceOrderInput) {
    return apiClient.post<Order>('/orders', input);
  },
};
