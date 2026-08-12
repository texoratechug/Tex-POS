import React, { useState } from 'react';
import { usePOS } from '../context/POSContext';
import { OnScreenKeyboard } from '../components/OnScreenKeyboard';

const TEXPOS_LOGO = 'https://lh3.googleusercontent.com/aida-public/AB6AXuCosi2gwQn-ljjD91KrFrfm4gTKzEgZKWVLnfj7bC_Kc889LatLbQo44h1OcWY5dt2TwTWKDPLGW0n5dq-w7XNh2EN9sT3vYaE1Pp-hEH0ONzDg_-QJ6dIRUaOSz-vgeJ9MZ6LZIBprux8eG_7mj4JvHaWeUlE3hBOMMERA67aCgpA7_7oZftJDWnKo2o8_6cnWMCdJHZELNdOwskFT96BRsAG9UuYP2yxqfngJuoTV6-ExL5Yme7L_JiP4RZLvSnstTw';

export const StartWorkScreen: React.FC = () => {
  const {
    navigateTo,
    startWorkPeriod,
    endWorkPeriod,
    workPeriodNotes,
    currentUser,
    workPeriodStarted,
    workPeriodStartedBy,
    workPeriodStartedAt,
    workPeriodEndedAt,
    cart,
  } = usePOS();
  const [description, setDescription] = useState<string>(workPeriodNotes || 'Morning shift. Drawer counted.');
  const [showEndWorkConfirm, setShowEndWorkConfirm] = useState(false);

  const handleKeyPress = (char: string) => {
    setDescription(prev => prev + char);
  };

  const handleBackspace = () => {
    setDescription(prev => prev.slice(0, -1));
  };

  const handleStartWork = () => {
    startWorkPeriod(description);
    navigateTo('main_menu', 'push_back');
  };

  const handleCancel = () => {
    navigateTo('main_menu', 'push_back');
  };

  const unsettledItemCount = cart.filter(item => !item.voided && item.quantity > 0).length;
  const hasUnsettledItems = unsettledItemCount > 0;

  const handleEndWork = () => {
    setShowEndWorkConfirm(true);
  };

  const confirmEndWork = () => {
    if (hasUnsettledItems) {
      setShowEndWorkConfirm(false);
      return;
    }

    setShowEndWorkConfirm(false);
    endWorkPeriod();
  };

  const formatTime = (value: string | null) =>
    value ? new Date(value).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '—';

  return (
    <div className="font-body-md text-on-surface h-screen flex flex-col antialiased selection:bg-primary-container selection:text-on-primary-container bg-[#F1F5F9] select-none">
      {/* TopAppBar */}
      <header className="bg-surface-container-lowest text-on-surface border-b-2 border-outline flex justify-between items-center px-margin py-4 min-h-[84px] w-full fixed top-0 left-0 z-50 shrink-0">
        <div className="flex items-center gap-4 -mt-1">
          <img alt="TEXPOS Logo" src={TEXPOS_LOGO} className="h-16 md:h-20 w-auto" />
          <div>
            <p className="font-label-lg text-label-lg uppercase tracking-[0.32em] text-on-surface-variant">
              TEXPOS
            </p>
            <div className="font-display-lg text-display-lg font-black text-primary tracking-tight">
              HardwarePro POS
            </div>
          </div>
        </div>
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
          <span className="font-label-lg text-label-lg text-primary-fixed-dim"></span>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="screen-header-offset flex-1 overflow-y-auto flex flex-col p-margin relative">
        <div className="relative z-10 w-full max-w-4xl mx-auto mt-4 flex flex-col h-full">
          <div className="mb-gutter">
            <h1 className="font-headline-lg text-headline-lg text-on-surface mb-unit font-bold">
              Start Work Period
            </h1>
            <p className="font-body-md text-on-surface-variant">
              Enter opening notes or shift description.
            </p>
          </div>

          <div className="mb-gutter rounded-xl border-2 border-outline-variant bg-surface-container-lowest p-4 shadow-sm">
            <div className="mb-2 flex items-center justify-between gap-4">
              <span className="font-label-md text-label-md uppercase tracking-[0.18em] text-on-surface-variant">
                Work Period
              </span>
              <span
                className={`rounded-full border px-2 py-1 text-xs font-bold ${
                  workPeriodStarted
                    ? 'border-primary bg-primary-container text-on-primary-container'
                    : 'border-outline bg-surface-variant text-on-surface-variant'
                }`}
              >
                {workPeriodStarted ? 'Open' : 'Closed'}
              </span>
            </div>

            <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
              <div className="rounded-lg border border-outline-variant bg-surface p-3">
                <div className="font-label-md text-label-md uppercase tracking-[0.16em] text-on-surface-variant">
                  Started By
                </div>
                <div className="mt-2 font-headline-sm text-headline-sm font-bold text-on-surface">
                  {workPeriodStartedBy || currentUser.name}
                </div>
              </div>

              <div className="rounded-lg border border-outline-variant bg-surface p-3">
                <div className="font-label-md text-label-md uppercase tracking-[0.16em] text-on-surface-variant">
                  Start Time
                </div>
                <div className="mt-2 font-headline-sm text-headline-sm font-bold text-on-surface">
                  {formatTime(workPeriodStartedAt)}
                </div>
              </div>

              <div className="rounded-lg border border-outline-variant bg-surface p-3">
                <div className="font-label-md text-label-md uppercase tracking-[0.16em] text-on-surface-variant">
                  End Time
                </div>
                <div className="mt-2 font-headline-sm text-headline-sm font-bold text-on-surface">
                  {formatTime(workPeriodEndedAt)}
                </div>
              </div>
            </div>
          </div>

          {/* Input Area */}
          <div className="bg-white industrial-border rounded flex flex-col mb-margin p-unit shadow-sm">
            <label
              className="font-label-md text-label-md text-on-surface-variant uppercase mb-unit pl-unit pt-unit font-bold"
              htmlFor="work-description"
            >
              DESCRIPTION
            </label>
            <textarea
              id="work-description"
              value={description}
              onChange={e => setDescription(e.target.value)}
              className="w-full bg-transparent border-none focus:ring-0 font-body-lg text-body-lg text-on-surface p-gutter resize-none font-medium"
              rows={3}
              placeholder="Morning shift. Drawer counted."
            />
          </div>

          {/* Action Buttons */}
          <div className="flex gap-gutter mb-margin">
            <button
              onClick={handleStartWork}
              className="flex-1 bg-primary text-on-primary btn-industrial border-primary-fixed-variant font-headline-md text-headline-md h-16 rounded transition-transform font-bold"
            >
              Start Work Period
            </button>
            <div className="relative flex-1">
              <button
                onClick={handleEndWork}
                className="w-full h-16 bg-error text-on-error btn-industrial border-error/80 font-headline-md text-headline-md rounded transition-transform font-bold"
              >
                End Work
              </button>
              {hasUnsettledItems && (
                <span className="absolute -top-2 -right-2 flex h-7 min-w-7 items-center justify-center rounded-full border-[3px] border-error bg-red-500/90 px-1.5 text-[9px] font-black uppercase tracking-[0.22em] text-white shadow-[0_0_12px_rgba(239,68,68,0.8)]">
                  OPEN
                </span>
              )}
            </div>
            <button
              onClick={handleCancel}
              className="flex-1 bg-white text-error industrial-border btn-industrial border-outline-variant font-headline-md text-headline-md h-16 rounded transition-transform font-bold"
            >
              Cancel
            </button>
          </div>

          {/* On-Screen Keyboard */}
          <div className="mt-auto">
            <OnScreenKeyboard
              onKeyPress={handleKeyPress}
              onBackspace={handleBackspace}
              onEnter={handleStartWork}
              onSpace={() => setDescription(prev => prev + ' ')}
            />
          </div>
        </div>
      </main>

      {showEndWorkConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className="w-full max-w-md rounded-2xl border-2 border-outline bg-surface-container-lowest p-6 shadow-2xl">
            <h2 className="font-headline-md text-headline-md font-bold text-on-surface">
              {hasUnsettledItems ? 'Unable to end work' : 'End work day?'}
            </h2>

            <p className="mt-4 font-body-md text-body-md text-on-surface-variant">
              {hasUnsettledItems
                ? `This terminal still has ${unsettledItemCount} unsettled POS item${unsettledItemCount === 1 ? '' : 's'} on the current ticket. Clear the ticket before ending the work day.`
                : 'This will close the current work period and log out the active operator.'}
            </p>

            <div className="mt-6 flex gap-3">
              {hasUnsettledItems ? (
                <>
                  <button
                    onClick={() => {
                      setShowEndWorkConfirm(false);
                      navigateTo('pos', 'push_back');
                    }}
                    className="flex-1 rounded-lg bg-primary px-4 py-3 font-headline-sm text-headline-sm font-bold text-on-primary"
                  >
                    Go to POS
                  </button>
                  <button
                    onClick={() => setShowEndWorkConfirm(false)}
                    className="flex-1 rounded-lg border border-outline-variant bg-surface px-4 py-3 font-headline-sm text-headline-sm font-bold text-on-surface"
                  >
                    Close
                  </button>
                </>
              ) : (
                <>
                  <button
                    onClick={confirmEndWork}
                    className="flex-1 rounded-lg bg-error px-4 py-3 font-headline-sm text-headline-sm font-bold text-on-error"
                  >
                    Confirm Logout
                  </button>
                  <button
                    onClick={() => setShowEndWorkConfirm(false)}
                    className="flex-1 rounded-lg border border-outline-variant bg-surface px-4 py-3 font-headline-sm text-headline-sm font-bold text-on-surface"
                  >
                    Cancel
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
