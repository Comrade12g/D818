import { Timestamp } from 'firebase/firestore';

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'user';
  phone?: string;
  address?: string;
}

export interface Product {
  id: string;
  name: string;
  category: 'Medicines' | 'Vitamins & Supplements' | 'Baby Care' | 'Personal Care' | 'Medical Devices';
  price: number;
  description: string;
  prescription_required: boolean;
  image: string;
  stock: number;
}

export interface OrderItem {
  productId: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
  prescription_required: boolean;
}

export interface Order {
  id: string;
  user_id: string;
  products: OrderItem[];
  total_price: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  delivery_address: string;
  payment_method: 'Mobile Money' | 'Card' | 'Pay on delivery';
  payment_status?: string;
  payment_reference?: string;
  prescription_url?: string;
  prescription_status?: 'pending' | 'approved' | 'rejected' | 'not_required';
  createdAt: Timestamp;
}

export interface Prescription {
  id: string;
  user_id: string;
  image_url: string;
  status: 'pending' | 'approved' | 'rejected';
  order_id?: string;
  createdAt: Timestamp;
}

export interface Delivery {
  id: string;
  order_id: string;
  rider: string;
  status: 'assigned' | 'picked_up' | 'on_the_way' | 'delivered' | 'failed';
  updatedAt: Timestamp;
}
