export interface Product {
  id: string;
  slug: string;
  name: string;
  categorySlug: string;
  price: number;
  compareAtPrice?: number;
  discount: number;
  rating: number;
  reviewCount: number;
  stock: number;
  /** Primary product photo. Point this at a .jpg to swap artwork without touching components. */
  image?: string;
  images: string[];
  description: string;
  highlights: string[];
  isNew: boolean;
  isFeatured: boolean;
  createdAt: string;
}

export interface Category {
  id: string;
  slug: string;
  name: string;
  description: string;
  productCount: number;
  image: string;
}

export interface CartItem {
  productId: string;
  slug: string;
  name: string;
  image: string;
  price: number;
  quantity: number;
  stock: number;
}

export type SortOption = 'newest' | 'price-asc' | 'price-desc' | 'rating';

export interface ProductFilters {
  search?: string;
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  sort?: SortOption;
  page?: number;
  pageSize?: number;
}

export interface Paginated<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  createdAt: string;
}

export interface AuthSession {
  user: User;
  token: string;
}

export interface LoginInput {
  email: string;
  password: string;
}

export interface RegisterInput {
  name: string;
  email: string;
  password: string;
}

export interface GoogleLoginInput {
  idToken: string;
}

export interface Address {
  fullName: string;
  email: string;
  phone: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
}

export type PaymentMethod = 'card' | 'cash-on-delivery';

export interface PaymentDetails {
  method: PaymentMethod;
  cardNumber?: string;
  cardName?: string;
  expiry?: string;
  cvc?: string;
}

export interface OrderLine {
  productId: string;
  name: string;
  slug: string;
  image: string;
  price: number;
  quantity: number;
}

export type OrderCurrency = 'INR';

export interface Order {
  id: string;
  userId: string;
  items: OrderLine[];
  subtotal: number;
  tax: number;
  shipping: number;
  total: number;
  /** Currency the order was placed in. Amounts above are already in this currency. */
  currency: OrderCurrency;
  /** Country name the order was placed for. */
  country: string;
  status: 'processing' | 'shipped' | 'delivered' | 'cancelled';
  address: Address;
  paymentMethod: PaymentMethod;
  createdAt: string;
}

export interface PlaceOrderInput {
  items: OrderLine[];
  address: Address;
  payment: PaymentDetails;
  subtotal: number;
  tax: number;
  shipping: number;
  total: number;
  currency: OrderCurrency;
  country: string;
}

export interface CartTotals {
  subtotal: number;
  tax: number;
  shipping: number;
  total: number;
  itemCount: number;
}

export interface ApiErrorShape {
  message: string;
  status: number;
  code?: string;
}
