import React, { useState } from 'react';
import { BrandHeader } from '../components/BrandHeader';
import { usePOS } from '../context/POSContext';
import { Customer } from '../types';

export const CustomersScreen: React.FC = () => {
  const { navigateTo, customers, addCustomer, showToast } = usePOS();
  const [search, setSearch] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);

  const [newName, setNewName] = useState('');
  const [newPhone, setNewPhone] = useState('');
  const [newType, setNewType] = useState('Contractor');

  const filtered = customers.filter(
    c =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.phone.includes(search)
  );

  const handleCreateCustomer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName) return;
    const newC: Customer = {
      id: 'c_' + Date.now(),
      name: newName,
      phone: newPhone || '555-0100',
      balance: 0,
      totalSpent: 0,
      lastVisit: 'Today',
      type: newType as any,
    };
    addCustomer(newC);
    setShowAddModal(false);
    setNewName('');
    setNewPhone('');
  };

  return (
    <div className="bg-background text-on-background min-h-screen flex flex-col font-body-md select-none">
      {/* TopAppBar */}
      <header className="bg-surface-container-lowest text-on-surface border-b-2 border-outline flex justify-between items-center px-margin py-4 min-h-[84px] w-full z-50 fixed top-0 left-0">
        <BrandHeader title="Customers" subtitle="Customer accounts and balances" compact className="flex-1" actions={
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigateTo('dashboard', 'push_back')}
              className="inline-flex items-center gap-2 rounded-lg border border-outline-variant bg-surface-container-lowest px-3 py-2 text-on-surface transition hover:bg-surface-container-high"
            >
              <span className="material-symbols-outlined text-[18px]">arrow_back</span>
              <span className="font-label-lg text-label-lg">Back</span>
            </button>
            <button
              onClick={() => navigateTo('main_menu', 'push_back')}
              className="inline-flex items-center gap-2 rounded-lg border border-primary/30 bg-primary-container px-3 py-2 text-on-primary-container transition hover:opacity-90"
            >
              <span className="material-symbols-outlined text-[18px]">home</span>
              <span className="font-label-lg text-label-lg">Main Menu</span>
            </button>
            <button
              onClick={() => setShowAddModal(true)}
              className="bg-secondary text-on-secondary px-4 py-2 font-bold rounded flex items-center gap-2 border border-on-secondary-fixed-variant"
            >
              <span className="material-symbols-outlined">person_add</span> Add Customer
            </button>
          </div>
        } />
      </header>

      <main className="screen-header-offset flex-1 p-margin md:p-8 max-w-7xl mx-auto w-full flex flex-col gap-margin">
        {/* Search */}
        <div className="bg-surface-container-lowest border-2 border-outline-variant p-4 rounded-DEFAULT flex items-center shadow-sm">
          <span className="material-symbols-outlined text-outline-variant mr-2">search</span>
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search customer by name or phone..."
            className="w-full border-none focus:ring-0 font-body-lg text-body-lg"
          />
        </div>

        {/* Customers Table */}
        <div className="bg-surface-container-lowest border-2 border-outline-variant rounded-DEFAULT overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-surface-variant border-b-2 border-outline text-on-surface-variant font-label-lg uppercase">
                  <th className="p-4">Customer Name</th>
                  <th className="p-4">Type</th>
                  <th className="p-4">Phone</th>
                  <th className="p-4 text-right">Account Balance</th>
                  <th className="p-4 text-right">Total Spent</th>
                  <th className="p-4 text-center">Last Visit</th>
                  <th className="p-4 text-center">Action</th>
                </tr>
              </thead>
              <tbody className="font-body-lg text-body-lg">
                {filtered.map((c, idx) => (
                  <tr
                    key={c.id}
                    className={`border-b border-outline-variant hover:bg-surface-bright ${
                      idx % 2 === 0 ? 'bg-surface-container-lowest' : 'bg-surface'
                    }`}
                  >
                    <td className="p-4 font-bold text-primary">{c.name}</td>
                    <td className="p-4">
                      <span className="px-2 py-1 text-xs font-bold rounded bg-surface-container-high">
                        {c.type}
                      </span>
                    </td>
                    <td className="p-4 text-on-surface-variant">{c.phone}</td>
                    <td className={`p-4 text-right font-bold ${c.balance > 0 ? 'text-error' : 'text-secondary'}`}>
                      ${c.balance.toFixed(2)}
                    </td>
                    <td className="p-4 text-right font-bold">${c.totalSpent.toFixed(2)}</td>
                    <td className="p-4 text-center text-on-surface-variant">{c.lastVisit}</td>
                    <td className="p-4 text-center">
                      <button
                        onClick={() => setSelectedCustomer(c)}
                        className="bg-primary text-on-primary px-3 py-1 text-xs font-bold rounded"
                      >
                        Statement
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      {/* Add Customer Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <form
            onSubmit={handleCreateCustomer}
            className="bg-surface-container-lowest border-2 border-outline rounded-lg p-6 max-w-md w-full shadow-2xl flex flex-col gap-4"
          >
            <h3 className="font-headline-md text-headline-md font-bold text-primary">
              Register Customer Account
            </h3>

            <div>
              <label className="font-label-md font-bold block mb-1">Full Name / Business</label>
              <input
                required
                type="text"
                value={newName}
                onChange={e => setNewName(e.target.value)}
                className="w-full border p-2 rounded"
                placeholder="e.g. Apex Builders Corp"
              />
            </div>

            <div>
              <label className="font-label-md font-bold block mb-1">Phone Number</label>
              <input
                type="text"
                value={newPhone}
                onChange={e => setNewPhone(e.target.value)}
                className="w-full border p-2 rounded"
                placeholder="555-0199"
              />
            </div>

            <div>
              <label className="font-label-md font-bold block mb-1">Customer Type</label>
              <select
                value={newType}
                onChange={e => setNewType(e.target.value)}
                className="w-full border p-2 rounded"
              >
                <option value="Contractor">Contractor</option>
                <option value="Retail">Retail</option>
                <option value="Wholesale">Wholesale</option>
              </select>
            </div>

            <div className="flex gap-4 mt-4">
              <button
                type="submit"
                className="flex-1 bg-primary text-on-primary py-3 font-bold rounded"
              >
                Save Account
              </button>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="flex-1 bg-surface-container-high py-3 font-bold rounded"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Customer Statement Modal */}
      {selectedCustomer && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-surface-container-lowest border-2 border-outline rounded-lg p-6 max-w-lg w-full shadow-2xl flex flex-col gap-4">
            <div className="flex justify-between items-center border-b pb-2">
              <h3 className="font-headline-md text-headline-md font-bold text-primary">
                Account Statement
              </h3>
              <button
                onClick={() => setSelectedCustomer(null)}
                className="text-on-surface-variant font-bold"
              >
                ✕
              </button>
            </div>

            <div className="bg-surface-bright p-4 border rounded">
              <p className="font-title-lg font-bold">{selectedCustomer.name}</p>
              <p className="text-sm text-on-surface-variant">Phone: {selectedCustomer.phone}</p>
              <p className="text-sm text-on-surface-variant">Type: {selectedCustomer.type}</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-3 bg-surface border rounded">
                <p className="text-xs text-on-surface-variant font-bold">Outstanding Credit</p>
                <p className="text-xl font-black text-error">
                  ${selectedCustomer.balance.toFixed(2)}
                </p>
              </div>
              <div className="p-3 bg-surface border rounded">
                <p className="text-xs text-on-surface-variant font-bold">Lifetime Purchase</p>
                <p className="text-xl font-black text-secondary">
                  ${selectedCustomer.totalSpent.toFixed(2)}
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => {
                  showToast(`Payment receipt generated for ${selectedCustomer.name}`);
                  setSelectedCustomer(null);
                }}
                className="flex-1 bg-primary text-on-primary py-3 font-bold rounded"
              >
                Receive Payment
              </button>
              <button
                onClick={() => setSelectedCustomer(null)}
                className="flex-1 bg-surface-container-high py-3 font-bold rounded"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
