import React, { useState } from 'react';
import { usePOS } from '../context/POSContext';

const TEXPOS_LOGO = 'https://lh3.googleusercontent.com/aida-public/AB6AXuCosi2gwQn-ljjD91KrFrfm4gTKzEgZKWVLnfj7bC_Kc889LatLbQo44h1OcWY5dt2TwTWKDPLGW0n5dq-w7XNh2EN9sT3vYaE1Pp-hEH0ONzDg_-QJ6dIRUaOSz-vgeJ9MZ6LZIBprux8eG_7mj4JvHaWeUlE3hBOMMERA67aCgpA7_7oZftJDWnKo2o8_6cnWMCdJHZELNdOwskFT96BRsAG9UuYP2yxqfngJuoTV6-ExL5Yme7L_JiP4RZLvSnstTw';

export const SalesScreen: React.FC = () => {
  const { currentScreen, navigateTo, tickets } = usePOS();
  const [statusFilter, setStatusFilter] = useState('All');
  const [search, setSearch] = useState('');

  const filteredTickets = tickets.filter(t => {
    const matchesSearch =
      t.number.toLowerCase().includes(search.toLowerCase()) ||
      t.user.toLowerCase().includes(search.toLowerCase()) ||
      (t.customer && t.customer.toLowerCase().includes(search.toLowerCase()));

    const matchesStatus =
      statusFilter === 'All' ||
      t.status.toLowerCase() === statusFilter.toLowerCase();

    return matchesSearch && matchesStatus;
  });

  const totalSalesVal = filteredTickets.reduce((sum, t) => sum + t.total, 0);

  return (
    <div className="bg-background text-on-background min-h-screen flex flex-col font-body-md select-none">
      {/* TopAppBar */}
      <header className="bg-surface-container-lowest text-on-surface border-b-2 border-outline flex flex-wrap items-center justify-between gap-3 px-margin py-4 min-h-[84px] w-full z-50 fixed top-0 left-0">
        <div className="flex items-center gap-4 -mt-1">
          <img alt="TEXPOS Logo" src={TEXPOS_LOGO} className="h-16 md:h-20 w-auto" />
          <div>
            <p className="font-label-lg text-label-lg uppercase tracking-[0.32em] text-on-surface-variant font-semibold">
              TEXPOS
            </p>
            <div className="font-display-lg text-display-lg font-black text-primary tracking-tight">
              Sales Register
            </div>
            <div className="font-body-md text-body-md text-on-surface mt-1 font-semibold">
              Invoice review and payment history
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3 flex-wrap">
          <button
            onClick={() => navigateTo('pos', 'push')}
            className="inline-flex items-center gap-2 rounded-lg border border-on-secondary-fixed-variant bg-secondary text-on-secondary px-4 py-2 font-semibold hover:opacity-90 transition-all shadow-sm"
          >
            <span className="material-symbols-outlined">point_of_sale</span>
            <span className="font-label-lg text-label-lg">New POS Sale</span>
          </button>
          <button
            onClick={() => navigateTo(currentScreen, 'push_back')}
            className="inline-flex items-center gap-2 rounded-lg border border-outline-variant bg-surface-container-lowest px-3 py-2 text-on-surface font-semibold hover:bg-surface-container-high transition-all shadow-sm"
          >
            <span className="material-symbols-outlined text-[18px]">arrow_back</span>
            <span className="font-label-lg text-label-lg">Back</span>
          </button>
        </div>
      </header>

      <main className="screen-header-offset flex-1 p-margin md:p-8 max-w-7xl mx-auto w-full flex flex-col gap-margin">
        {/* Filters */}
        <div className="bg-surface-container-lowest border-2 border-outline-variant p-4 rounded-DEFAULT flex flex-col sm:flex-row gap-4 items-center justify-between shadow-sm">
          <div className="flex-1 w-full sm:w-auto relative">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline-variant">
              search
            </span>
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search by invoice number or cashier..."
              className="w-full pl-10 pr-4 py-2 border-2 border-outline rounded font-body-lg focus:border-primary focus:ring-0"
            />
          </div>

          <div className="flex gap-2">
            {['All', 'Paid', 'Pending', 'Voided'].map(st => (
              <button
                key={st}
                onClick={() => setStatusFilter(st)}
                className={`px-4 py-2 font-bold rounded border ${
                  statusFilter === st
                    ? 'bg-primary text-on-primary border-primary'
                    : 'bg-surface-container text-on-surface border-outline-variant'
                }`}
              >
                {st}
              </button>
            ))}
          </div>
        </div>

        {/* Sales Table */}
        <div className="bg-surface-container-lowest border-2 border-outline-variant rounded-DEFAULT overflow-hidden shadow-sm">
          <div className="p-4 bg-surface-bright border-b border-outline flex justify-between items-center">
            <span className="font-headline-sm font-bold">Completed Invoices ({filteredTickets.length})</span>
            <span className="font-headline-md font-black text-primary">
              Filtered Total: ${totalSalesVal.toFixed(2)}
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-surface-variant border-b-2 border-outline text-on-surface-variant font-label-lg uppercase">
                  <th className="p-4">Invoice #</th>
                  <th className="p-4">Date / Time</th>
                  <th className="p-4">Cashier</th>
                  <th className="p-4">Customer</th>
                  <th className="p-4">Payment Method</th>
                  <th className="p-4 text-center">Status</th>
                  <th className="p-4 text-right">Total Amount</th>
                </tr>
              </thead>
              <tbody className="font-body-lg text-body-lg">
                {filteredTickets.map((t, idx) => (
                  <tr
                    key={t.id}
                    className={`border-b border-outline-variant hover:bg-surface-bright ${
                      idx % 2 === 0 ? 'bg-surface-container-lowest' : 'bg-surface'
                    }`}
                  >
                    <td className="p-4 font-bold text-primary">{t.number}</td>
                    <td className="p-4 text-on-surface-variant">
                      {t.date} {t.time}
                    </td>
                    <td className="p-4 font-medium">{t.user}</td>
                    <td className="p-4 text-on-surface-variant">{t.customer || 'Walk-in'}</td>
                    <td className="p-4 font-semibold">{t.paymentType || 'Cash'}</td>
                    <td className="p-4 text-center">
                      <span
                        className={`px-3 py-1 text-xs font-bold uppercase rounded border ${
                          t.status === 'Paid' || t.status === 'Closed'
                            ? 'bg-secondary-container text-on-secondary-container border-secondary'
                            : 'bg-error-container text-error border-error'
                        }`}
                      >
                        {t.status}
                      </span>
                    </td>
                    <td className="p-4 text-right font-black text-xl">${t.total.toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
};
