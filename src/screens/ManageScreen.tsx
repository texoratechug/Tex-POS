import React, { useMemo, useState } from 'react';
import { usePOS } from '../context/POSContext';
import { User } from '../types';

const TEXPOS_LOGO = 'https://lh3.googleusercontent.com/aida-public/AB6AXuCosi2gwQn-ljjD91KrFrfm4gTKzEgZKWVLnfj7bC_Kc889LatLbQo44h1OcWY5dt2TwTWKDPLGW0n5dq-w7XNh2EN9sT3vYaE1Pp-hEH0ONzDg_-QJ6dIRUaOSz-vgeJ9MZ6LZIBprux8eG_7mj4JvHaWeUlE3hBOMMERA67aCgpA7_7oZftJDWnKo2o8_6cnWMCdJHZELNdOwskFT96BRsAG9UuYP2yxqfngJuoTV6-ExL5Yme7L_JiP4RZLvSnstTw';

const roleOptions: User['role'][] = ['Cashier', 'Admin', 'Manager', 'Operator'];
const accentPalette = ['#8dd3c7', '#fdb462', '#bebada', '#fb8072', '#80b1d3', '#f2d57f'];

export const ManageScreen: React.FC = () => {
  const { currentUser, navigateTo, showToast, users, addUser, updateUser, tickets, voidTicket, applyDiscount, products } = usePOS();
  const [userForm, setUserForm] = useState({ name: '', role: 'Cashier' as User['role'], pin: '', initial: '' });
  const [discountPercent, setDiscountPercent] = useState<number>(10);
  const [selectedReceiptId, setSelectedReceiptId] = useState<string | null>(null);
  const [pinDrafts, setPinDrafts] = useState<Record<string, string>>({});
  const [pendingPinChange, setPendingPinChange] = useState<{ userId: string; userName: string; nextPin: string } | null>(null);
  const [activeAdminPanel, setActiveAdminPanel] = useState<'dashboard' | 'users' | 'receipts'>('dashboard');

  const isAdminAccess = currentUser.role === 'Admin' || currentUser.role === 'Manager';
  const activeReceipts = useMemo(() => tickets.filter(ticket => ticket.status !== 'Void'), [tickets]);

  const selectedReceipt = useMemo(
    () => activeReceipts.find(ticket => ticket.id === selectedReceiptId) ?? activeReceipts[0] ?? null,
    [activeReceipts, selectedReceiptId]
  );

  const profitSummary = useMemo(() => {
    const productCostMap = new Map(products.map(product => [product.name, product.cost ?? product.price]));
    let revenue = 0;
    let cost = 0;
    let voided = 0;

    tickets.forEach(ticket => {
      if (ticket.status === 'Void') {
        voided += 1;
        return;
      }

      revenue += ticket.total;
      ticket.items.forEach(item => {
        const itemCost = productCostMap.get(item.productName) ?? 0;
        cost += (itemCost * item.qty) || 0;
      });
    });

    const grossProfit = revenue - cost;
    return {
      revenue,
      cost,
      grossProfit,
      margin: revenue ? (grossProfit / revenue) * 100 : 0,
      voided,
      transactions: tickets.filter(ticket => ticket.status !== 'Void').length,
    };
  }, [products, tickets]);

  const handleRegisterUser = () => {
    const trimmedName = userForm.name.trim();
    const pin = userForm.pin.trim();
    const initial = (userForm.initial || trimmedName.charAt(0) || 'U').slice(0, 1).toUpperCase();

    if (!trimmedName || pin.length < 4) {
      showToast('Add a full name and 4-digit PIN to register a user.');
      return;
    }

    const newUser: User = {
      id: `u_${Date.now()}`,
      name: trimmedName,
      role: userForm.role,
      pin,
      initial,
      color: accentPalette[users.length % accentPalette.length],
    };

    addUser(newUser);
    setUserForm({ name: '', role: 'Cashier', pin: '', initial: '' });
  };

  const handleVoidReceipt = (ticketId: string) => {
    const ticket = tickets.find(item => item.id === ticketId);
    if (!ticket) return;

    voidTicket(ticketId, 'Void approved by admin');
    setSelectedReceiptId(ticketId === selectedReceiptId ? null : selectedReceiptId);
    showToast(`Receipt ${ticket.number} has been voided.`);
  };

  const handleApproveDiscount = () => {
    if (!selectedReceipt) {
      showToast('Select a receipt before approving a discount.');
      return;
    }

    applyDiscount(selectedReceipt.id, discountPercent);
  };

  const handleUpdatePin = (userId: string) => {
    const nextPin = (pinDrafts[userId] ?? '').replace(/\D/g, '').slice(0, 4);

    if (nextPin.length !== 4) {
      showToast('PIN must be exactly 4 digits.');
      return;
    }

    const user = users.find(item => item.id === userId);
    if (!user) return;

    setPendingPinChange({ userId, userName: user.name, nextPin });
  };

  const confirmPinUpdate = () => {
    if (!pendingPinChange) return;

    updateUser(pendingPinChange.userId, { pin: pendingPinChange.nextPin });
    setPinDrafts(prev => ({ ...prev, [pendingPinChange.userId]: pendingPinChange.nextPin }));
    showToast(`PIN updated for ${pendingPinChange.userName}.`);
    setPendingPinChange(null);
  };

  if (!isAdminAccess) {
    return (
      <div className="bg-background text-on-background font-body-md min-h-screen flex flex-col items-center justify-center p-margin">
        <div className="w-full max-w-xl rounded-2xl border-2 border-warning bg-surface-container-lowest p-8 text-center shadow-lg">
          <span className="material-symbols-outlined text-6xl text-warning mb-4">shield</span>
          <h1 className="font-display-lg text-display-lg text-primary font-black tracking-tight">Admin Access Restricted</h1>
          <p className="mt-4 font-body-lg text-body-lg text-on-surface-variant">
            This command center is reserved for administrator-level users. Switch to an admin account to manage staff, discounts, and business profitability.
          </p>
          <button
            onClick={() => navigateTo('main_menu', 'push_back')}
            className="mt-6 rounded-lg border border-primary/30 bg-primary-container px-6 py-3 font-label-lg text-label-lg text-on-primary-container"
          >
            Return to Main Menu
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-background text-on-background min-h-screen flex flex-col select-none">
      <header className="bg-surface-container-lowest text-on-surface border-b-2 border-outline flex flex-wrap items-center justify-between gap-3 px-margin py-4 min-h-[84px] w-full fixed top-0 left-0 z-40 shrink-0">
        <div className="flex items-center gap-4 -mt-1">
          <img alt="TEXPOS Logo" src={TEXPOS_LOGO} className="h-16 md:h-20 w-auto" />
          <div>
            <p className="font-label-lg text-label-lg uppercase tracking-[0.32em] text-on-surface-variant font-semibold">TEXPOS</p>
            <div className="font-display-lg text-display-lg font-black text-primary tracking-tight">Admin Panel</div>
            <div className="font-body-md text-body-md text-on-surface mt-1 font-semibold">
              Signed in as {currentUser.name} • {currentUser.role}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3 flex-wrap">
          <button
            onClick={() => navigateTo('main_menu', 'push_back')}
            className="inline-flex items-center gap-2 rounded-lg border border-outline-variant bg-surface-container-lowest px-3 py-2 text-on-surface font-semibold hover:bg-surface-container-high transition-all shadow-sm"
          >
            <span className="material-symbols-outlined text-[18px]">arrow_back</span>
            <span className="font-label-lg text-label-lg">Back</span>
          </button>
          <button
            onClick={() => navigateTo('main_menu', 'push_back')}
            className="inline-flex items-center gap-2 rounded-lg border border-primary/30 bg-primary-container px-3 py-2 text-on-primary-container font-semibold hover:opacity-90 transition-all shadow-sm"
          >
            <span className="material-symbols-outlined text-[18px]">home</span>
            <span className="font-label-lg text-label-lg">Main Menu</span>
          </button>
        </div>
      </header>

      <main className="screen-header-offset flex-1 p-margin md:p-8 max-w-7xl mx-auto w-full space-y-6">
        <section className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-surface-container-lowest border-2 border-outline-variant rounded-DEFAULT p-4">
            <p className="font-label-md text-label-md text-on-surface-variant uppercase">Gross Sales</p>
            <p className="mt-2 font-display-md text-display-md text-primary font-black">${profitSummary.revenue.toFixed(2)}</p>
          </div>
          <div className="bg-surface-container-lowest border-2 border-outline-variant rounded-DEFAULT p-4">
            <p className="font-label-md text-label-md text-on-surface-variant uppercase">Cost of Goods</p>
            <p className="mt-2 font-display-md text-display-md text-secondary font-black">${profitSummary.cost.toFixed(2)}</p>
          </div>
          <div className="bg-surface-container-lowest border-2 border-outline-variant rounded-DEFAULT p-4">
            <p className="font-label-md text-label-md text-on-surface-variant uppercase">Net Profit</p>
            <p className="mt-2 font-display-md text-display-md text-success font-black">${profitSummary.grossProfit.toFixed(2)}</p>
          </div>
          <div className="bg-surface-container-lowest border-2 border-outline-variant rounded-DEFAULT p-4">
            <p className="font-label-md text-label-md text-on-surface-variant uppercase">Margin</p>
            <p className="mt-2 font-display-md text-display-md text-warning font-black">{profitSummary.margin.toFixed(1)}%</p>
          </div>
        </section>

        <section className="rounded-DEFAULT border-2 border-outline-variant bg-surface-container-lowest p-4">
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => setActiveAdminPanel('dashboard')}
              className={`rounded-lg border px-4 py-2 font-label-lg text-label-lg ${activeAdminPanel === 'dashboard' ? 'border-primary/30 bg-primary-container text-on-primary-container' : 'border-outline-variant bg-surface text-on-surface'}`}
            >
              Business Overview
            </button>
            <button
              onClick={() => setActiveAdminPanel('users')}
              className={`rounded-lg border px-4 py-2 font-label-lg text-label-lg ${activeAdminPanel === 'users' ? 'border-primary/30 bg-primary-container text-on-primary-container' : 'border-outline-variant bg-surface text-on-surface'}`}
            >
              Add New Users
            </button>
            <button
              onClick={() => setActiveAdminPanel('receipts')}
              className={`rounded-lg border px-4 py-2 font-label-lg text-label-lg ${activeAdminPanel === 'receipts' ? 'border-primary/30 bg-primary-container text-on-primary-container' : 'border-outline-variant bg-surface text-on-surface'}`}
            >
              Receipts
            </button>
          </div>
        </section>

        {activeAdminPanel === 'dashboard' && (
          <section className="bg-surface-container-lowest border-2 border-outline-variant rounded-DEFAULT p-5">
            <div className="flex items-center justify-between gap-3 mb-5">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-primary text-4xl">payments</span>
                <h2 className="font-headline-md text-headline-md font-bold">Business Overview</h2>
              </div>
              <div className="rounded-full border border-outline-variant bg-surface px-3 py-1 font-label-md text-label-md text-on-surface-variant">
                {profitSummary.transactions} transactions
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-lg border border-outline-variant bg-surface p-4">
                <p className="font-label-md text-label-md text-on-surface-variant">Voids</p>
                <p className="mt-2 font-display-md text-display-md text-error font-black">{profitSummary.voided}</p>
              </div>
              <div className="rounded-lg border border-outline-variant bg-surface p-4">
                <p className="font-label-md text-label-md text-on-surface-variant">Cashiers</p>
                <p className="mt-2 font-display-md text-display-md text-on-surface font-black">{users.filter(user => user.role === 'Cashier').length}</p>
              </div>
              <div className="rounded-lg border border-outline-variant bg-surface p-4">
                <p className="font-label-md text-label-md text-on-surface-variant">Admins</p>
                <p className="mt-2 font-display-md text-display-md text-on-surface font-black">{users.filter(user => user.role === 'Admin' || user.role === 'Manager').length}</p>
              </div>
              <div className="rounded-lg border border-outline-variant bg-surface p-4">
                <p className="font-label-md text-label-md text-on-surface-variant">Staff</p>
                <p className="mt-2 font-display-md text-display-md text-on-surface font-black">{users.length}</p>
              </div>
            </div>
          </section>
        )}

        {activeAdminPanel === 'users' && (
          <section className="grid grid-cols-1 xl:grid-cols-[1.1fr_1.3fr] gap-6">
            <div className="bg-surface-container-lowest border-2 border-outline-variant rounded-DEFAULT p-5">
              <div className="flex items-center gap-3 mb-5">
                <span className="material-symbols-outlined text-primary text-4xl">person_add</span>
                <h2 className="font-headline-md text-headline-md font-bold">Register New User</h2>
              </div>

              <div className="space-y-4">
                <label className="block">
                  <span className="mb-2 block font-label-lg text-label-lg text-on-surface-variant">Full name</span>
                  <input
                    value={userForm.name}
                    onChange={e => setUserForm({ ...userForm, name: e.target.value })}
                    className="w-full rounded-lg border-2 border-outline-variant bg-surface px-3 py-3 font-body-md text-body-md text-on-surface focus:border-primary"
                    placeholder="e.g. Gift Moyo"
                  />
                </label>

                <div className="grid grid-cols-2 gap-3">
                  <label className="block">
                    <span className="mb-2 block font-label-lg text-label-lg text-on-surface-variant">Role</span>
                    <select
                      value={userForm.role}
                      onChange={e => setUserForm({ ...userForm, role: e.target.value as User['role'] })}
                      className="w-full rounded-lg border-2 border-outline-variant bg-surface px-3 py-3 font-body-md text-body-md text-on-surface focus:border-primary"
                    >
                      {roleOptions.map(role => (
                        <option key={role} value={role}>{role}</option>
                      ))}
                    </select>
                  </label>

                  <label className="block">
                    <span className="mb-2 block font-label-lg text-label-lg text-on-surface-variant">PIN</span>
                    <input
                      value={userForm.pin}
                      maxLength={4}
                      onChange={e => setUserForm({ ...userForm, pin: e.target.value.replace(/\D/g, '').slice(0, 4) })}
                      className="w-full rounded-lg border-2 border-outline-variant bg-surface px-3 py-3 font-body-md text-body-md text-on-surface focus:border-primary"
                      placeholder="1234"
                    />
                  </label>
                </div>

                <label className="block">
                  <span className="mb-2 block font-label-lg text-label-lg text-on-surface-variant">Initial</span>
                  <input
                    value={userForm.initial}
                    maxLength={1}
                    onChange={e => setUserForm({ ...userForm, initial: e.target.value.toUpperCase().slice(0, 1) })}
                    className="w-full rounded-lg border-2 border-outline-variant bg-surface px-3 py-3 font-body-md text-body-md text-on-surface focus:border-primary"
                    placeholder="G"
                  />
                </label>

                <button
                  onClick={handleRegisterUser}
                  className="w-full rounded-lg border border-primary/30 bg-primary-container px-4 py-3 font-label-lg text-label-lg text-on-primary-container hover:opacity-90"
                >
                  Save User
                </button>
              </div>
            </div>

            <div className="bg-surface-container-lowest border-2 border-outline-variant rounded-DEFAULT p-5">
              <div className="flex justify-between items-center mb-3">
                <span className="font-label-lg text-label-lg text-on-surface-variant">Active Staff</span>
                <span className="font-label-md text-label-md text-on-surface-variant">{users.length} users</span>
              </div>
              <div className="space-y-2">
                {users.map(user => {
                  const draftPin = pinDrafts[user.id] ?? user.pin;
                  const isCashier = user.role === 'Cashier';

                  return (
                    <div
                      key={user.id}
                      className="flex flex-col gap-2 rounded-md border border-outline-variant bg-surface-container-high px-3 py-2 sm:flex-row sm:items-center sm:justify-between"
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className="flex h-9 w-9 items-center justify-center rounded-full text-sm font-black text-black"
                          style={{ backgroundColor: user.color }}
                        >
                          {user.initial}
                        </div>
                        <div>
                          <p className="font-body-md text-body-md font-bold">{user.name}</p>
                          <p className="font-label-md text-label-md text-on-surface-variant">{user.role}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <input
                          value={draftPin}
                          maxLength={4}
                          onChange={e => {
                            if (isCashier) {
                              setPinDrafts(prev => ({
                                ...prev,
                                [user.id]: e.target.value.replace(/\D/g, '').slice(0, 4),
                              }));
                            }
                          }}
                          disabled={!isCashier}
                          className="w-20 rounded-md border border-outline-variant bg-surface px-2 py-1 font-label-lg text-label-lg text-on-surface disabled:opacity-60"
                          aria-label={`Edit ${user.name} PIN`}
                        />
                        <button
                          onClick={() => handleUpdatePin(user.id)}
                          disabled={!isCashier}
                          className="rounded border border-primary/30 bg-primary-container px-2 py-1 font-label-md text-label-md text-on-primary-container disabled:opacity-50"
                        >
                          Save PIN
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        )}

        {activeAdminPanel === 'receipts' && (
          <section className="bg-surface-container-lowest border-2 border-outline-variant rounded-DEFAULT p-5">
            <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-4 mb-5">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-primary text-4xl">receipt</span>
                <h2 className="font-headline-md text-headline-md font-bold">Receipt Control</h2>
              </div>

              <div className="flex items-center gap-3 flex-wrap">
                <label className="font-label-lg text-label-lg text-on-surface-variant">Discount</label>
                <select
                  value={discountPercent}
                  onChange={e => setDiscountPercent(Number(e.target.value))}
                  className="rounded-lg border-2 border-outline-variant bg-surface px-3 py-2 font-body-md text-body-md text-on-surface focus:border-primary"
                >
                  <option value={5}>5%</option>
                  <option value={10}>10%</option>
                  <option value={15}>15%</option>
                  <option value={20}>20%</option>
                </select>
                <button
                  onClick={handleApproveDiscount}
                  className="rounded-lg border border-primary/30 bg-primary-container px-4 py-2 font-label-lg text-label-lg text-on-primary-container"
                  disabled={!selectedReceipt}
                >
                  Approve Discount
                </button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="min-w-full text-left border-collapse">
                <thead>
                  <tr className="bg-surface-variant border-b-2 border-outline-variant">
                    <th className="p-3 font-label-lg text-label-lg uppercase">Receipt</th>
                    <th className="p-3 font-label-lg text-label-lg uppercase">Cashier</th>
                    <th className="p-3 font-label-lg text-label-lg uppercase">Total</th>
                    <th className="p-3 font-label-lg text-label-lg uppercase">Status</th>
                    <th className="p-3 font-label-lg text-label-lg uppercase">Invoice</th>
                    <th className="p-3 font-label-lg text-label-lg uppercase text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {activeReceipts.map(ticket => (
                    <tr
                      key={ticket.id}
                      className={`border-b border-outline-variant/30 ${selectedReceipt?.id === ticket.id ? 'bg-primary-container/10' : 'bg-transparent'}`}
                    >
                      <td className="p-3 font-body-md text-body-md">{ticket.number}</td>
                      <td className="p-3 font-body-md text-body-md">{ticket.user}</td>
                      <td className="p-3 font-body-md text-body-md font-bold">${ticket.total.toFixed(2)}</td>
                      <td className="p-3">
                        <span className="rounded-full border border-outline-variant bg-surface px-2 py-1 font-label-md text-label-md text-on-surface-variant">
                          {ticket.status}
                        </span>
                      </td>
                      <td className="p-3 font-body-md text-body-md">{ticket.note}</td>
                      <td className="p-3 text-right">
                        <div className="flex justify-end gap-2">
                          <button
                            onClick={() => setSelectedReceiptId(ticket.id)}
                            className="rounded border border-outline-variant bg-surface px-2 py-1 font-label-md text-label-md text-on-surface"
                          >
                            Select
                          </button>
                          <button
                            onClick={() => handleVoidReceipt(ticket.id)}
                            className="rounded border border-error/30 bg-error-container px-2 py-1 font-label-md text-label-md text-error"
                          >
                            Void
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {pendingPinChange && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 p-4">
            <div className="w-full max-w-md rounded-2xl border-2 border-outline-variant bg-surface-container-lowest p-6 shadow-2xl">
              <div className="flex items-center gap-3 mb-4">
                <span className="material-symbols-outlined text-warning text-4xl">warning</span>
                <h3 className="font-headline-md text-headline-md font-bold">Confirm PIN Change</h3>
              </div>

              <p className="font-body-lg text-body-lg text-on-surface-variant">
                Change the PIN for <span className="font-bold text-on-surface">{pendingPinChange.userName}</span> to <span className="font-black text-primary">{pendingPinChange.nextPin}</span>?
              </p>

              <div className="mt-6 flex justify-end gap-3">
                <button
                  onClick={() => setPendingPinChange(null)}
                  className="rounded-lg border border-outline-variant bg-surface px-4 py-2 font-label-lg text-label-lg text-on-surface"
                >
                  Cancel
                </button>
                <button
                  onClick={confirmPinUpdate}
                  className="rounded-lg border border-primary/30 bg-primary-container px-4 py-2 font-label-lg text-label-lg text-on-primary-container"
                >
                  Confirm Update
                </button>
              </div>
            </div>
          </div>
        )}

      </main>
    </div>
  );
};
