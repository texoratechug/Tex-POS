import React, { useEffect, useState } from 'react';
import { usePOS } from '../context/POSContext';
import { ReportType } from '../types';

const TEXPOS_LOGO = 'https://lh3.googleusercontent.com/aida-public/AB6AXuCosi2gwQn-ljjD91KrFrfm4gTKzEgZKWVLnfj7bC_Kc889LatLbQo44h1OcWY5dt2TwTWKDPLGW0n5dq-w7XNh2EN9sT3vYaE1Pp-hEH0ONzDg_-QJ6dIRUaOSz-vgeJ9MZ6LZIBprux8eG_7mj4JvHaWeUlE3hBOMMERA67aCgpA7_7oZftJDWnKo2o8_6cnWMCdJHZELNdOwskFT96BRsAG9UuYP2yxqfngJuoTV6-ExL5Yme7L_JiP4RZLvSnstTw';

export const ReportsScreen: React.FC = () => {
  const { currentScreen, currentUser, navigateTo, tickets, products, showToast } = usePOS();
  const [activeReport, setActiveReport] = useState<ReportType>('Work Period Report');
  const [searchQuery, setSearchQuery] = useState('');
  const [lastRefreshed, setLastRefreshed] = useState<string>(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));

  const isAdminAccess = currentUser.role === 'Admin' || currentUser.role === 'Manager';
  const isCashierAccess = !isAdminAccess;

  const reportList: ReportType[] = isAdminAccess
    ? [
        'Work Period Report',
        'Item Sales Report',
        'Cash Transactions Report',
        'Inventory Transaction Report',
        'Inventory Report',
        'Cost Report',
      ]
    : [
        'Work Period Report',
        'Item Sales Report',
        'Cash Transactions Report',
      ];

  useEffect(() => {
    if (!reportList.includes(activeReport)) {
      setActiveReport('Work Period Report');
    }
  }, [activeReport, reportList]);

  const totalRevenue = tickets.reduce((sum, ticket) => sum + ticket.total, 0);
  const totalTransactions = tickets.filter(ticket => ticket.status !== 'Void').length;
  const totalCash = tickets.filter(ticket => ticket.paymentType === 'Cash').reduce((sum, ticket) => sum + ticket.total, 0);
  const totalCredit = tickets
    .filter(ticket => ticket.paymentType === 'Card' || ticket.paymentType === 'MoMo' || ticket.paymentType === 'Credit Acc')
    .reduce((sum, ticket) => sum + ticket.total, 0);
  const lowStockItems = products.filter(product => product.stock < 10);

  const handleRefresh = () => {
    setLastRefreshed(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
    showToast('Report refreshed!');
  };

  return (
    <div className="bg-background text-on-background h-screen flex flex-col overflow-hidden select-none">
      {/* TopAppBar */}
      <header className="bg-surface-container-lowest text-on-surface border-b-2 border-outline flex flex-wrap items-center justify-between gap-3 px-margin py-4 min-h-[84px] w-full top-0 fixed z-50 shrink-0">
        <div className="flex items-center gap-4 -mt-1">
          <img alt="TEXPOS Logo" src={TEXPOS_LOGO} className="h-16 md:h-20 w-auto" />
          <div>
            <p className="font-label-lg text-label-lg uppercase tracking-[0.32em] text-on-surface-variant font-semibold">
              TEXPOS
            </p>
            <div className="font-display-lg text-display-lg font-black text-primary tracking-tight">
              Reports
            </div>
            <div className="font-body-md text-body-md text-on-surface mt-1 font-semibold">
              Operational insights and performance
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3 flex-wrap">
          <button
            onClick={() => navigateTo(currentScreen, 'push_back')}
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

      {/* Main Content Area */}
      <div className="screen-header-offset flex flex-1 overflow-hidden">
        {/* Sidebar Navigation */}
        <aside className="w-80 bg-surface border-r-2 border-outline-variant flex flex-col h-full overflow-y-auto shrink-0">
          <nav className="flex-1 py-4">
            <ul className="flex flex-col gap-unit">
              {reportList.map(reportName => {
                const isActive = activeReport === reportName;
                return (
                  <li key={reportName}>
                    <button
                      onClick={() => setActiveReport(reportName)}
                      className={`w-full text-left py-4 px-margin transition-colors flex items-center justify-between font-bold text-body-lg ${
                        isActive
                          ? 'bg-secondary-container text-on-secondary-container border-l-4 border-secondary'
                          : 'text-on-surface-variant hover:bg-surface-container border-l-4 border-transparent'
                      }`}
                    >
                      <span>{reportName}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>
          <div className="p-4 border-t-2 border-outline-variant">
            <button
              onClick={() => showToast('Virtual Keyboard Toggled')}
              className="w-full bg-surface-container text-on-surface font-label-lg text-label-lg py-2 rounded border-2 border-outline hover:bg-surface-container-high transition-colors font-bold"
            >
              Keyboard
            </button>
          </div>
        </aside>

        {/* Main Report Canvas */}
        <main className="flex-1 bg-surface-bright flex flex-col p-margin pb-20 overflow-y-auto">
          {/* Filters & Actions */}
          <div className="flex justify-between items-start mb-margin border-b-2 border-outline-variant pb-margin gap-2 flex-wrap">
            <div className="flex flex-col gap-2">
              <input
                className="border-2 border-outline-variant rounded p-2 focus:border-primary focus:ring-1 focus:ring-primary w-48 font-body-md text-body-md bg-surface-container-lowest h-touch-target-min"
                placeholder="Search..."
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
              />
              {isCashierAccess && (
                <div className="rounded-lg border border-primary/20 bg-primary-container/10 p-3 text-primary text-body-sm font-medium">
                  Cashier access active: only summary, item sales, and cash transaction reports are available.
                </div>
              )}
            </div>
            <div className="flex items-center border-2 border-outline-variant rounded bg-surface-container-lowest h-touch-target-min overflow-hidden">
              <input
                className="border-none focus:ring-0 font-body-md text-body-md px-3"
                type="date"
                defaultValue="2026-08-07"
              />
            </div>
            <div className="flex items-center border-2 border-outline-variant rounded bg-surface-container-lowest h-touch-target-min overflow-hidden">
              <input
                className="border-none focus:ring-0 font-body-md text-body-md px-3"
                type="date"
                defaultValue="2026-08-07"
              />
            </div>
          </div>

          <div className="flex gap-gutter">
              <button
                onClick={handleRefresh}
                className="border-2 border-outline text-on-surface bg-surface hover:bg-surface-container font-label-lg text-label-lg px-6 h-touch-target-min rounded flex items-center justify-center font-bold"
              >
                Refresh
              </button>
              <button
                onClick={() => showToast('Printing Report...')}
                className="border-2 border-outline text-on-surface bg-surface hover:bg-surface-container font-label-lg text-label-lg px-6 h-touch-target-min rounded flex items-center justify-center font-bold"
              >
                Print
              </button>
              <button
                onClick={() => showToast('Report Exported to CSV/PDF')}
                className="border-b-[3px] border-primary-fixed-dim bg-primary-container text-on-primary font-label-lg text-label-lg px-6 h-touch-target-min rounded flex items-center justify-center font-bold hover:opacity-90"
              >
                Save
              </button>
            </div>

          {/* Report Data Table / Canvas */}
          <div className="flex-1 bg-surface-container-lowest border-2 border-outline-variant rounded p-margin shadow-sm flex flex-col">
            <h2 className="font-headline-md text-headline-md font-bold mb-4 text-primary border-b pb-2">
              {activeReport}
            </h2>

            {activeReport === 'Item Sales Report' ? (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-surface-variant border-b border-outline">
                      <th className="p-3 font-bold">Product Name</th>
                      <th className="p-3 font-bold">Category</th>
                      <th className="p-3 font-bold text-right">Unit Price</th>
                      <th className="p-3 font-bold text-center">In Stock</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.map(p => (
                      <tr key={p.id} className="border-b border-outline-variant hover:bg-surface-bright">
                        <td className="p-3 font-medium">{p.name}</td>
                        <td className="p-3 text-on-surface-variant">{p.category}</td>
                        <td className="p-3 text-right font-bold">${p.price.toFixed(2)}</td>
                        <td className="p-3 text-center font-bold">{p.stock}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : activeReport === 'Work Period Report' ? (
              <div className="flex flex-col gap-4 p-4 bg-surface-bright border rounded">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="p-3 bg-surface border rounded">
                    <p className="text-xs text-on-surface-variant font-bold">Total Revenue</p>
                    <p className="text-2xl font-black text-primary">${totalRevenue.toFixed(2)}</p>
                  </div>
                  <div className="p-3 bg-surface border rounded">
                    <p className="text-xs text-on-surface-variant font-bold">Transactions</p>
                    <p className="text-2xl font-black text-secondary">{totalTransactions}</p>
                  </div>
                  <div className="p-3 bg-surface border rounded">
                    <p className="text-xs text-on-surface-variant font-bold">Cash Total</p>
                    <p className="text-2xl font-black text-on-surface">${totalCash.toFixed(2)}</p>
                  </div>
                  <div className="p-3 bg-surface border rounded">
                    <p className="text-xs text-on-surface-variant font-bold">Credit Total</p>
                    <p className="text-2xl font-black text-error">${totalCredit.toFixed(2)}</p>
                  </div>
                </div>
                <div className="rounded-lg border border-outline-variant bg-surface p-4">
                  <p className="font-label-md text-label-md text-on-surface-variant uppercase">Last refreshed</p>
                  <p className="font-headline-md text-headline-md font-bold mt-2">{lastRefreshed}</p>
                </div>
              </div>
            ) : activeReport === 'Cash Transactions Report' ? (
              <div className="p-4 rounded-lg border border-outline-variant bg-surface-bright">
                <p className="font-headline-md text-headline-md font-bold mb-3">Cash vs Credit</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="rounded-lg border border-outline-variant bg-surface p-4">
                    <p className="text-xs text-on-surface-variant uppercase font-bold">Cash Total</p>
                    <p className="text-3xl font-black text-primary mt-2">${totalCash.toFixed(2)}</p>
                  </div>
                  <div className="rounded-lg border border-outline-variant bg-surface p-4">
                    <p className="text-xs text-on-surface-variant uppercase font-bold">Credit Total</p>
                    <p className="text-3xl font-black text-error mt-2">${totalCredit.toFixed(2)}</p>
                  </div>
                </div>
              </div>
            ) : activeReport === 'Inventory Report' ? (
              <div className="p-4 rounded-lg border border-outline-variant bg-surface-bright">
                <h3 className="font-headline-md text-headline-md font-bold mb-4">Low Stock Inventory</h3>
                <ul className="space-y-2">
                  {lowStockItems.map(item => (
                    <li key={item.id} className="rounded-lg border border-outline-variant bg-surface p-3 flex justify-between">
                      <span>{item.name}</span>
                      <span className="font-bold">{item.stock}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center p-12 text-center">
                <span className="material-symbols-outlined text-outline-variant text-[64px] mb-4">
                  analytics
                </span>
                <p className="font-headline-sm text-headline-sm text-on-surface-variant font-medium">
                  Report generated for {activeReport}. Select filters and click Refresh to reload.
                </p>
              </div>
            )}
          </div>

          <div className="mt-4 flex justify-end gap-gutter items-center">
            <span className="font-body-md text-body-md text-on-surface-variant font-bold">
              Administrator
            </span>
            <button
              onClick={() => navigateTo('main_menu', 'push_back')}
              className="border-2 border-outline bg-surface text-on-surface font-label-lg text-label-lg px-4 py-2 rounded hover:bg-surface-container font-bold transition-colors"
            >
              Main Menu
            </button>
          </div>
        </main>
      </div>
    </div>
  );
};
