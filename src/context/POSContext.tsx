import React, { createContext, useContext, useState } from 'react';
import { ScreenId, TransitionType, User, Product, CartItem, Ticket, Customer, AccountEntry } from '../types';
import { initialUsers, initialProducts, initialTickets, initialCustomers, initialAccountsEntries } from '../data/mockData';

interface POSContextType {
  currentScreen: ScreenId;
  previousScreen: ScreenId | null;
  navigateTo: (screen: ScreenId, transition?: TransitionType) => void;

  currentUser: User;
  setCurrentUser: (user: User) => void;

  // Cart / Order
  cart: CartItem[];
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  updateCartItemPrice: (productId: string, price: number) => void;
  clearCart: () => void;

  // Checkout
  tenderedAmount: number;
  setTenderedAmount: (amount: number) => void;
  activeCustomer: Customer | null;
  setActiveCustomer: (customer: Customer | null) => void;
  selectedTable: string;
  setSelectedTable: (table: string) => void;
  ticketNote: string;
  setTicketNote: (note: string) => void;
  settleOrder: (paymentType?: string) => void;

  // Data Collections
  products: Product[];
  addProduct: (product: Product) => void;
  updateProduct: (product: Product) => void;

  users: User[];
  addUser: (user: User) => void;
  updateUser: (userId: string, updates: Partial<User>) => void;

  tickets: Ticket[];
  addTicket: (ticket: Ticket) => void;
  updateTicket: (ticketId: string, updates: Partial<Ticket>) => void;
  voidTicket: (ticketId: string, reason: string) => void;
  applyDiscount: (ticketId: string, discountPercent: number) => void;

  customers: Customer[];
  addCustomer: (customer: Customer) => void;

  accountsEntries: AccountEntry[];

  // Work Period
  workPeriodStarted: boolean;
  workPeriodNotes: string;
  workPeriodStartedBy: string | null;
  workPeriodStartedAt: string | null;
  workPeriodEndedAt: string | null;
  startWorkPeriod: (notes: string) => void;
  endWorkPeriod: () => void;

  // Feedback Toast
  toastMessage: string | null;
  showToast: (msg: string) => void;
}

const POSContext = createContext<POSContextType | undefined>(undefined);

export const POSProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentScreen, setCurrentScreen] = useState<ScreenId>('splash');
  const [screenStack, setScreenStack] = useState<ScreenId[]>(['splash']);
  const [currentUser, setCurrentUser] = useState<User>(initialUsers[3]); // Default Admin

  const [cart, setCart] = useState<CartItem[]>([
    {
      product: initialProducts.find(p => p.id === 'p1') || initialProducts[0],
      quantity: 50,
    },
    {
      product: initialProducts.find(p => p.id === 'p17') || initialProducts[16],
      quantity: 120,
    },
    {
      product: initialProducts.find(p => p.id === 'p18') || initialProducts[17],
      quantity: 45,
    },
  ]);

  const [tenderedAmount, setTenderedAmount] = useState<number>(300.00);
  const [activeCustomer, setActiveCustomer] = useState<Customer | null>(null);
  const [selectedTable, setSelectedTable] = useState<string>('Walk-In');
  const [ticketNote, setTicketNote] = useState<string>('New Order');

  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [users, setUsers] = useState<User[]>(initialUsers);
  const [tickets, setTickets] = useState<Ticket[]>(initialTickets);
  const [customers, setCustomers] = useState<Customer[]>(initialCustomers);
  const [accountsEntries] = useState<AccountEntry[]>(initialAccountsEntries);

  const [workPeriodStarted, setWorkPeriodStarted] = useState<boolean>(true);
  const [workPeriodNotes, setWorkPeriodNotes] = useState<string>('Morning shift. Drawer counted.');
  const [workPeriodStartedBy, setWorkPeriodStartedBy] = useState<string | null>('Admin');
  const [workPeriodStartedAt, setWorkPeriodStartedAt] = useState<string | null>(new Date().toISOString());
  const [workPeriodEndedAt, setWorkPeriodEndedAt] = useState<string | null>(null);

  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  const navigateTo = (screen: ScreenId, transition: TransitionType = 'push') => {
    const adminOnlyScreens: ScreenId[] = ['manage', 'dashboard', 'inventory', 'customers', 'sales'];
    const isAdminAccess = currentUser.role === 'Admin' || currentUser.role === 'Manager';

    if (adminOnlyScreens.includes(screen) && !isAdminAccess) {
      showToast('This screen is restricted to admin users.');
      return;
    }

    if (transition === 'push_back') {
      if (screenStack.length > 1) {
        const newStack = screenStack.slice(0, -1);
        const previousScreen = newStack[newStack.length - 1] ?? screen;
        setScreenStack(newStack);
        setCurrentScreen(previousScreen);
      } else {
        setCurrentScreen(screen);
      }
      return;
    }

    setScreenStack(prev => [...prev, screen]);
    setCurrentScreen(screen);
  };

  const previousScreen = screenStack.length > 1 ? screenStack[screenStack.length - 2] : null;

  const addToCart = (product: Product, quantity: number = 1) => {
    setCart(prevCart => {
      const existing = prevCart.find(item => item.product.id === product.id && !item.voided);
      if (existing) {
        return prevCart.map(item =>
          item.product.id === product.id && !item.voided
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prevCart, { product, quantity }];
    });
    showToast(`Added ${product.name} to ticket`);
  };

  const removeFromCart = (productId: string) => {
    setCart(prevCart => prevCart.filter(item => item.product.id !== productId));
  };

  const updateCartQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart(prevCart =>
      prevCart.map(item =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const updateCartItemPrice = (productId: string, price: number) => {
    setCart(prevCart =>
      prevCart.map(item =>
        item.product.id === productId ? { ...item, customPrice: price } : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const addProduct = (product: Product) => {
    setProducts(prev => [product, ...prev]);
    showToast(`Product "${product.name}" added to inventory`);
  };

  const updateProduct = (product: Product) => {
    setProducts(prev => prev.map(p => (p.id === product.id ? product : p)));
    showToast(`Updated product "${product.name}"`);
  };

  const addUser = (user: User) => {
    const exists = users.some(existing => existing.name.toLowerCase() === user.name.toLowerCase());
    if (exists) {
      showToast(`User "${user.name}" already exists.`);
      return;
    }
    setUsers(prev => [user, ...prev]);
    showToast(`User "${user.name}" registered successfully.`);
  };

  const updateUser = (userId: string, updates: Partial<User>) => {
    setUsers(prev => prev.map(user => (user.id === userId ? { ...user, ...updates } : user)));
  };

  const addTicket = (ticket: Ticket) => {
    setTickets(prev => [ticket, ...prev]);
  };

  const updateTicket = (ticketId: string, updates: Partial<Ticket>) => {
    setTickets(prev => prev.map(ticket => (ticket.id === ticketId ? { ...ticket, ...updates } : ticket)));
  };

  const voidTicket = (ticketId: string, reason: string) => {
    setTickets(prev =>
      prev.map(ticket =>
        ticket.id === ticketId
          ? { ...ticket, status: 'Void', note: reason || ticket.note, opCls: 'Closed', voidReason: reason || 'Admin voided receipt' }
          : ticket
      )
    );
    showToast('Receipt voided successfully.');
  };

  const applyDiscount = (ticketId: string, discountPercent: number) => {
    setTickets(prev =>
      prev.map(ticket => {
        if (ticket.id !== ticketId) return ticket;
        const updatedTotal = ticket.total * (1 - discountPercent / 100);
        return {
          ...ticket,
          total: Number(updatedTotal.toFixed(2)),
          discountPercent,
          note: `${ticket.note} • Approved ${discountPercent}% admin discount`,
        };
      })
    );
    showToast(`Approved ${discountPercent}% discount for the selected receipt.`);
  };

  const addCustomer = (customer: Customer) => {
    setCustomers(prev => [customer, ...prev]);
    showToast(`Customer "${customer.name}" added`);
  };

  const startWorkPeriod = (notes: string) => {
    const now = new Date().toISOString();
    setWorkPeriodStarted(true);
    setWorkPeriodNotes(notes);
    setWorkPeriodStartedBy(currentUser.name);
    setWorkPeriodStartedAt(now);
    setWorkPeriodEndedAt(null);
    showToast('Work period started successfully!');
  };

  const endWorkPeriod = () => {
    if (cart.some(item => !item.voided && item.quantity > 0)) {
      showToast('Clear the current POS ticket before ending work.');
      return;
    }

    setWorkPeriodStarted(false);
    setWorkPeriodNotes('');
    setWorkPeriodEndedAt(new Date().toISOString());
    setCurrentUser(initialUsers[3]);
    clearCart();
    setTenderedAmount(0);
    setActiveCustomer(null);
    setSelectedTable('Walk-In');
    setTicketNote('New Order');
    showToast('Work period ended. You have been logged out.');
    navigateTo('login_users', 'push');
  };

  const settleOrder = (paymentType: string = 'Cash') => {
    const total = cart.reduce(
      (sum, item) => sum + (item.voided ? 0 : (item.customPrice ?? item.product.price) * item.quantity),
      0
    );
    const newTicket: Ticket = {
      id: 't_' + Date.now(),
      number: '#TRX-' + Math.floor(1000 + Math.random() * 9000),
      date: new Date().toLocaleDateString('en-GB'),
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      status: 'Paid',
      user: currentUser.name,
      note: ticketNote || 'Quick checkout',
      total,
      type: 'Hardware Sale',
      opCls: 'Closed',
      paymentType: paymentType as any,
      customer: activeCustomer ? activeCustomer.name : 'Walk-in',
      table: selectedTable,
      items: cart.map(i => ({
        productName: i.product.name,
        qty: i.quantity,
        price: (i.customPrice ?? i.product.price) * i.quantity,
        voided: i.voided,
      })),
    };

    addTicket(newTicket);
    clearCart();
    setTenderedAmount(0);
    showToast(`Order settled! Invoice ${newTicket.number} generated.`);
    navigateTo('pos', 'push_back');
  };

  return (
    <POSContext.Provider
      value={{
        currentScreen,
        previousScreen,
        navigateTo,
        currentUser,
        setCurrentUser,
        cart,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        tenderedAmount,
        setTenderedAmount,
        activeCustomer,
        setActiveCustomer,
        selectedTable,
        setSelectedTable,
        ticketNote,
        setTicketNote,
        settleOrder,
        products,
        addProduct,
        updateProduct,
        users,
        addUser,
        updateUser,
        tickets,
        addTicket,
        updateTicket,
        voidTicket,
        applyDiscount,
        customers,
        addCustomer,
        accountsEntries,
        updateCartItemPrice,
        workPeriodStarted,
        workPeriodNotes,
        workPeriodStartedBy,
        workPeriodStartedAt,
        workPeriodEndedAt,
        startWorkPeriod,
        endWorkPeriod,
        toastMessage,
        showToast,
      }}
    >
      {children}
    </POSContext.Provider>
  );
};

export const usePOS = () => {
  const context = useContext(POSContext);
  if (!context) {
    throw new Error('usePOS must be used within a POSProvider');
  }
  return context;
};
