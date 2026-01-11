const API_BASE_URL = 'http://localhost:8080/api';

export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  stock: number;
}

export interface PaymentRequest {
  productId: number;
  quantity: number;
}

export interface PaymentResponse {
  orderId: number;
  paymentUrl: string;
  status: string;
}

export interface Order {
  id: number;
  product: Product;
  amount: number;
  status: string;
  pleenkPaymentId?: string;
  pleenkPaymentUrl?: string;
  createdAt: string;
  paidAt?: string;
}

export async function getProducts(): Promise<Product[]> {
  const response = await fetch(`${API_BASE_URL}/products`);
  if (!response.ok) throw new Error('Failed to fetch products');
  return response.json();
}

export async function createPayment(productId: number, quantity: number = 1): Promise<PaymentResponse> {
  const response = await fetch(`${API_BASE_URL}/payment/create`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ productId, quantity }),
  });
  if (!response.ok) throw new Error('Failed to create payment');
  return response.json();
}

export async function getOrder(orderId: number): Promise<Order> {
  const response = await fetch(`${API_BASE_URL}/payment/order/${orderId}`);
  if (!response.ok) throw new Error('Failed to fetch order');
  return response.json();
}