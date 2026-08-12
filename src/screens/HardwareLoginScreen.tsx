import React, { useState } from 'react';
import { usePOS } from '../context/POSContext';

const TEXPOS_LOGO = 'https://lh3.googleusercontent.com/aida-public/AB6AXuCosi2gwQn-ljjD91KrFrfm4gTKzEgZKWVLnfj7bC_Kc889LatLbQo44h1OcWY5dt2TwTWKDPLGW0n5dq-w7XNh2EN9sT3vYaE1Pp-hEH0ONzDg_-QJ6dIRUaOSz-vgeJ9MZ6LZIBprux8eG_7mj4JvHaWeUlE3hBOMMERA67aCgpA7_7oZftJDWnKo2o8_6cnWMCdJHZELNdOwskFT96BRsAG9UuYP2yxqfngJuoTV6-ExL5Yme7L_JiP4RZLvSnstTw';

export const HardwareLoginScreen: React.FC = () => {
  const { navigateTo, currentUser, showToast } = usePOS();
  const [pin, setPin] = useState<string>('');
  const [pinInvalid, setPinInvalid] = useState(false);
  const [pinSuccess, setPinSuccess] = useState(false);

  const addPin = (digit: string) => {
    if (pin.length < 4) {
      const nextPin = pin + digit;
      setPin(nextPin);
      setPinInvalid(false);
      if (nextPin.length === 4) {
        setTimeout(() => {
          submitPin(nextPin);
        }, 200);
      }
    }
  };

  const clearPin = () => {
    if (pin.length === 0) return;
    setPin(prev => prev.slice(0, -1));
    setPinInvalid(false);
    setPinSuccess(false);
  };

  const submitPin = (valToTest?: string) => {
    const finalPin = valToTest || pin;
    if (finalPin.length !== 4) {
      showToast('Please enter a 4-digit PIN');
      return;
    }

    if (finalPin === currentUser.pin) {
      setPinSuccess(true);
      showToast(`Welcome back, ${currentUser.name}!`);
      setTimeout(() => navigateTo('main_menu', 'push'), 300);
      return;
    }

    setPinInvalid(true);
    setPin('');
    showToast('Incorrect PIN. Please try again.');
    setTimeout(() => setPinInvalid(false), 500);
  };

  const pinDotClass = (idx: number) => {
    if (pinSuccess) return 'bg-[#05A56F]';
    if (pinInvalid) return 'bg-error';
    return idx <= pin.length ? 'bg-primary' : 'bg-outline-variant';
  };

  return (
    <div className="bg-surface md:bg-surface-dim text-on-surface h-screen w-screen overflow-hidden flex flex-col font-body-md select-none">
      <main className="flex-grow flex items-center justify-center p-margin w-full">
        <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-20 w-full max-w-5xl md:bg-surface-container-lowest md:p-12 md:rounded-2xl md:shadow-lg md:border-2 md:border-outline-variant">
          {/* Branding Side */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <img
              alt="TEXPOS Logo"
              src={TEXPOS_LOGO}
              className="h-52 md:h-60 w-auto -mt-6 mb-1"
            />
            <div className="flex items-center gap-4 mb-2 justify-center md:justify-start -mt-2">
              <span className="material-symbols-outlined text-primary text-6xl">
                store
              </span>
              <h1 className="font-display-lg text-display-lg text-primary tracking-tight font-black">
                HardwarePro
              </h1>
            </div>
            <p className="font-headline-sm text-headline-sm text-on-surface-variant max-w-sm">
              Texpos Point of Sale System
            </p>

            <div className="mt-8 p-3 bg-surface-container rounded-DEFAULT border border-outline-variant">
              <p className="font-label-md text-label-md text-on-surface-variant">Active User:</p>
              <p className="font-headline-sm text-headline-sm font-bold text-primary">
                {currentUser.name} ({currentUser.role})
              </p>
            </div>

            <div className="mt-8 hidden md:block">
              <p className="font-label-md text-label-md text-outline mb-2 uppercase tracking-wider">
                System Status
              </p>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-secondary-fixed"></div>
                <span className="font-body-md text-body-md text-on-surface-variant">
                  Online & Syncing
                </span>
              </div>
            </div>
          </div>

          {/* PIN Pad Side */}
          <div className="bg-surface-container-lowest p-8 rounded-lg shadow-sm border-2 border-outline-variant w-full max-w-sm">
            <div className="mb-6 flex justify-between items-end">
              <h2 className="font-headline-md text-headline-md text-on-surface">ENTER PIN</h2>
              <span className="material-symbols-outlined text-outline">lock</span>
            </div>

            {/* PIN Display Dots */}
            <div className="mb-8">
              <div className="h-16 w-full industrial-border bg-surface-bright flex items-center justify-center gap-4 rounded-DEFAULT">
                {[1, 2, 3, 4].map(idx => (
                  <div
                    key={idx}
                    className={`w-4 h-4 rounded-full transition-colors ${pinDotClass(idx)}`}
                  />
                ))}
              </div>
            </div>

            {/* Numpad Grid */}
            <div className="grid grid-cols-3 gap-gutter mb-6">
              {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map(num => (
                <button
                  key={num}
                  onClick={() => addPin(num)}
                  className="industrial-btn h-16 md:h-20 bg-surface-container-lowest text-on-surface font-numeral-lg text-numeral-lg rounded-DEFAULT flex items-center justify-center"
                >
                  {num}
                </button>
              ))}
              <button
                onClick={clearPin}
                className="industrial-btn h-16 md:h-20 bg-surface-container-high text-on-surface flex items-center justify-center rounded-DEFAULT"
              >
                <span className="material-symbols-outlined text-3xl">backspace</span>
              </button>

              <button
                onClick={() => addPin('0')}
                className="industrial-btn h-16 md:h-20 bg-surface-container-lowest text-on-surface font-numeral-lg text-numeral-lg rounded-DEFAULT flex items-center justify-center"
              >
                0
              </button>

              <button
                onClick={() => submitPin()}
                className="industrial-btn h-16 md:h-20 bg-primary text-on-primary border-primary-fixed-variant flex items-center justify-center rounded-DEFAULT"
              >
                <span className="material-symbols-outlined text-3xl font-bold">arrow_forward</span>
              </button>
            </div>

            {/* Footer Actions */}
            <div className="flex justify-between items-center pt-4 border-t-2 border-surface-container-highest">
              <button
                onClick={() => navigateTo('login_users', 'push_back')}
                className="font-label-lg text-label-lg text-primary hover:text-primary-container flex items-center gap-2 px-2 py-3"
              >
                <span className="material-symbols-outlined text-xl">qr_code_2</span>
                Switch User
              </button>

              <button
                onClick={() => showToast('Demo PINs: 1234, 0000, 9999, 1111')}
                className="font-label-lg text-label-lg text-on-surface-variant hover:text-on-surface px-2 py-3"
              >
                Forgot PIN?
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
