import { apiClient } from '@/services/api/apiClient';
import { getAuthToken } from '@/services/api/authToken';
import { authServiceHttp } from '@/services/api/authService.http';
import { categoryServiceHttp } from '@/services/api/categoryService.http';
import { orderServiceHttp } from '@/services/api/orderService.http';
import { productServiceHttp } from '@/services/api/productService.http';
import { authServiceMock } from '@/services/mock/authService.mock';
import { categoryServiceMock, productServiceMock } from '@/services/mock/productService.mock';
import { orderServiceMock } from '@/services/mock/orderService.mock';

/**
 * App-wide integration seam. UI code imports only from this module (or features'
 * hooks), never from `mock/` or `api/` directly. Flip VITE_USE_MOCK to "false"
 * and point VITE_API_BASE_URL at a backend to go live.
 */
const useMock = import.meta.env.VITE_USE_MOCK !== 'false';

apiClient.configure({
  baseUrl: import.meta.env.VITE_API_BASE_URL ?? '',
  getToken: getAuthToken,
});

export const productService = useMock ? productServiceMock : productServiceHttp;
export const categoryService = useMock ? categoryServiceMock : categoryServiceHttp;
export const authService = useMock ? authServiceMock : authServiceHttp;
export const orderService = useMock ? orderServiceMock : orderServiceHttp;
export const isMockMode = useMock;

export type { AuthService } from '@/services/authService';
export type { CategoryService } from '@/services/categoryService';
export type { OrderService } from '@/services/orderService';
export type { ProductService } from '@/services/productService';
