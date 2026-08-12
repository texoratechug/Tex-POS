import React, { useState } from 'react';
import { usePOS } from '../context/POSContext';

const TEXPOS_LOGO = 'https://lh3.googleusercontent.com/aida-public/AB6AXuCosi2gwQn-ljjD91KrFrfm4gTKzEgZKWVLnfj7bC_Kc889LatLbQo44h1OcWY5dt2TwTWKDPLGW0n5dq-w7XNh2EN9sT3vYaE1Pp-hEH0ONzDg_-QJ6dIRUaOSz-vgeJ9MZ6LZIBprux8eG_7mj4JvHaWeUlE3hBOMMERA67aCgpA7_7oZftJDWnKo2o8_6cnWMCdJHZELNdOwskFT96BRsAG9UuYP2yxqfngJuoTV6-ExL5Yme7L_JiP4RZLvSnstTw';

export const AccountsScreen: React.FC = () => {
  const { currentScreen, navigateTo, accountsEntries, showToast } = usePOS();
  const [selectedAccount, setSelectedAccount] = useState<string>('Sales');
  const [selectedAccountEntry, setSelectedAccountEntry] = useState<typeof accountsEntries[number] | null>(null);
  const [showAccountModal, setShowAccountModal] = useState(false);

  const handleSelectAccount = (entry: typeof accountsEntries[number]) => {
    setSelectedAccount(entry.name);
    setSelectedAccountEntry(entry);
  };

  const activeAccount = selectedAccountEntry || accountsEntries.find(acc => acc.name === selectedAccount) || null;

  return (
    <div className="bg-background text-on-background font-body-md h-screen flex flex-col overflow-hidden select-none">
      {/* TopAppBar */}
      <header className="w-full fixed top-0 left-0 border-b-2 border-outline bg-surface-container-lowest text-on-surface flex flex-wrap items-center justify-between gap-3 px-margin py-4 min-h-[84px] shrink-0 z-40">
        <div className="flex items-center gap-4 -mt-1">
          <img alt="TEXPOS Logo" src={TEXPOS_LOGO} className="h-16 md:h-20 w-auto" />
          <div>
            <p className="font-label-lg text-label-lg uppercase tracking-[0.32em] text-on-surface-variant">
              TEXPOS
            </p>
            <div className="font-display-lg text-display-lg font-black text-primary tracking-tight">
              Accounts
            </div>
            <div className="font-body-md text-body-md text-on-surface-variant mt-1 font-semibold">
              General ledger and account activity
            </div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigateTo(currentScreen, 'push_back')}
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

      {/* Main Content Area */}
      <main className="screen-header-offset flex-1 flex overflow-hidden p-margin gap-margin pb-16">
        {/* Ledger Table Section */}
        <div className="flex-1 bg-surface-container-lowest border-2 border-outline-variant flex flex-col overflow-hidden shadow-sm rounded-none">
          {/* Table Header */}
          <div className="bg-surface-container-high border-b-2 border-outline-variant grid grid-cols-[2fr_1fr_1fr_1fr] h-touch-target-min shrink-0 font-label-lg text-label-lg text-on-surface uppercase tracking-wider font-bold">
            <div className="p-3 border-r-2 border-outline-variant flex items-center">
              Account Name
            </div>
            <div className="p-3 border-r-2 border-outline-variant flex items-center justify-end">
              Debit
            </div>
            <div className="p-3 border-r-2 border-outline-variant flex items-center justify-end">
              Credit
            </div>
            <div className="p-3 flex items-center justify-end pr-8">Balance</div>
          </div>

          {/* Table Body */}
          <div className="flex-1 overflow-y-auto font-body-lg text-body-lg">
            {accountsEntries.map((acc, idx) => {
              const isSelected = selectedAccount === acc.name;
              return (
                <div
                  key={acc.id}
                  onClick={() => setSelectedAccount(acc.name)}
                  className={`grid grid-cols-[2fr_1fr_1fr_1fr] h-11 border-b border-outline-variant cursor-pointer transition-colors ${
                    isSelected
                      ? 'bg-tertiary-container text-on-tertiary font-bold'
                      : idx % 2 === 0
                      ? 'bg-surface-container-lowest text-on-surface hover:bg-surface-container-low'
                      : 'bg-surface-bright text-on-surface hover:bg-surface-container-low'
                  }`}
                >
                  <div className="p-2.5 border-r border-outline-variant/30 flex items-center">
                    {acc.name}
                  </div>
                  <div className="p-2.5 border-r border-outline-variant/30 flex items-center justify-end font-bold">
                    {acc.debit !== null ? acc.debit.toFixed(2) : '-'}
                  </div>
                  <div className="p-2.5 border-r border-outline-variant/30 flex items-center justify-end font-bold">
                    {acc.credit !== null ? acc.credit.toFixed(2) : '-'}
                  </div>
                  <div className="p-2.5 flex items-center justify-end pr-8 font-bold">
                    {acc.balance !== null ? (acc.balance < 0 ? `(${Math.abs(acc.balance).toFixed(2)})` : acc.balance.toFixed(2)) : '-'}
                  </div>
                </div>
              );
            })}

            {/* Empty padding rows for industrial grid aesthetic */}
            {[1, 2, 3, 4, 5].map(i => (
              <div
                key={i}
                className="grid grid-cols-[2fr_1fr_1fr_1fr] h-10 border-b border-outline-variant bg-surface-bright"
              >
                <div className="p-2 border-r border-outline-variant"></div>
                <div className="p-2 border-r border-outline-variant"></div>
                <div className="p-2 border-r border-outline-variant"></div>
                <div className="p-2"></div>
              </div>
            ))}
          </div>

          {/* Table Footer Totals */}
          <div className="bg-surface-container-high border-t-2 border-outline-variant grid grid-cols-[2fr_1fr_1fr_1fr] h-touch-target-min shrink-0 font-headline-sm text-headline-sm text-on-surface font-bold">
            <div className="p-3 border-r-2 border-outline-variant flex items-center justify-end uppercase tracking-wider">
              Totals
            </div>
            <div className="p-3 border-r-2 border-outline-variant flex items-center justify-end text-primary">
              429.68
            </div>
            <div className="p-3 border-r-2 border-outline-variant flex items-center justify-end text-error">
              214.84
            </div>
            <div className="p-3 flex items-center justify-end pr-8 text-primary">
              214.84
            </div>
          </div>
        </div>

        {/* Right Side Actions Panel */}
        <div className="w-45 flex flex-col gap-unit shrink-0">
          <button
            onClick={() => {
              if (activeAccount) {
                setShowAccountModal(true);
              } else {
                showToast('Select an account line first.');
              }
            }}
            className="bg-surface-container-lowest hover:bg-surface-container-high text-on-surface border-2 border-outline-variant p-4 h-24 flex flex-col items-center justify-center gap-2 active:translate-y-0.5 transition-all shadow-sm rounded-none font-bold"
          >
            <span className="material-symbols-outlined text-[32px]">
              account_balance_wallet
            </span>
            <span className="font-headline-sm text-headline-sm text-center leading-tight">
              Account<br />Details
            </span>
          </button>

          <button
            onClick={() => {
              if (activeAccount) {
                showToast(`Printing statement for "${activeAccount.name}"...`);
              } else {
                showToast('Select an account to print first.');
              }
            }}
            className="bg-surface-container-lowest hover:bg-surface-container-high text-on-surface border-2 border-outline-variant p-4 h-24 flex flex-col items-center justify-center gap-2 active:translate-y-0.5 transition-all shadow-sm rounded-none font-bold"
          >
            <span className="material-symbols-outlined text-[32px]">print</span>
            <span className="font-headline-sm text-headline-sm">Print</span>
          </button>

          <div className="flex-1" />

          {/* Close Button */}
          <button
            onClick={() => navigateTo('main_menu', 'push_back')}
            className="bg-error hover:bg-error/90 text-on-error border-b-4 border-on-error-container p-4 h-touch-target-min flex items-center justify-center gap-2 active:translate-y-1 transition-all shadow-sm rounded-none mt-auto font-bold"
          >
            <span className="material-symbols-outlined text-[24px]">close</span>
            <span className="font-headline-sm text-headline-sm">Close</span>
          </button>
        </div>
      </main>

      {/* Footer Bar */}
      <div className="fixed bottom-0 left-0 w-full bg-surface border-t-2 border-outline-variant h-12 flex justify-between items-center px-margin z-50">
        <button
          onClick={() => showToast('Virtual Keyboard Toggled')}
          className="bg-surface-container-lowest border border-outline-variant px-4 py-1 flex items-center gap-2 hover:bg-surface-container text-on-surface font-label-lg text-label-lg rounded-sm font-bold"
        >
          <span className="material-symbols-outlined text-[20px]">keyboard</span>
          Keyboard
        </button>

        <div className="flex items-center gap-4">
          <span className="font-label-lg text-label-lg text-on-surface-variant font-bold">
            Administrator
          </span>
          <button
            onClick={() => navigateTo('main_menu', 'push_back')}
            className="bg-surface-container-lowest border border-outline-variant px-4 py-1 hover:bg-surface-container text-on-surface font-label-lg text-label-lg rounded-sm font-bold"
          >
            Main Menu
          </button>
        </div>
      </div>
    </div>
  );
};
