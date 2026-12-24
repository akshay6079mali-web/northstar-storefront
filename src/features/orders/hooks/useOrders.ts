import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { orderService } from '@/services';
import type { PlaceOrderInput } from '@/services/contracts';
import { useAuthStore } from '@/store/authStore';

export function useOrders() {
  const token = useAuthStore((state) => state.token);
  return useQuery({
    queryKey: ['orders', token],
    queryFn: ({ signal }) => orderService.getOrders(signal),
    enabled: Boolean(token),
  });
}

export function useOrder(id: string | undefined) {
  const token = useAuthStore((state) => state.token);
  return useQuery({
    queryKey: ['order', id, token],
    queryFn: ({ signal }) => orderService.getOrderById(id ?? '', signal),
    enabled: Boolean(id && token),
  });
}

export function usePlaceOrder() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: PlaceOrderInput) => orderService.placeOrder(input),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['orders'] });
    },
  });
}
