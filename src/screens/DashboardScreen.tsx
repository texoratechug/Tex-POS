import React from 'react';
import { usePOS } from '../context/POSContext';

const TEXPOS_LOGO = 'https://lh3.googleusercontent.com/aida-public/AB6AXuCosi2gwQn-ljjD91KrFrfm4gTKzEgZKWVLnfj7bC_Kc889LatLbQo44h1OcWY5dt2TwTWKDPLGW0n5dq-w7XNh2EN9sT3vYaE1Pp-hEH0ONzDg_-QJ6dIRUaOSz-vgeJ9MZ6LZIBprux8eG_7mj4JvHaWeUlE3hBOMMERA67aCgpA7_7oZftJDWnKo2o8_6cnWMCdJHZELNdOwskFT96BRsAG9UuYP2yxqfngJuoTV6-ExL5Yme7L_JiP4RZLvSnstTw';

export const DashboardScreen: React.FC = () => {
  const { navigateTo, products, tickets } = usePOS();

  const lowStockItems = products.filter(
    p => p.status === 'Low Stock' || p.status === 'Critical' || p.status === 'Reorder'
  );

  return (
    <div className="screen-header-offset bg-background text-on-background min-h-screen flex flex-col pb-[64px] md:pb-0 select-none">
      {/* TopAppBar */}
      <header className="bg-surface-container-lowest text-on-surface border-b-2 border-outline flex flex-wrap items-center justify-between gap-3 px-margin py-4 min-h-[104px] w-full z-50 fixed top-0">
        <div className="flex items-center gap-4 -mt-1">
          <img alt="TEXPOS Logo" src={TEXPOS_LOGO} className="h-16 md:h-20 w-auto" />
          <div>
            <p className="font-label-lg text-label-lg uppercase tracking-[0.32em] text-on-surface-variant font-semibold">
              TEXPOS
            </p>
            <div className="font-display-lg text-display-lg font-black text-primary tracking-tight leading-none">
              Operations Dashboard
            </div>
            <div className="font-body-md text-body-md text-on-surface mt-1 font-semibold">
              Store performance and quick actions
            </div>
          </div>
        </div>

        {/* Desktop Nav Cluster */}
        <nav className="hidden md:flex gap-2 items-center">
          <button
            onClick={() => navigateTo('inventory', 'push')}
            className="rounded-lg border border-outline-variant bg-surface-container-lowest px-3 py-2 text-on-surface font-semibold hover:bg-surface-container-high transition-all flex items-center gap-2 shadow-sm"
          >
            <span className="material-symbols-outlined">inventory_2</span>
            <span className="font-label-lg text-label-lg">Inventory</span>
          </button>
          <button
            onClick={() => navigateTo('sales', 'push')}
            className="rounded-lg border border-outline-variant bg-surface-container-lowest px-3 py-2 text-on-surface font-semibold hover:bg-surface-container-high transition-all flex items-center gap-2 shadow-sm"
          >
            <span className="material-symbols-outlined">receipt_long</span>
            <span className="font-label-lg text-label-lg">Sales</span>
          </button>
          <button
            onClick={() => navigateTo('customers', 'push')}
            className="rounded-lg border border-outline-variant bg-surface-container-lowest px-3 py-2 text-on-surface font-semibold hover:bg-surface-container-high transition-all flex items-center gap-2 shadow-sm"
          >
            <span className="material-symbols-outlined">group</span>
            <span className="font-label-lg text-label-lg">Customers</span>
          </button>
        </nav>

        <div className="flex items-center gap-3">
          <button
            onClick={() => navigateTo('main_menu', 'push_back')}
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
          <span className="font-body-md text-on-surface hidden sm:inline"></span>
          <button
            onClick={() => navigateTo('main_menu', 'push_back')}
            className="material-symbols-outlined cursor-pointer hover:bg-surface-variant p-2 rounded transition-colors text-3xl"
            title="Main Menu"
          >
            account_circle
          </button>
        </div>
      </header>

      {/* Main Content Dashboard */}
      <main className="flex-grow p-margin md:p-8 max-w-[1440px] mx-auto w-full grid grid-cols-1 md:grid-cols-12 gap-margin">
        <div className="md:col-span-12 space-y-margin">
          <div className="flex justify-between items-end mb-4">
            <h2 className="font-headline-md text-headline-md font-bold">Store Overview</h2>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Today: <span className="font-bold text-on-background">Oct 24, 2023</span>
            </p>
          </div>

          {/* Bento Summary Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-margin">
            {/* Sales */}
            <div className="bg-surface-container-lowest border-2 border-outline p-margin flex flex-col justify-between rounded-DEFAULT shadow-sm">
              <div className="flex justify-between items-start mb-4">
                <span className="font-label-lg text-label-lg text-on-surface-variant uppercase">
                  Today's Sales
                </span>
                <div className="bg-surface-container-low p-2 rounded-full">
                  <span className="material-symbols-outlined text-primary">payments</span>
                </div>
              </div>
              <div>
                <p className="font-numeral-lg text-numeral-lg text-on-background">$14,250.00</p>
                <p className="font-body-md text-body-md text-secondary mt-1 flex items-center gap-1">
                  <span className="material-symbols-outlined text-sm">trending_up</span> +12% vs yesterday
                </p>
              </div>
            </div>

            {/* Credit Outstanding */}
            <div className="bg-surface-container-lowest border-2 border-outline p-margin flex flex-col justify-between rounded-DEFAULT shadow-sm">
              <div className="flex justify-between items-start mb-4">
                <span className="font-label-lg text-label-lg text-on-surface-variant uppercase">
                  Credit Outstanding
                </span>
                <div className="bg-error-container p-2 rounded-full">
                  <span className="material-symbols-outlined text-error">warning</span>
                </div>
              </div>
              <div>
                <p className="font-numeral-lg text-numeral-lg text-on-background">$3,420.50</p>
                <p className="font-body-md text-body-md text-on-surface-variant mt-1">
                  12 Accounts Overdue
                </p>
              </div>
            </div>

            {/* Pending Deliveries */}
            <div className="bg-surface-container-lowest border-2 border-outline p-margin flex flex-col justify-between rounded-DEFAULT shadow-sm">
              <div className="flex justify-between items-start mb-4">
                <span className="font-label-lg text-label-lg text-on-surface-variant uppercase">
                  Pending Deliveries
                </span>
                <div className="bg-surface-container p-2 rounded-full">
                  <span className="material-symbols-outlined text-primary">local_shipping</span>
                </div>
              </div>
              <div>
                <p className="font-numeral-lg text-numeral-lg text-on-background">8</p>
                <div className="w-full bg-surface-variant h-2 mt-3 rounded-full overflow-hidden">
                  <div className="bg-primary h-full w-3/4" />
                </div>
                <p className="font-body-md text-body-md text-on-surface-variant mt-1">
                  24 completed today
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-margin mb-margin">
            <button
              type="button"
              onClick={() => navigateTo('pos', 'push')}
              className="flex items-center justify-between rounded-DEFAULT border border-outline-variant bg-primary-container px-4 py-3 text-left text-on-primary-container transition hover:opacity-90"
            >
              <span>
                <span className="block font-label-lg text-label-lg uppercase tracking-[0.24em]">Quick</span>
                <span className="font-headline-sm text-headline-sm font-bold">Open Register</span>
              </span>
              <span className="material-symbols-outlined text-[24px]">point_of_sale</span>
            </button>
            <button
              type="button"
              onClick={() => navigateTo('inventory', 'push')}
              className="flex items-center justify-between rounded-DEFAULT border border-outline-variant bg-surface-container-lowest px-4 py-3 text-left transition hover:bg-surface-container-high"
            >
              <span>
                <span className="block font-label-lg text-label-lg uppercase tracking-[0.24em] text-on-surface-variant">Store</span>
                <span className="font-headline-sm text-headline-sm font-bold text-on-surface">Manage Stock</span>
              </span>
              <span className="material-symbols-outlined text-[24px] text-primary">inventory_2</span>
            </button>
            <button
              type="button"
              onClick={() => navigateTo('sales', 'push')}
              className="flex items-center justify-between rounded-DEFAULT border border-outline-variant bg-surface-container-lowest px-4 py-3 text-left transition hover:bg-surface-container-high"
            >
              <span>
                <span className="block font-label-lg text-label-lg uppercase tracking-[0.24em] text-on-surface-variant">Sales</span>
                <span className="font-headline-sm text-headline-sm font-bold text-on-surface">Review Invoices</span>
              </span>
              <span className="material-symbols-outlined text-[24px] text-secondary">receipt_long</span>
            </button>
            <button
              type="button"
              onClick={() => navigateTo('reports', 'push')}
              className="flex items-center justify-between rounded-DEFAULT border border-outline-variant bg-surface-container-lowest px-4 py-3 text-left transition hover:bg-surface-container-high"
            >
              <span>
                <span className="block font-label-lg text-label-lg uppercase tracking-[0.24em] text-on-surface-variant">Reports</span>
                <span className="font-headline-sm text-headline-sm font-bold text-on-surface">Open Analytics</span>
              </span>
              <span className="material-symbols-outlined text-[24px] text-tertiary">bar_chart</span>
            </button>
          </div>

          {/* Tables Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-margin">
            {/* Stock Alerts */}
            <div className="bg-surface-container-lowest border-2 border-outline flex flex-col h-full rounded-DEFAULT shadow-sm overflow-hidden">
              <div className="p-margin border-b-2 border-outline flex justify-between items-center bg-surface-bright">
                <h3 className="font-headline-sm text-headline-sm flex items-center gap-2 font-bold">
                  <span className="material-symbols-outlined text-error">inventory</span>
                  Stock Alerts
                </h3>
                <button
                  onClick={() => navigateTo('inventory', 'push')}
                  className="font-label-lg text-label-lg text-primary hover:underline"
                >
                  View Inventory
                </button>
              </div>
              <div className="flex-grow overflow-auto p-0">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-surface border-b border-outline">
                      <th className="p-3 font-label-md text-label-md text-on-surface-variant uppercase">
                        Item Name
                      </th>
                      <th className="p-3 font-label-md text-label-md text-on-surface-variant uppercase">
                        SKU
                      </th>
                      <th className="p-3 font-label-md text-label-md text-on-surface-variant uppercase text-right">
                        Qty
                      </th>
                      <th className="p-3 font-label-md text-label-md text-on-surface-variant uppercase text-center">
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody className="font-body-md text-body-md">
                    {lowStockItems.map((item, idx) => (
                      <tr
                        key={item.id}
                        className={`border-b border-outline-variant hover:bg-surface-container-lowest ${
                          idx % 2 === 0 ? 'bg-surface-bright' : 'bg-surface'
                        }`}
                      >
                        <td className="p-3 font-medium">{item.name}</td>
                        <td className="p-3 text-on-surface-variant">{item.sku}</td>
                        <td className="p-3 text-right font-numeral-lg text-xl font-bold">
                          {item.stock}
                        </td>
                        <td className="p-3 text-center">
                          <span
                            className={`inline-block px-2 py-1 text-[10px] font-bold uppercase rounded-DEFAULT border ${
                              item.status === 'Critical' || item.status === 'Low Stock'
                                ? 'bg-error-container text-error border-error'
                                : 'bg-tertiary-fixed text-tertiary-container border-tertiary-container'
                            }`}
                          >
                            {item.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Recent Transactions */}
            <div className="bg-surface-container-lowest border-2 border-outline flex flex-col h-full rounded-DEFAULT shadow-sm overflow-hidden">
              <div className="p-margin border-b-2 border-outline flex justify-between items-center bg-surface-bright">
                <h3 className="font-headline-sm text-headline-sm flex items-center gap-2 font-bold">
                  <span className="material-symbols-outlined text-primary">receipt_long</span>
                  Recent Transactions
                </h3>
                <button
                  onClick={() => navigateTo('sales', 'push')}
                  className="font-label-lg text-label-lg text-primary hover:underline"
                >
                  View Sales
                </button>
              </div>
              <div className="flex-grow overflow-auto p-0">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-surface border-b border-outline">
                      <th className="p-3 font-label-md text-label-md text-on-surface-variant uppercase">
                        Time
                      </th>
                      <th className="p-3 font-label-md text-label-md text-on-surface-variant uppercase">
                        ID
                      </th>
                      <th className="p-3 font-label-md text-label-md text-on-surface-variant uppercase">
                        Type
                      </th>
                      <th className="p-3 font-label-md text-label-md text-on-surface-variant uppercase text-right">
                        Total
                      </th>
                    </tr>
                  </thead>
                  <tbody className="font-body-md text-body-md">
                    {tickets.slice(0, 5).map((trx, idx) => (
                      <tr
                        key={trx.id}
                        className={`border-b border-outline-variant hover:bg-surface-container-lowest ${
                          idx % 2 === 0 ? 'bg-surface-bright' : 'bg-surface'
                        }`}
                      >
                        <td className="p-3 text-on-surface-variant">{trx.time}</td>
                        <td className="p-3 font-medium">{trx.number}</td>
                        <td className="p-3">
                          <span
                            className={`inline-block px-2 py-1 text-[10px] font-bold uppercase rounded-DEFAULT border ${
                              trx.paymentType === 'Cash'
                                ? 'bg-secondary-container text-on-secondary-container border-secondary'
                                : 'bg-surface-container-highest text-on-surface-variant border-outline'
                            }`}
                          >
                            {trx.paymentType || 'Card'}
                          </span>
                        </td>
                        <td className="p-3 text-right font-numeral-lg text-xl font-bold">
                          ${trx.total.toFixed(2)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Bottom Nav Bar (Mobile) */}
      <nav className="md:hidden bg-surface dark:bg-surface-dim font-label-md text-label-md fixed bottom-0 w-full z-50 border-t-4 border-outline-variant flex justify-around items-stretch h-16">
        <button
          onClick={() => navigateTo('pos', 'push')}
          className="flex flex-col items-center justify-center bg-primary text-on-primary rounded-none h-full w-full"
        >
          <span className="material-symbols-outlined">point_of_sale</span>
          <span>Register</span>
        </button>
        <button
          onClick={() => navigateTo('inventory', 'push')}
          className="flex flex-col items-center justify-center text-on-surface-variant h-full w-full hover:bg-surface-container-highest"
        >
          <span className="material-symbols-outlined">inventory_2</span>
          <span>Inventory</span>
        </button>
        <button
          onClick={() => navigateTo('sales', 'push')}
          className="flex flex-col items-center justify-center text-on-surface-variant h-full w-full hover:bg-surface-container-highest"
        >
          <span className="material-symbols-outlined">receipt_long</span>
          <span>Sales</span>
        </button>
        <button
          onClick={() => navigateTo('customers', 'push')}
          className="flex flex-col items-center justify-center text-on-surface-variant h-full w-full hover:bg-surface-container-highest"
        >
          <span className="material-symbols-outlined">group</span>
          <span>Customers</span>
        </button>
      </nav>
    </div>
  );
};
