import React from 'react';
import { usePOS } from '../context/POSContext';
import { initialUsers } from '../data/mockData';

const TEXPOS_LOGO = 'https://lh3.googleusercontent.com/aida-public/AB6AXuCosi2gwQn-ljjD91KrFrfm4gTKzEgZKWVLnfj7bC_Kc889LatLbQo44h1OcWY5dt2TwTWKDPLGW0n5dq-w7XNh2EN9sT3vYaE1Pp-hEH0ONzDg_-QJ6dIRUaOSz-vgeJ9MZ6LZIBprux8eG_7mj4JvHaWeUlE3hBOMMERA67aCgpA7_7oZftJDWnKo2o8_6cnWMCdJHZELNdOwskFT96BRsAG9UuYP2yxqfngJuoTV6-ExL5Yme7L_JiP4RZLvSnstTw';

export const TexposLoginScreen: React.FC = () => {
  const { navigateTo, setCurrentUser } = usePOS();

  const userCards = [
    { name: 'Sarah', role: 'Cashier', color: 'bg-primary-fixed-dim text-primary-container' },
    { name: 'John', role: 'Cashier', color: 'bg-secondary-fixed-dim text-on-secondary-container' },
    { name: 'Manager', role: 'Admin', color: 'bg-tertiary-fixed-dim text-on-tertiary-container' },
  ];

  const selectUser = (userName: string) => {
    const selected = initialUsers.find(user => user.name === userName);
    if (selected) {
      setCurrentUser(selected);
      navigateTo('pin_login', 'push');
    }
  };

  return (
    <div className="bg-background text-on-background min-h-screen flex flex-col font-body-md overflow-hidden antialiased">
      <main className="flex-grow flex flex-col items-center justify-center p-container-padding relative">
        <div className="mb-12 flex flex-col items-center justify-center">
          <img
            alt="TEXPOS Logo"
            className="h-24 w-auto object-contain mb-6 drop-shadow-sm"
            src={TEXPOS_LOGO}
          />
          <h1 className="font-headline-lg text-headline-lg text-on-background text-center">Who&apos;s using TEXPOS today?</h1>
          <p className="mt-3 font-body-md text-body-md text-on-surface-variant text-center max-w-lg">
            Tap your profile to proceed to PIN entry.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-card-gap w-full max-w-4xl px-container-padding">
          {userCards.map(card => (
            <button
              key={card.name}
              type="button"
              onClick={() => selectUser(card.name)}
              className="btn-press flex flex-col items-center justify-center bg-surface-container-lowest rounded-card p-8 shadow-level-1 hover:shadow-level-2 transition-shadow w-full min-h-[200px] border border-outline-variant/20 focus:outline-none focus:ring-2 focus:ring-primary-container"
            >
              <div className={`w-24 h-24 rounded-full ${card.color} flex items-center justify-center mb-4 shadow-inner`}>
                <span className="font-headline-md text-headline-md font-bold">{card.name.charAt(0)}</span>
              </div>
              <h2 className="font-title-lg text-title-lg text-on-surface">{card.name}</h2>
              <p className="font-body-md text-body-md text-on-surface-variant mt-1">{card.role}</p>
            </button>
          ))}
        </div>
      </main>

      <footer className="w-full p-container-padding flex justify-between items-center bg-transparent border-t border-outline-variant/20 mt-auto">
        <button
          type="button"
          onClick={() => navigateTo('welcome', 'push_back')}
          className="font-button-text text-button-text text-on-surface-variant hover:text-primary min-h-[48px] px-6 rounded-lg transition-colors border border-transparent hover:border-outline-variant/30 flex items-center gap-2"
        >
          <span className="material-symbols-outlined">arrow_back</span> Back
        </button>

        <button
          type="button"
          onClick={() => navigateTo('welcome', 'push_back')}
          className="font-label-lg text-label-lg text-primary hover:underline min-h-[48px] px-4"
        >
          Cancel
        </button>
      </footer>
    </div>
  );
};
