import { User, Product, Ticket, Customer, AccountEntry } from '../types';

export const initialUsers: User[] = [
  { id: '1', name: 'Sarah', role: 'Cashier', pin: '1234', initial: 'S', color: '#b8c4ff' },
  { id: '2', name: 'John', role: 'Cashier', pin: '0000', initial: 'J', color: '#b8c4fd' },
  { id: '3', name: 'Manager', role: 'Admin', pin: '9999', initial: 'M', color: '#7bfabc' },
  { id: '4', name: 'Admin', role: 'Operator', pin: '1111', initial: 'A', color: '#dde1ff' },
];

export const initialProducts: Product[] = [
  { id: 'p1', name: 'Cement 50kg (Portland)', sku: 'BUI-CEM-50', category: 'Cement', price: 9.00, cost: 6.50, stock: 2, status: 'Critical' },
  { id: 'p2', name: 'Cement 50kg (Masonry)', sku: 'BUI-CEM-MAS', category: 'Cement', price: 8.50, cost: 6.00, stock: 45, status: 'In Stock' },
  { id: 'p3', name: 'White Cement 25kg', sku: 'BUI-CEM-WHT', category: 'Cement', price: 12.00, cost: 9.00, stock: 15, status: 'In Stock' },
  { id: 'p4', name: 'Concrete Mix 30kg', sku: 'BUI-MIX-CON', category: 'Cement', price: 6.50, cost: 4.50, stock: 88, status: 'In Stock' },
  { id: 'p5', name: 'Mortar Mix 30kg', sku: 'BUI-MIX-MOR', category: 'Cement', price: 6.00, cost: 4.00, stock: 34, status: 'In Stock' },
  { id: 'p6', name: 'Fast Set Concrete 20kg', sku: 'BUI-CON-FST', category: 'Cement', price: 8.00, cost: 5.50, stock: 12, status: 'Low Stock' },
  { id: 'p7', name: 'Tile Adhesive 20kg', sku: 'BUI-TL-ADH', category: 'Cement', price: 15.00, cost: 11.00, stock: 20, status: 'In Stock' },
  { id: 'p8', name: 'Grout White 10kg', sku: 'BUI-GRT-WHT', category: 'Cement', price: 18.00, cost: 13.00, stock: 25, status: 'In Stock' },
  { id: 'p9', name: 'Dulux Trade Paint White 5L', sku: 'PNT-WHT-5L', category: 'Paint', price: 45.00, cost: 32.00, stock: 4, status: 'Low Stock' },
  { id: 'p10', name: 'Galvanized Nails 50mm (Box)', sku: 'FAS-GAL-50', category: 'Fasteners', price: 12.50, cost: 8.00, stock: 12, status: 'Reorder' },
  { id: 'p11', name: 'Plywood Sheet 18mm', sku: 'TIM-PLY-18', category: 'Timber', price: 32.00, cost: 22.00, stock: 8, status: 'Reorder' },
  { id: 'p12', name: 'Heavy Duty Galvanized Nails 2"', sku: 'FAS-HDN-02', category: 'Fasteners', price: 4.99, cost: 2.50, stock: 240, status: 'In Stock' },
  { id: 'p13', name: 'Makita 18V Cordless Drill', sku: 'TUL-MAK-18V', category: 'Tools', price: 129.99, cost: 95.00, stock: 18, status: 'In Stock' },
  { id: 'p14', name: 'SikaFlex Construction Sealant', sku: 'BUI-SIK-01', category: 'Plumbing', price: 8.50, cost: 5.00, stock: 65, status: 'In Stock' },
  { id: 'p15', name: 'Safety Goggles', sku: 'SAF-GOG-01', category: 'Safety', price: 5.99, cost: 2.80, stock: 30, status: 'In Stock' },
  { id: 'p16', name: '3M N95 Respirator Masks (10pk)', sku: 'SAF-3M-N95', category: 'Safety', price: 22.50, cost: 14.00, stock: 40, status: 'In Stock' },
  { id: 'p17', name: 'Timber 2x4 Treated', sku: 'TIM-2X4-TRT', category: 'Timber', price: 8.50, cost: 5.20, stock: 150, status: 'In Stock' },
  { id: 'p18', name: 'Iron Sheets G28 3m', sku: 'ROO-IRN-G28', category: 'Roofing', price: 18.00, cost: 12.00, stock: 90, status: 'In Stock' },
  { id: 'p19', name: 'Premium Widget Pro', sku: 'WDG-882-PR', category: 'Electronics', price: 89.99, cost: 45.00, stock: 142, status: 'In Stock' },
  { id: 'p20', name: 'Titanium Bolt Pack', sku: 'HDW-TB-50', category: 'Hardware', price: 24.99, cost: 8.50, stock: 12, status: 'Low Stock' },
  { id: 'p21', name: 'USB-C Power Cable', sku: 'ACC-USBC-2M', category: 'Accessories', price: 12.99, cost: 3.20, stock: 0, status: 'Out of Stock' },
];

export const initialTickets: Ticket[] = [
  {
    id: 't1',
    number: '#TRX-8924',
    date: '07/08/2026',
    time: '14:32',
    status: 'Paid',
    user: 'Admin',
    note: 'Counter sale',
    total: 450.00,
    type: 'Hardware Sale',
    opCls: 'Open',
    paymentType: 'Card',
    customer: 'Walk-in',
    items: [
      { productName: 'Cement 50kg (Portland)', qty: 50, price: 450.00 }
    ]
  },
  {
    id: 't2',
    number: '#TRX-8923',
    date: '07/08/2026',
    time: '14:15',
    status: 'Paid',
    user: 'Sarah',
    note: 'Standard sale',
    total: 25.50,
    type: 'Hardware Sale',
    opCls: 'Open',
    paymentType: 'Cash',
    customer: 'Walk-in',
    items: [
      { productName: 'Titanium Bolt Pack', qty: 1, price: 24.99 }
    ]
  },
  {
    id: 't3',
    number: '#TRX-8922',
    date: '07/08/2026',
    time: '13:58',
    status: 'Paid',
    user: 'John',
    note: 'Mobile checkout',
    total: 128.00,
    type: 'Hardware Sale',
    opCls: 'Open',
    paymentType: 'MoMo',
    customer: 'Walk-in',
    items: [
      { productName: '3M N95 Respirator Masks (10pk)', qty: 4, price: 90.00 },
      { productName: 'Plywood Sheet 18mm', qty: 1, price: 32.00 }
    ]
  },
  {
    id: 't4',
    number: '#TRX-8921',
    date: '07/08/2026',
    time: '13:40',
    status: 'Paid',
    user: 'Manager',
    note: 'Contractor account charge',
    total: 1250.00,
    type: 'Contractor Bulk',
    opCls: 'Open',
    paymentType: 'Credit Acc',
    customer: 'Apex Construction',
    table: 'Bay 3',
    items: [
      { productName: 'Timber 2x4 Treated', qty: 120, price: 1020.00 },
      { productName: 'Iron Sheets G28 3m', qty: 12, price: 216.00 }
    ]
  },
  {
    id: 't5',
    number: '#SALE-8904',
    date: '07/08/2026',
    time: '14:32',
    status: 'Paid',
    user: 'Admin',
    note: 'Paid via Terminal 1',
    total: 1450.00,
    type: 'Hardware Sale',
    opCls: 'Closed',
    customer: 'Apex Construction',
    items: [
      { productName: 'Makita 18V Cordless Drill', qty: 10, price: 1299.90 },
      { productName: 'Galvanized Nails 50mm (Box)', qty: 12, price: 150.00 }
    ]
  },
  {
    id: 't6',
    number: '#SALE-8903',
    date: '07/08/2026',
    time: '13:15',
    status: 'Pending',
    user: 'John',
    note: 'Awaiting pickup',
    total: 345.50,
    type: 'Hardware Sale',
    opCls: 'Open',
    customer: 'John Smith',
    items: [
      { productName: 'Dulux Trade Paint White 5L', qty: 5, price: 225.00 },
      { productName: 'SikaFlex Construction Sealant', qty: 14, price: 119.00 }
    ]
  },
  {
    id: 't7',
    number: '#SALE-8902',
    date: '07/08/2026',
    time: '11:40',
    status: 'Paid',
    user: 'Manager',
    note: 'Full payment',
    total: 2890.75,
    type: 'Bulk Order',
    opCls: 'Closed',
    customer: 'Metro Plumbers Union',
    items: [
      { productName: 'Iron Sheets G28 3m', qty: 150, price: 2700.00 },
      { productName: 'Fast Set Concrete 20kg', qty: 20, price: 160.00 }
    ]
  },
  {
    id: 't8',
    number: '#SALE-8901',
    date: '07/08/2026',
    time: '10:22',
    status: 'Void',
    user: 'Sarah',
    note: 'Cancelled by customer',
    total: 120.00,
    type: 'Hardware Sale',
    opCls: 'Closed',
    customer: 'Walk-in',
    items: [
      { productName: 'Safety Goggles', qty: 20, price: 119.80, voided: true }
    ]
  },
  {
    id: 't9',
    number: '#SALE-8900',
    date: '07/08/2026',
    time: '09:15',
    status: 'Paid',
    user: 'Admin',
    note: 'Morning opener',
    total: 55.20,
    type: 'Hardware Sale',
    opCls: 'Closed',
    customer: 'Walk-in',
    items: [
      { productName: 'Concrete Mix 30kg', qty: 8, price: 52.00 }
    ]
  }
];

export const initialCustomers: Customer[] = [
  { id: 'c1', name: 'Apex Construction', phone: '(555) 019-2834', balance: 4520.00, lastVisit: 'Today', email: 'billing@apexconst.com', address: '104 Industrial Pkwy, Bldg B', totalOrders: 42 },
  { id: 'c2', name: 'BuildRite Corp', phone: '(555) 827-1038', balance: 0.00, lastVisit: 'Yesterday', email: 'orders@buildrite.org', address: '88 Commerce St', totalOrders: 19 },
  { id: 'c3', name: 'Smith, John (Acct)', phone: '(555) 231-9940', balance: 125.50, lastVisit: 'Oct 12', email: 'jsmith.builder@gmail.com', address: '12 Maple Ave', totalOrders: 8 },
  { id: 'c4', name: 'Valley Landscaping', phone: '(555) 443-7721', balance: 0.00, lastVisit: 'Oct 10', email: 'info@valleylandscape.net', address: '405 River Rd', totalOrders: 15 },
  { id: 'c5', name: 'Metro Plumbers Union', phone: '(555) 990-1122', balance: 8940.25, lastVisit: 'Oct 05', email: 'accounts@metroplumbing.org', address: '900 Metro Blvd', totalOrders: 64 },
];

export const initialAccountsEntries: AccountEntry[] = [
  { id: 'a1', name: 'Sales', debit: null, credit: 214.84, balance: -214.84 },
  { id: 'a2', name: 'Receivables', debit: 214.84, credit: 214.84, balance: null },
  { id: 'a3', name: 'Discount', debit: null, credit: null, balance: null },
  { id: 'a4', name: 'Rounding', debit: null, credit: null, balance: null },
  { id: 'a5', name: 'Cash', debit: 115.09, credit: null, balance: 115.09 },
  { id: 'a6', name: 'Credit Card', debit: 99.75, credit: null, balance: 99.75 },
  { id: 'a7', name: 'Voucher', debit: null, credit: null, balance: null },
];
