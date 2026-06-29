export interface User {
  id: number;
  name: string;
  email: string;
  token?: string;
}

export interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  image: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Order {
  id: number;
  user: User;
  products: {
    productId: number;
    title: string;
    price: number;
    image: string;
    quantity: number;
  }[];
  totalAmount: number;
  createdAt: string;
}
