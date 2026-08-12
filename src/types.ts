export type ScreenId =
  | 'splash'
  | 'welcome'
  | 'login_users'
  | 'pin_login'
  | 'main_menu'
  | 'dashboard'
  | 'reports'
  | 'tickets'
  | 'checkout'
  | 'accounts'
  | 'start_work'
  | 'pos'
  | 'manage'
  | 'inventory'
  | 'customers'
  | 'sales';

export type TransitionType = 'push' | 'push_back' | 'none';

export interface User {
  id: string;
  name: string;
  role: 'Cashier' | 'Admin' | 'Manager' | 'Operator';
  pin: string;
  initial: string;
  color: string;
}

export interface Product {
  id: string;
  name: string;
  sku: string;
  category: string;
  price: number;
  cost?: number;
  stock: number;
  unit?: string;
  status: 'In Stock' | 'Low Stock' | 'Out of Stock' | 'Critical' | 'Reorder';
}

export interface CartItem {
  product: Product;
  quantity: number;
  customPrice?: number;
  voided?: boolean;
}

export interface Ticket {
  id: string;
  number: string;
  date: string;
  time: string;
  status: 'Open' | 'Closed' | 'Paid' | 'Pending' | 'Void';
  user: string;
  note: string;
  total: number;
  customer?: string;
  table?: string;
  items: { productName: string; qty: number; price: number; voided?: boolean }[];
  type: string;
  opCls: string;
  paymentType?: 'Cash' | 'Card' | 'MoMo' | 'Credit Acc';
  discountPercent?: number;
  voidReason?: string;
}

export interface Customer {
  id: string;
  name: string;
  phone: string;
  balance: number;
  lastVisit: string;
  email?: string;
  address?: string;
  totalOrders?: number;
  totalSpent?: number;
  type?: 'Contractor' | 'Retail' | 'Wholesale';
}

export interface AccountEntry {
  id: string;
  name: string;
  debit: number | null;
  credit: number | null;
  balance: number | null;
  isTotal?: boolean;
}

export type ReportType =
  | 'Work Period Report'
  | 'Item Sales Report'
  | 'Cash Transactions Report'
  | 'Inventory Transaction Report'
  | 'Inventory Report'
  | 'Cost Report';
