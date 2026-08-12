import React, { useState } from 'react';
import { usePOS } from '../context/POSContext';

const TEXPOS_LOGO = 'https://lh3.googleusercontent.com/aida-public/AB6AXuCosi2gwQn-ljjD91KrFrfm4gTKzEgZKWVLnfj7bC_Kc889LatLbQo44h1OcWY5dt2TwTWKDPLGW0n5dq-w7XNh2EN9sT3vYaE1Pp-hEH0ONzDg_-QJ6dIRUaOSz-vgeJ9MZ6LZIBprux8eG_7mj4JvHaWeUlE3hBOMMERA67aCgpA7_7oZftJDWnKo2o8_6cnWMCdJHZELNdOwskFT96BRsAG9UuYP2yxqfngJuoTV6-ExL5Yme7L_JiP4RZLvSnstTw';

export const CheckoutScreen: React.FC = () => {
  const {
    navigateTo,
    cart,
    tenderedAmount,
    setTenderedAmount,
    settleOrder,
    activeCustomer,
    selectedTable,
    showToast,
  } = usePOS();

  const [inputVal, setInputVal] = useState<string>(tenderedAmount ? tenderedAmount.toString() : '');
  const [showReceipt, setShowReceipt] = useState<boolean>(false);
  const [showReceiptModal, setShowReceiptModal] = useState<boolean>(false);
  const receiptDate = new Date();
  const receiptDateText = receiptDate.toLocaleDateString();
  const receiptTimeText = receiptDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  const invoiceNumber = '1042';
  const receiptReference = `TRX-${invoiceNumber}-8932`;

  const subtotal = cart.reduce(
    (sum, item) => sum + (item.voided ? 0 : (item.customPrice ?? item.product.price) * item.quantity),
    0
  );
  const tax = subtotal * 0.08;
  const grandTotal = subtotal + tax;

  const currentTendered = parseFloat(inputVal) || tenderedAmount || 0;
  const changeDue = Math.max(0, currentTendered - grandTotal);

  const handleKeypad = (num: string) => {
    if (num === '.') {
      if (!inputVal.includes('.')) setInputVal(inputVal + '.');
    } else {
      const next = inputVal + num;
      setInputVal(next);
      setTenderedAmount(parseFloat(next) || 0);
    }
  };

  const handleBackspace = () => {
    const next = inputVal.slice(0, -1);
    setInputVal(next);
    setTenderedAmount(parseFloat(next) || 0);
  };

  const handleQuickCash = (amount: number) => {
    const next = (currentTendered + amount).toFixed(2);
    setInputVal(next);
    setTenderedAmount(parseFloat(next));
  };

  const handleCompletePayment = (method: string) => {
    if (cart.length === 0) {
      showToast('No items in cart to settle.');
      return;
    }
    if (currentTendered < grandTotal) {
      showToast('Amount tendered must cover the total due.');
      return;
    }
    setTenderedAmount(currentTendered);
    settleOrder(method);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="bg-background text-on-background font-body-md h-screen overflow-hidden flex flex-col selection:bg-primary-container selection:text-on-primary-container select-none">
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
            <p className="font-label-md text-label-md uppercase tracking-[0.18em] text-primary/90">
              Checkout
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigateTo('pos', 'push_back')}
            className="inline-flex items-center gap-2 rounded-lg border border-outline-variant bg-surface-container-lowest px-3 py-2 text-on-surface transition hover:bg-surface-container-high shadow-sm"
          >
            <span className="material-symbols-outlined text-[18px]">arrow_back</span>
            <span className="font-label-lg text-label-lg">Back</span>
          </button>
          <button
            onClick={() => navigateTo('main_menu', 'push_back')}
            className="inline-flex items-center gap-2 rounded-lg border border-primary/30 bg-primary-container px-3 py-2 text-on-primary-container transition hover:opacity-90 shadow-sm"
          >
            <span className="material-symbols-outlined text-[18px]">home</span>
            <span className="font-label-lg text-label-lg">Main Menu</span>
          </button>
          <button
            onClick={() => navigateTo('main_menu', 'push_back')}
            className="material-symbols-outlined cursor-pointer hover:bg-surface-variant p-2 rounded transition-colors text-3xl shadow-sm border border-outline-variant bg-surface-container-lowest"
            title="Main Menu"
          >
            account_circle
          </button>
        </div>
      </header>

      <main className="screen-header-offset flex-1 flex overflow-hidden w-full max-w-7xl mx-auto md:px-margin shadow-xl">
        {/* Left Column: Transaction Rail */}
        <aside
          className={`w-full md:w-1/3 md:min-w-[320px] md:max-w-[400px] border-r-0 md:border-r-2 border-b-2 md:border-b-0 border-outline-variant bg-surface flex flex-col ${
            showReceipt ? 'flex' : 'hidden md:flex'
          }`}
        >
          <div className="p-unit border-b-2 border-outline-variant bg-surface-container-low flex justify-between items-center p-2">
            <span className="font-headline-sm text-headline-sm font-bold">Invoice #1042</span>
            <span className="font-label-md text-label-md text-on-surface-variant">
              Table: {selectedTable}
            </span>
          </div>

          {/* Receipt Line Items */}
          <div className="flex-1 overflow-y-auto bg-white brutalist-border m-unit p-2">
            <div className="flex flex-col">
              {cart.map((item, idx) => (
                <div
                  key={idx}
                  className={`flex justify-between items-center p-unit min-h-[40px] zebra-row border-b border-surface-variant py-2 ${
                    item.voided ? 'bg-error-container text-on-error-container' : ''
                  }`}
                >
                  <div className="flex gap-2 items-center overflow-hidden w-full">
                    <span className="font-label-md text-label-md text-on-surface-variant min-w-[20px] shrink-0 font-bold">
                      {item.quantity}
                    </span>
                    <span
                      className={`font-body-md text-body-md break-words pr-2 ${
                        item.voided ? 'line-through' : ''
                      }`}
                    >
                      {item.product.name}
                    </span>
                  </div>
                  <span className="font-body-lg text-body-lg font-semibold tabular-nums shrink-0 font-bold">
                    ${((item.customPrice ?? item.product.price) * item.quantity).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Totals Summary */}
          <div className="p-unit bg-surface-container-low border-t-2 border-outline-variant flex flex-col gap-1 p-3">
            <div className="flex justify-between font-body-md text-body-md text-on-surface-variant px-unit">
              <span>Subtotal:</span>
              <span className="tabular-nums font-bold">${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between font-body-md text-body-md text-on-surface-variant px-unit">
              <span>Tax (8%):</span>
              <span className="tabular-nums font-bold">${tax.toFixed(2)}</span>
            </div>
            <div className="flex justify-between font-headline-md text-headline-md px-unit pt-1 border-t border-outline-variant mt-1 font-bold">
              <span>Grand Total:</span>
              <span className="tabular-nums">${grandTotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between font-body-md text-body-md text-secondary px-unit mt-1 font-bold">
              <span>Tendered Amount:</span>
              <span className="tabular-nums">${currentTendered.toFixed(2)}</span>
            </div>
          </div>
        </aside>

        {/* Right Column: Settle / Checkout Keyboard */}
        <section className="flex-1 bg-surface-container flex flex-col p-gutter gap-gutter h-full w-full overflow-y-auto p-4">
          {/* Top Mobile View Receipt Toggle */}
          <div className="md:hidden flex gap-2 mb-2">
            <button
              onClick={() => setShowReceipt(!showReceipt)}
              className="flex-1 brutalist-button bg-surface-container-lowest font-headline-sm py-2 rounded font-bold"
            >
              {showReceipt ? 'Hide Receipt' : 'View Receipt'}
            </button>
          </div>

          {/* Big Red Change Display */}
          <div className="bg-error text-on-error p-margin md:p-margin p-4 rounded-DEFAULT shadow-sm flex flex-col sm:flex-row items-center sm:justify-between border-4 border-on-error-container gap-2 sm:gap-0">
            <span className="font-display-lg text-headline-lg sm:text-display-lg uppercase tracking-wide font-black">
              CHANGE DUE:
            </span>
            <span className="font-numeral-lg text-5xl sm:text-[64px] sm:leading-[72px] tabular-nums font-black">
              {changeDue.toFixed(2)}
            </span>
          </div>

          <div className="flex-1 flex flex-col lg:flex-row gap-gutter min-h-0 mt-4">
            {/* Center Keypad & Quick Cash */}
            <div className="flex-1 flex flex-col sm:flex-row gap-gutter">
              {/* Quick Cash Denominations */}
              <div className="flex flex-row sm:flex-col sm:w-24 gap-gutter overflow-x-auto sm:overflow-visible pb-2 sm:pb-0 shrink-0">
                {[5, 10, 20, 50, 100].map(val => (
                  <button
                    key={val}
                    onClick={() => handleQuickCash(val)}
                    className="flex-1 min-w-[60px] sm:min-w-0 bg-surface-container-lowest brutalist-button font-headline-md text-headline-md hover:bg-surface-variant py-3 sm:py-0 font-bold rounded"
                  >
                    {val}
                  </button>
                ))}
              </div>

              {/* Numeric Keypad Grid */}
              <div className="flex-1 grid grid-cols-4 gap-unit bg-surface p-unit brutalist-border min-h-[250px] p-2 rounded">
                <button
                  onClick={() => handleKeypad('1')}
                  className="bg-primary-container text-on-primary-container brutalist-button-primary font-numeral-lg text-headline-lg sm:text-numeral-lg font-bold rounded"
                >
                  1
                </button>
                <button
                  onClick={() => handleKeypad('2')}
                  className="bg-primary-container text-on-primary-container brutalist-button-primary font-numeral-lg text-headline-lg sm:text-numeral-lg font-bold rounded"
                >
                  2
                </button>
                <button
                  onClick={() => handleKeypad('3')}
                  className="bg-primary-container text-on-primary-container brutalist-button-primary font-numeral-lg text-headline-lg sm:text-numeral-lg font-bold rounded"
                >
                  3
                </button>
                <button
                  onClick={() => {
                    setInputVal(grandTotal.toFixed(2));
                    setTenderedAmount(grandTotal);
                  }}
                  className="bg-surface-container-lowest brutalist-button font-headline-sm text-label-lg sm:text-headline-sm font-bold rounded"
                >
                  All
                </button>

                <button
                  onClick={() => handleKeypad('4')}
                  className="bg-primary-container text-on-primary-container brutalist-button-primary font-numeral-lg text-headline-lg sm:text-numeral-lg font-bold rounded"
                >
                  4
                </button>
                <button
                  onClick={() => handleKeypad('5')}
                  className="bg-primary-container text-on-primary-container brutalist-button-primary font-numeral-lg text-headline-lg sm:text-numeral-lg font-bold rounded"
                >
                  5
                </button>
                <button
                  onClick={() => handleKeypad('6')}
                  className="bg-primary-container text-on-primary-container brutalist-button-primary font-numeral-lg text-headline-lg sm:text-numeral-lg font-bold rounded"
                >
                  6
                </button>
                <button
                  onClick={() => showToast('Split by Item mode enabled')}
                  className="bg-surface-container-lowest brutalist-button font-label-md text-label-md sm:whitespace-nowrap flex items-center justify-center text-center font-bold rounded"
                >
                  Split by<br />Item
                </button>

                <button
                  onClick={() => handleKeypad('7')}
                  className="bg-primary-container text-on-primary-container brutalist-button-primary font-numeral-lg text-headline-lg sm:text-numeral-lg font-bold rounded"
                >
                  7
                </button>
                <button
                  onClick={() => handleKeypad('8')}
                  className="bg-primary-container text-on-primary-container brutalist-button-primary font-numeral-lg text-headline-lg sm:text-numeral-lg font-bold rounded"
                >
                  8
                </button>
                <button
                  onClick={() => handleKeypad('9')}
                  className="bg-primary-container text-on-primary-container brutalist-button-primary font-numeral-lg text-headline-lg sm:text-numeral-lg font-bold rounded"
                >
                  9
                </button>
                <button
                  onClick={() => showToast(`Change due: $${changeDue.toFixed(2)}`)}
                  className="bg-surface-container-lowest brutalist-button font-label-md text-label-md flex items-center justify-center text-center font-bold rounded"
                >
                  Change<br />Due
                </button>

                <button
                  onClick={() => handleKeypad('.')}
                  className="bg-primary-container text-on-primary-container brutalist-button-primary font-numeral-lg text-headline-lg sm:text-numeral-lg font-bold rounded"
                >
                  .
                </button>
                <button
                  onClick={() => handleKeypad('0')}
                  className="bg-primary-container text-on-primary-container brutalist-button-primary font-numeral-lg text-headline-lg sm:text-numeral-lg font-bold rounded"
                >
                  0
                </button>
                <button
                  onClick={handleBackspace}
                  className="bg-primary-container text-on-primary-container brutalist-button-primary flex items-center justify-center rounded"
                >
                  <span className="material-symbols-outlined font-display-lg text-headline-lg sm:text-display-lg">
                    backspace
                  </span>
                </button>
                <button
                  onClick={() => showToast(`Remaining balance: $${(grandTotal - currentTendered).toFixed(2)}`)}
                  className="bg-surface-container-lowest brutalist-button font-label-md text-label-md font-bold rounded"
                >
                  Balance
                </button>
              </div>
            </div>

            {/* Right: Payment Methods */}
            <div className="lg:w-48 grid grid-cols-2 lg:flex lg:flex-col gap-gutter shrink-0 mt-4 lg:mt-0">
              <button
                onClick={() => handleCompletePayment('Cash')}
                className="flex-1 min-h-[70px] bg-primary text-on-primary border-b-4 border-on-primary-fixed-variant font-headline-md text-label-lg sm:text-headline-md flex flex-col items-center justify-center gap-1 hover:opacity-95 font-bold rounded shadow-sm transition-all active:border-b-0 active:translate-y-1"
              >
                <span className="material-symbols-outlined text-headline-lg sm:text-display-lg">
                  payments
                </span>
                Cash
              </button>
              <button
                onClick={() => handleCompletePayment('Card')}
                className="flex-1 min-h-[70px] bg-secondary text-on-secondary border-b-4 border-on-secondary-fixed-variant font-headline-md text-label-lg sm:text-headline-md flex flex-col items-center justify-center gap-1 hover:opacity-95 font-bold rounded shadow-sm transition-all active:border-b-0 active:translate-y-1"
              >
                <span className="material-symbols-outlined text-headline-lg sm:text-display-lg">
                  credit_card
                </span>
                Credit Card
              </button>
              <button
                onClick={() => handleCompletePayment('MoMo')}
                className="flex-1 min-h-[70px] bg-tertiary text-on-tertiary border-b-4 border-on-tertiary-fixed-variant font-headline-md text-label-lg sm:text-headline-md flex flex-col items-center justify-center gap-1 hover:opacity-95 font-bold rounded shadow-sm transition-all active:border-b-0 active:translate-y-1"
              >
                <span className="material-symbols-outlined text-headline-lg sm:text-display-lg">
                  smartphone
                </span>
                Mobile Money
              </button>
              <button
                onClick={() => handleCompletePayment('Credit Acc')}
                className="flex-1 min-h-[70px] bg-surface-container-lowest border-2 border-outline-variant text-on-surface font-headline-sm text-label-lg sm:text-headline-sm flex flex-col items-center justify-center gap-1 hover:bg-surface-variant font-bold text-center rounded shadow-sm transition-all"
              >
                <span className="material-symbols-outlined text-headline-lg sm:text-display-lg">
                  account_box
                </span>
                Customer Acct
              </button>
              <button
                onClick={() => navigateTo('pos', 'push_back')}
                className="col-span-2 lg:col-span-1 min-h-[50px] bg-error text-on-error border-b-4 border-on-error-container font-headline-lg text-headline-lg flex-1 font-bold rounded shadow-sm transition-all active:border-b-0 active:translate-y-1"
              >
                Close
              </button>
            </div>
          </div>

          {/* Bottom Action Bar */}
          <div className="flex flex-wrap sm:flex-nowrap gap-gutter h-auto sm:h-16 shrink-0 pb-2 md:pb-0 mt-4">
            <button
              onClick={() => showToast('Applied 10% Trade Discount')}
              className="w-full sm:flex-1 py-4 sm:py-0 bg-primary-container text-on-primary-container border-2 border-primary/20 font-headline-sm text-label-lg sm:text-headline-sm font-bold rounded shadow-sm hover:bg-primary/10 transition"
            >
              Discount %
            </button>
            <button
              onClick={() => setShowReceiptModal(true)}
              className="w-full sm:flex-1 py-4 sm:py-0 bg-primary text-on-primary border-b-4 border-on-primary-fixed-variant font-headline-sm text-label-lg sm:text-headline-sm font-bold rounded shadow-md hover:opacity-95 transition active:border-b-0 active:translate-y-1"
            >
              <span className="material-symbols-outlined">receipt</span>
              Thermal Receipt
            </button>
            <button
              onClick={() => setShowReceiptModal(true)}
              className="w-full sm:flex-1 py-4 sm:py-0 bg-surface-container-high border-2 border-outline-variant font-headline-sm text-label-lg sm:text-headline-sm text-on-surface font-bold rounded shadow-sm hover:bg-surface-container-lowest transition"
            >
              <span className="material-symbols-outlined">print</span>
              Print Bill
            </button>
          </div>
        </section>
      </main>

      {showReceiptModal && (
        <div className="receipt-modal-overlay fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <div className="receipt-modal-card w-full max-w-lg overflow-hidden rounded-[32px] border-2 border-outline bg-[#fffbeb] shadow-[0_20px_80px_rgba(0,0,0,0.25)]">
            <div className="receipt-printable p-4 font-mono text-[13px] leading-5 text-on-surface whitespace-pre-wrap bg-white min-h-[540px]">
              <div className="text-center uppercase tracking-[0.3em] font-black mb-2">*** TEXPOS HARDWARE & SUPPLY ***</div>
              <div className="text-center text-on-surface-variant text-[11px] mb-2">Industrial Branch #01</div>
              <div className="text-center text-on-surface-variant text-[11px] mb-2">104 Industrial Parkway, Sector 4</div>
              <div className="text-center text-on-surface-variant text-[11px] mb-3">Tel: (555) 019-2834 | Tax ID: 89-320491</div>
              <div className="text-center uppercase tracking-[0.18em] font-semibold text-[11px] mb-4">Thermal Printer Output Preview</div>
              <div className="border-t border-b border-dashed border-outline py-2 mb-3">
                <div className="flex justify-between text-[12px]">
                  <span>Invoice: #{receiptReference}</span>
                  <span>Date: {receiptDateText}</span>
                </div>
                <div className="flex justify-between text-[12px] mt-1">
                  <span>Time: {receiptTimeText}</span>
                  <span>Table: {selectedTable}</span>
                </div>
                <div className="mt-1 text-[12px]">Customer: {activeCustomer ? activeCustomer.name : 'Walk-In Customer'}</div>
              </div>
              <div className="flex justify-between uppercase tracking-[0.15em] text-[11px] font-semibold mb-2">
                <span>QTY ITEM</span>
                <span>AMT</span>
              </div>
              <div className="space-y-1 text-[12px]">
                {cart.map((item, idx) => {
                  const qtyLabel = `${item.quantity}x`;
                  const itemName = item.product.name.length > 24 ? `${item.product.name.slice(0, 24)}…` : item.product.name;
                  const lineAmount = ((item.customPrice ?? item.product.price) * item.quantity).toFixed(2);
                  return (
                    <div key={idx} className="flex justify-between">
                      <span>{qtyLabel} {itemName}</span>
                      <span className="font-semibold">${lineAmount}</span>
                    </div>
                  );
                })}
              </div>
              <div className="border-t border-dashed border-outline mt-4 pt-3 text-[12px]">
                <div className="flex justify-between mb-1">
                  <span>Subtotal:</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between mb-1">
                  <span>Tax (8%):</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between mb-1 font-bold">
                  <span>Total Due:</span>
                  <span>${grandTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between mb-1">
                  <span>Tendered:</span>
                  <span>${currentTendered.toFixed(2)}</span>
                </div>
                <div className="flex justify-between mb-1">
                  <span>Change Due:</span>
                  <span>${changeDue.toFixed(2)}</span>
                </div>
              </div>
              <div className="text-center mt-4 text-[12px] tracking-[0.18em] uppercase">
                <div className="inline-block px-6 py-3 border border-outline rounded-sm">||| || ||| |||| |</div>
              </div>
              <div className="text-center text-[11px] text-on-surface-variant mt-3">*{receiptReference}*</div>
              <div className="border-t border-dashed border-outline mt-4 pt-3 text-[11px] text-center text-on-surface-variant">
                <div>Thank you for shopping with Texpos Hardware!</div>
                <div>Keep this receipt for returns within 30 days.</div>
              </div>
            </div>
            <div className="flex gap-3 border-t border-outline bg-surface-container-lowest p-4 print-hidden">
              <button
                onClick={handlePrint}
                className="flex-1 bg-surface text-on-surface rounded-lg border border-outline-variant px-4 py-3 font-semibold hover:bg-surface-container-high transition"
              >
                <span className="material-symbols-outlined align-middle">print</span>
                <span className="ml-2">Print</span>
              </button>
              <button
                onClick={() => setShowReceiptModal(false)}
                className="flex-1 bg-primary text-on-primary rounded-lg px-4 py-3 font-semibold hover:opacity-95 transition"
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
