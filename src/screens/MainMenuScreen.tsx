import React, { useState } from 'react';
import { usePOS } from '../context/POSContext';

const TEXPOS_LOGO = 'https://lh3.googleusercontent.com/aida-public/AB6AXuCosi2gwQn-ljjD91KrFrfm4gTKzEgZKWVLnfj7bC_Kc889LatLbQo44h1OcWY5dt2TwTWKDPLGW0n5dq-w7XNh2EN9sT3vYaE1Pp-hEH0ONzDg_-QJ6dIRUaOSz-vgeJ9MZ6LZIBprux8eG_7mj4JvHaWeUlE3hBOMMERA67aCgpA7_7oZftJDWnKo2o8_6cnWMCdJHZELNdOwskFT96BRsAG9UuYP2yxqfngJuoTV6-ExL5Yme7L_JiP4RZLvSnstTw';

export const MainMenuScreen: React.FC = () => {
  const { navigateTo, currentUser, showToast, cart } = usePOS();
  const [loggingDisabled, setLoggingDisabled] = useState(false);
  const [showKeyboard, setShowKeyboard] = useState(false);

  const isAdminAccess = currentUser.role === 'Admin' || currentUser.role === 'Manager';
  const hasUnsettledItems = cart.some(item => !item.voided && item.quantity > 0);
  const reportsAccessible = true;

  const menuTiles = [
    {
      key: 'work-periods',
      label: 'Work Periods',
      icon: 'calendar_month',
      onClick: () => navigateTo('start_work', 'push'),
      visible: true,
    },
    {
      key: 'pos',
      label: 'POS',
      icon: 'point_of_sale',
      onClick: () => navigateTo('pos', 'push'),
      visible: true,
    },
    {
      key: 'tickets',
      label: 'Tickets',
      icon: 'receipt_long',
      onClick: () => navigateTo('tickets', 'push'),
      visible: true,
    },
    {
      key: 'accounts',
      label: 'Accounts',
      icon: 'calculate',
      onClick: () => navigateTo('accounts', 'push'),
      visible: true,
    },
    {
      key: 'timeclock',
      label: 'TimeClock',
      icon: 'schedule',
      onClick: () => showToast('TimeClock: Shift active since 08:00 AM'),
      visible: true,
    },
    {
      key: 'dashboard',
      label: 'Store',
      icon: 'inventory_2',
      onClick: () => navigateTo('dashboard', 'push'),
      visible: isAdminAccess,
    },
    {
      key: 'reports',
      label: 'Reports',
      icon: 'bar_chart',
      onClick: () => navigateTo('reports', 'push'),
      visible: reportsAccessible,
    },
    {
      key: 'manage',
      label: 'Manage',
      icon: 'settings',
      onClick: () => navigateTo('manage', 'push'),
      visible: isAdminAccess,
    },
  ];

  return (
    <div className="bg-background text-on-background font-body-md h-screen flex flex-col overflow-hidden select-none">
      {/* TopAppBar */}
      <header className="bg-surface-container-lowest w-full fixed top-0 left-0 border-b-2 border-outline-variant z-10">
        <div className="max-w-6xl mx-auto px-margin py-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <img alt="TEXPOS Logo" src={TEXPOS_LOGO} className="h-14 w-auto" />
            <div>
              <p className="font-label-md text-label-md uppercase tracking-[0.28em] text-on-surface-variant">
                TEXPOS
              </p>
              <h1 className="font-display-lg text-display-lg text-primary font-black tracking-tight">
                Hardware Dashboard
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex flex-col text-right">
              <span className="font-label-lg text-label-lg text-on-surface">Terminal 01</span>
              <span className="font-label-md text-label-md text-on-surface-variant">
                Operator: {currentUser.name}
              </span>
            </div>
            <button
              onClick={() => navigateTo('login_users', 'push_back')}
              className="inline-flex items-center justify-center rounded-lg border border-outline-variant bg-surface px-3 py-2 text-on-surface transition hover:bg-surface-variant"
              title="Switch User / Account"
            >
              <span className="material-symbols-outlined text-3xl">account_circle</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Grid Area */}
      <main className="screen-header-offset flex-1 overflow-y-auto p-margin flex flex-col items-center justify-center bg-surface-container-low relative">
        <div className="w-full max-w-6xl grid grid-cols-2 md:grid-cols-3 gap-gutter">
          {menuTiles.filter(tile => tile.visible).map(tile => {
            if (tile.key === 'pos') {
              return (
                <div key={tile.key} className="relative">
                  <button
                    type="button"
                    onClick={tile.onClick}
                    className="brutalist-tile bg-primary-container text-on-primary-container flex flex-col items-center justify-center p-8 border-b-[3px] border-primary rounded hover:bg-primary-fixed hover:text-on-primary-fixed transition-colors h-48 w-full"
                  >
                    <span className="material-symbols-outlined mb-4 text-6xl">{tile.icon}</span>
                    <span className="font-headline-md text-headline-md">{tile.label}</span>
                  </button>
                  {hasUnsettledItems && (
                    <span className="absolute -top-2 -right-2 flex h-8 min-w-8 items-center justify-center rounded-full border-[3px] border-error bg-red-500/90 px-1.5 text-[9px] font-black uppercase tracking-[0.22em] text-white shadow-[0_0_12px_rgba(239,68,68,0.8)]">
                      OPEN
                    </span>
                  )}
                </div>
              );
            }

            return (
              <button
                key={tile.key}
                type="button"
                onClick={tile.onClick}
                className="brutalist-tile bg-primary-container text-on-primary-container flex flex-col items-center justify-center p-8 border-b-[3px] border-primary rounded hover:bg-primary-fixed hover:text-on-primary-fixed transition-colors h-48"
              >
                <span className="material-symbols-outlined mb-4 text-6xl">{tile.icon}</span>
                <span className="font-headline-md text-headline-md">{tile.label}</span>
              </button>
            );
          })}

          <button
            disabled
            className="brutalist-tile bg-surface-variant text-on-surface-variant flex flex-col items-center justify-center p-8 border-b-[3px] border-outline-variant rounded h-48 cursor-not-allowed opacity-50"
          >
            <span className="material-symbols-outlined mb-4 text-6xl">language</span>
            <span className="font-headline-md text-headline-md">Market</span>
          </button>

          <button
            type="button"
            onClick={() => navigateTo('login_users', 'push_back')}
            className="brutalist-tile bg-surface text-on-surface flex flex-col items-center justify-center p-8 border-b-[3px] border-outline-variant rounded hover:bg-surface-variant transition-colors h-48 col-span-2 md:col-span-1"
          >
            <span className="material-symbols-outlined mb-4 text-6xl">logout</span>
            <span className="font-headline-md text-headline-md">Logout</span>
          </button>
        </div>

        {/* Bottom Left Toolbar Controls */}
        <div className="fixed bottom-margin left-margin flex gap-2 z-20">
          <button
            onClick={() => {
              setShowKeyboard(!showKeyboard);
              showToast(showKeyboard ? 'Touch Keyboard Closed' : 'Touch Keyboard Activated');
            }}
            className="bg-surface text-on-surface border-2 border-outline-variant font-label-lg text-label-lg px-4 py-2 rounded-sm active:bg-surface-variant shadow-sm"
          >
            Keyboard
          </button>
          <button
            onClick={() => {
              setLoggingDisabled(!loggingDisabled);
              showToast(
                loggingDisabled ? 'Detailed Logging Enabled' : 'Detailed Logging Disabled'
              );
            }}
            className="bg-tertiary-fixed-dim text-on-tertiary-fixed border-2 border-tertiary font-label-lg text-label-lg px-4 py-2 rounded-sm active:bg-tertiary-fixed shadow-sm"
          >
            {loggingDisabled ? 'Enable Detailed Logging' : 'Disable Detailed Logging'}
          </button>
        </div>
      </main>
    </div>
  );
};
