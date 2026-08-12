import React, { useState } from 'react';
import { usePOS } from '../context/POSContext';

const TEXPOS_LOGO = 'https://lh3.googleusercontent.com/aida-public/AB6AXuCosi2gwQn-ljjD91KrFrfm4gTKzEgZKWVLnfj7bC_Kc889LatLbQo44h1OcWY5dt2TwTWKDPLGW0n5dq-w7XNh2EN9sT3vYaE1Pp-hEH0ONzDg_-QJ6dIRUaOSz-vgeJ9MZ6LZIBprux8eG_7mj4JvHaWeUlE3hBOMMERA67aCgpA7_7oZftJDWnKo2o8_6cnWMCdJHZELNdOwskFT96BRsAG9UuYP2yxqfngJuoTV6-ExL5Yme7L_JiP4RZLvSnstTw';

export const POSTerminalScreen: React.FC = () => {
  const {
    navigateTo,
    cart,
    addToCart,
    updateCartQuantity,
    updateCartItemPrice,
    removeFromCart,
    products,
    activeCustomer,
    setActiveCustomer,
    customers,
    ticketNote,
    setTicketNote,
    selectedTable,
    setSelectedTable,
    showToast,
  } = usePOS();

  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [keypadInput, setKeypadInput] = useState<string>('');
  const [showCustomerModal, setShowCustomerModal] = useState<boolean>(false);
  const [showNoteModal, setShowNoteModal] = useState<boolean>(false);
  const [showTableModal, setShowTableModal] = useState<boolean>(false);

  const categories = ['All', 'Cement', 'Roofing', 'Plumbing', 'Electrical', 'Tools', 'Timber', 'Fasteners', 'Safety'];

  const filteredProducts =
    selectedCategory === 'All'
      ? products
      : products.filter(p => p.category.toLowerCase() === selectedCategory.toLowerCase());

  const subtotal = cart.reduce(
    (sum, item) => sum + (item.voided ? 0 : (item.customPrice ?? item.product.price) * item.quantity),
    0
  );

  const handleKeypadPress = (val: string) => {
    if (val === 'C') {
      setKeypadInput('');
    } else {
      setKeypadInput(prev => prev + val);
    }
  };

  const handlePriceOverride = () => {
    if (!keypadInput) {
      showToast('Enter a price on keypad first');
      return;
    }
    const newPrice = parseFloat(keypadInput);
    if (isNaN(newPrice)) {
      showToast('Invalid price entered');
      return;
    }

    if (cart.length > 0) {
      const lastItem = cart[cart.length - 1];
      updateCartItemPrice(lastItem.product.id, newPrice);
      showToast(`Set price for ${lastItem.product.name} to $${newPrice.toFixed(2)}`);
      setKeypadInput('');
    }
  };

  return (
    <div className="bg-surface text-on-surface h-screen flex flex-col overflow-hidden select-none">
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
          <span className="font-body-md text-on-surface hidden sm:inline"></span>
          <button
            onClick={() => navigateTo('main_menu', 'push_back')}
            className="material-symbols-outlined cursor-pointer hover:bg-surface-variant p-2 rounded transition-colors text-3xl"
            data-icon="account_circle"
            title="Main Menu"
          >
            account_circle
          </button>
        </div>
      </header>

      {/* Main Layout Container */}
      <main className="screen-header-offset flex-1 flex flex-row overflow-hidden pb-[64px] md:pb-0">
        {/* Left Panel: Ticket Items & Totals */}
        <div className="w-full md:w-1/3 lg:w-[400px] flex flex-col border-r-2 border-outline-variant bg-surface-container-lowest shrink-0">
          {/* Action Toolbar */}
          <div className="flex flex-row w-full border-b-2 border-outline-variant bg-surface-container-low p-2 gap-2">
            <button
              onClick={() => setShowTableModal(true)}
              className="flex-1 flex flex-col items-center justify-center p-2 bg-surface-container-lowest border-2 border-outline hover:bg-surface-container-highest transition-colors active:scale-95"
            >
              <span className="font-label-md text-label-md text-on-surface-variant text-center font-bold">
                Change<br />Table
              </span>
            </button>
            <button
              onClick={() => setShowCustomerModal(true)}
              className="flex-1 flex flex-col items-center justify-center p-2 bg-surface-container-lowest border-2 border-outline hover:bg-surface-container-highest transition-colors active:scale-95"
            >
              <span className="font-label-md text-label-md text-on-surface-variant text-center font-bold">
                Select<br />Customer
              </span>
            </button>
            <button
              onClick={() => setShowNoteModal(true)}
              className="flex-1 flex flex-col items-center justify-center p-2 bg-surface-container-lowest border-2 border-outline hover:bg-surface-container-highest transition-colors active:scale-95"
            >
              <span className="font-label-md text-label-md text-on-surface-variant text-center font-bold">
                Ticket<br />Note
              </span>
            </button>
          </div>

          {/* Ticket Meta */}
          <div className="bg-surface-variant p-2 border-b border-outline-variant flex justify-between items-center text-xs font-bold text-on-surface-variant">
            <span>Ticket: T-8492 ({selectedTable})</span>
            <span>Customer: {activeCustomer ? activeCustomer.name : 'Walk-in'}</span>
          </div>

          {/* Cart Table */}
          <div className="flex-1 overflow-y-auto bg-surface-container-lowest">
            <div className="flex px-2 py-1 bg-surface-container text-on-surface-variant font-label-md text-label-md border-b border-outline-variant">
              <div className="w-16 text-center">Qty</div>
              <div className="flex-1">Item</div>
              <div className="w-20 text-right">Price</div>
            </div>

            {cart.length === 0 ? (
              <div className="p-8 text-center text-on-surface-variant italic">
                No items added. Click products on the right to build ticket.
              </div>
            ) : (
              cart.map((item, idx) => (
                <div
                  key={idx}
                  className={`flex px-2 py-2 items-center border-b border-surface-variant ${
                    idx % 2 === 0 ? 'bg-surface-container-lowest' : 'bg-[#F8FAFC]'
                  }`}
                >
                  <div className="w-16 flex items-center gap-1 justify-center">
                    <button
                      onClick={() => updateCartQuantity(item.product.id, item.quantity - 1)}
                      className="w-5 h-5 bg-surface-variant rounded flex items-center justify-center font-bold"
                    >
                      -
                    </button>
                    <span className="font-body-lg font-bold">{item.quantity}</span>
                    <button
                      onClick={() => updateCartQuantity(item.product.id, item.quantity + 1)}
                      className="w-5 h-5 bg-surface-variant rounded flex items-center justify-center font-bold"
                    >
                      +
                    </button>
                  </div>

                  <div className="flex-1 font-body-md text-body-md text-on-surface pl-2">
                    <div className="truncate font-medium">{item.product.name}</div>
                    {item.customPrice && (
                      <span className="text-xs text-secondary font-bold">
                        Custom: ${item.customPrice.toFixed(2)}
                      </span>
                    )}
                  </div>

                  <div className="w-20 text-right font-body-lg text-body-lg text-on-surface font-bold">
                    ${((item.customPrice ?? item.product.price) * item.quantity).toFixed(2)}
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Ticket Total & Checkout Settle Trigger */}
          <div className="bg-surface-container-lowest border-t-2 border-outline-variant p-4">
            <div className="flex justify-between items-center mb-2">
              <span className="font-headline-sm text-headline-sm text-on-surface font-bold">
                Total:
              </span>
              <span className="font-headline-lg text-headline-lg text-error font-black">
                ${subtotal.toFixed(2)}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 mt-2">
              <button
                onClick={() => navigateTo('checkout', 'push')}
                className="bg-primary text-on-primary font-headline-sm text-headline-sm py-4 border-b-4 border-on-primary-fixed-variant active:border-b-0 active:translate-y-1 transition-all flex justify-center items-center h-[64px] font-bold rounded"
              >
                Settle
              </button>
              <button
                onClick={() => {
                  showToast('Ticket charged to Customer Account Credit');
                  navigateTo('checkout', 'push');
                }}
                className="bg-error text-on-error font-headline-sm text-headline-sm py-4 border-b-4 border-on-error-container active:border-b-0 active:translate-y-1 transition-all flex justify-center items-center h-[64px] font-bold rounded"
              >
                Credit
              </button>
            </div>
          </div>
        </div>

        {/* Center Panel: Numeric Keypad & Quick Actions */}
        <div className="hidden md:flex md:w-1/4 flex-col border-r-2 border-outline-variant bg-surface-container p-2 shrink-0">
          <div className="mb-4">
            <div className="flex bg-surface-container-lowest border-2 border-outline h-12 items-center px-2 mb-2 rounded">
              <input
                className="w-full bg-transparent border-none focus:ring-0 font-numeral-lg text-numeral-lg text-on-surface text-right"
                placeholder="Qty / Price"
                value={keypadInput}
                onChange={e => setKeypadInput(e.target.value)}
              />
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => {
                  if (keypadInput && cart.length > 0) {
                    const qty = parseInt(keypadInput, 10);
                    if (!isNaN(qty)) {
                      updateCartQuantity(cart[cart.length - 1].product.id, qty);
                      setKeypadInput('');
                    }
                  }
                }}
                className="flex-1 h-12 bg-surface-container-lowest border-2 border-outline flex items-center justify-center hover:bg-surface-variant active:scale-95 rounded"
              >
                <span className="material-symbols-outlined text-on-surface font-bold">check</span>
              </button>
              <button
                onClick={() => setKeypadInput('')}
                className="flex-1 h-12 bg-surface-container-lowest border-2 border-outline flex items-center justify-center hover:bg-surface-variant active:scale-95 rounded"
              >
                <span className="material-symbols-outlined text-on-surface font-bold">close</span>
              </button>
            </div>
          </div>

          {/* Industrial Numpad */}
          <div className="grid grid-cols-3 gap-2 flex-1 auto-rows-fr">
            {['1', '2', '3', '4', '5', '6', '7', '8', '9', '.', '0', 'C'].map(btn => (
              <button
                key={btn}
                onClick={() => handleKeypadPress(btn)}
                className={`border-2 border-outline font-numeral-lg text-numeral-lg flex items-center justify-center hover:bg-surface-variant active:bg-surface-dim transition-colors border-b-4 rounded ${
                  btn === 'C'
                    ? 'bg-error text-on-error'
                    : 'bg-surface-container-lowest text-on-surface'
                }`}
              >
                {btn === 'C' ? 'CLEAR' : btn}
              </button>
            ))}
          </div>

          <button
            onClick={handlePriceOverride}
            className="mt-2 h-14 bg-tertiary-container text-on-tertiary-container font-headline-sm text-headline-sm border-b-4 border-on-tertiary-fixed-variant active:border-b-0 active:translate-y-1 transition-all rounded font-bold"
          >
            Price Override
          </button>
        </div>

        {/* Right Panel: Category Navigation & Product Matrix */}
        <div className="flex-1 flex flex-col bg-surface overflow-hidden">
          {/* Category Scroller */}
          <div className="flex overflow-x-auto p-2 gap-2 bg-surface-container border-b-2 border-outline-variant min-h-[72px] items-center shrink-0">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`font-headline-sm text-headline-sm px-6 py-3 min-w-[120px] text-center whitespace-nowrap active:brightness-90 transition-all border-b-4 rounded ${
                  selectedCategory === cat
                    ? 'bg-secondary text-on-secondary border-on-secondary-fixed-variant font-bold'
                    : 'bg-tertiary text-on-tertiary border-on-tertiary-fixed-variant opacity-80'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Product Matrix */}
          <div className="flex-1 p-2 overflow-y-auto">
            <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2 auto-rows-[110px]">
              {filteredProducts.map(p => (
                <button
                  key={p.id}
                  onClick={() => addToCart(p, 1)}
                  className="bg-secondary text-on-secondary flex flex-col items-center justify-center p-2 text-center border-b-4 border-on-secondary-fixed-variant active:border-b-0 active:translate-y-1 active:brightness-90 transition-all shadow-sm rounded"
                >
                  <span className="font-body-lg text-body-lg font-bold leading-tight mb-1 truncate w-full">
                    {p.name}
                  </span>
                  <span className="font-label-lg text-label-lg opacity-90">${p.price.toFixed(2)}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </main>

      {/* Customer Selection Modal */}
      {showCustomerModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-surface-container-lowest border-2 border-outline rounded-lg p-6 max-w-md w-full shadow-2xl">
            <h3 className="font-headline-md text-headline-md font-bold mb-4">Select Customer</h3>
            <div className="flex flex-col gap-2 max-h-64 overflow-y-auto mb-4">
              <button
                onClick={() => {
                  setActiveCustomer(null);
                  setShowCustomerModal(false);
                }}
                className="p-3 border text-left hover:bg-surface-variant font-medium rounded"
              >
                Walk-in Customer
              </button>
              {customers.map(c => (
                <button
                  key={c.id}
                  onClick={() => {
                    setActiveCustomer(c);
                    setShowCustomerModal(false);
                  }}
                  className="p-3 border text-left hover:bg-surface-variant flex justify-between font-medium rounded"
                >
                  <span>{c.name}</span>
                  <span className="text-error font-bold">${c.balance.toFixed(2)}</span>
                </button>
              ))}
            </div>
            <button
              onClick={() => setShowCustomerModal(false)}
              className="w-full bg-surface-container-high py-2 border font-bold rounded"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* Table Selector Modal */}
      {showTableModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-surface-container-lowest border-2 border-outline rounded-lg p-6 max-w-md w-full shadow-2xl">
            <h3 className="font-headline-md text-headline-md font-bold mb-4">Select Location / Bay</h3>
            <div className="grid grid-cols-2 gap-2 mb-4">
              {['Walk-In', 'Bay 1', 'Bay 2', 'Bay 3', 'Loading Dock A', 'Yard Area'].map(t => (
                <button
                  key={t}
                  onClick={() => {
                    setSelectedTable(t);
                    setShowTableModal(false);
                  }}
                  className="p-3 border font-bold hover:bg-primary hover:text-on-primary rounded text-center"
                >
                  {t}
                </button>
              ))}
            </div>
            <button
              onClick={() => setShowTableModal(false)}
              className="w-full bg-surface-container-high py-2 border font-bold rounded"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Note Modal */}
      {showNoteModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-surface-container-lowest border-2 border-outline rounded-lg p-6 max-w-md w-full shadow-2xl">
            <h3 className="font-headline-md text-headline-md font-bold mb-4">Ticket Note</h3>
            <textarea
              value={ticketNote}
              onChange={e => setTicketNote(e.target.value)}
              className="w-full border-2 border-outline p-3 rounded mb-4 font-body-lg"
              rows={3}
              placeholder="Enter special instructions or notes..."
            />
            <button
              onClick={() => setShowNoteModal(false)}
              className="w-full bg-primary text-on-primary py-3 font-bold rounded"
            >
              Save Note
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
