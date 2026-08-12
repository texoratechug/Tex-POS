import React, { useMemo, useState } from 'react';
import { usePOS } from '../context/POSContext';
import { Ticket } from '../types';

const TEXPOS_LOGO = 'https://lh3.googleusercontent.com/aida-public/AB6AXuCosi2gwQn-ljjD91KrFrfm4gTKzEgZKWVLnfj7bC_Kc889LatLbQo44h1OcWY5dt2TwTWKDPLGW0n5dq-w7XNh2EN9sT3vYaE1Pp-hEH0ONzDg_-QJ6dIRUaOSz-vgeJ9MZ6LZIBprux8eG_7mj4JvHaWeUlE3hBOMMERA67aCgpA7_7oZftJDWnKo2o8_6cnWMCdJHZELNdOwskFT96BRsAG9UuYP2yxqfngJuoTV6-ExL5Yme7L_JiP4RZLvSnstTw';

export const TicketsScreen: React.FC = () => {
  const { currentScreen, currentUser, navigateTo, tickets, showToast, updateTicket, addTicket } = usePOS();
  const [filterStatus, setFilterStatus] = useState<'open' | 'closed' | 'all'>('open');
  const [search, setSearch] = useState('');
  const [selectedTicket, setSelectedTicket] = useState<Ticket | null>(null);
  const [ticketAction, setTicketAction] = useState<'view' | 'edit' | 'split' | null>('view');
  const [editNote, setEditNote] = useState('');
  const [splitTicket, setSplitTicket] = useState<Ticket | null>(null);

  const isAdminAccess = currentUser.role === 'Admin' || currentUser.role === 'Manager';

  const filteredTickets = useMemo(() => {
    return tickets.filter(ticket => {
      const matchesSearch =
        ticket.number.toLowerCase().includes(search.toLowerCase()) ||
        ticket.user.toLowerCase().includes(search.toLowerCase()) ||
        (ticket.customer && ticket.customer.toLowerCase().includes(search.toLowerCase()));

      if (filterStatus === 'open') {
        return matchesSearch && (ticket.opCls === 'Open' || ticket.status === 'Open' || ticket.status === 'Pending');
      }
      if (filterStatus === 'closed') {
        return matchesSearch && (ticket.opCls === 'Closed' || ticket.status === 'Closed' || ticket.status === 'Paid');
      }
      return matchesSearch;
    });
  }, [filterStatus, search, tickets]);

  const totalSelected = filteredTickets.reduce((sum, ticket) => sum + ticket.total, 0);

  const handleTicketAction = (action: 'view' | 'edit' | 'split' | 'close', ticket: Ticket) => {
    if (action === 'close') {
      updateTicket(ticket.id, { status: 'Closed', opCls: 'Closed' });
      showToast(`${ticket.number} has been closed.`);
      return;
    }

    if (action === 'split') {
      if (ticket.items.length < 2) {
        showToast(`Ticket ${ticket.number} cannot be split further.`);
        return;
      }
      setSelectedTicket(ticket);
      setTicketAction('split');
      setSplitTicket(ticket);
      showToast(`Preparing split for ${ticket.number}.`);
      return;
    }

    setSelectedTicket(ticket);
    setTicketAction(action);
    setEditNote(ticket.note || '');
    showToast(action === 'view' ? `Viewing ${ticket.number}` : `Editing ${ticket.number}`);
  };

  const closeTicketModal = () => {
    setSelectedTicket(null);
    setTicketAction(null);
    setSplitTicket(null);
  };

  const saveTicketNote = () => {
    if (!selectedTicket) return;
    updateTicket(selectedTicket.id, { note: editNote });
    showToast(`Ticket ${selectedTicket.number} note updated.`);
    closeTicketModal();
  };

  const executeSplitTicket = () => {
    if (!splitTicket) return;
    const items = splitTicket.items;
    const half = Math.ceil(items.length / 2);
    const firstItems = items.slice(0, half);
    const secondItems = items.slice(half);

    if (secondItems.length === 0) {
      showToast('No splitable items found.');
      return;
    }

    const firstTotal = Number(firstItems.reduce((sum, item) => sum + item.price * item.qty, 0).toFixed(2));
    const secondTotal = Number(secondItems.reduce((sum, item) => sum + item.price * item.qty, 0).toFixed(2));

    updateTicket(splitTicket.id, {
      items: firstItems,
      total: firstTotal,
      note: `${splitTicket.note || ''} • Split part 1`.trim(),
      status: 'Open',
      opCls: 'Open',
    });

    addTicket({
      ...splitTicket,
      id: `t_${Date.now()}`,
      number: `#TRX-${Math.floor(1000 + Math.random() * 9000)}`,
      items: secondItems,
      total: secondTotal,
      status: 'Open',
      opCls: 'Open',
      note: `${splitTicket.note || ''} • Split part 2`.trim(),
      date: new Date().toLocaleDateString('en-GB'),
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    });

    showToast(`${splitTicket.number} split into two tickets.`);
    closeTicketModal();
  };

  return (
    <div className="bg-surface text-on-surface min-h-screen flex flex-col pb-20 md:pb-24 select-none app-shell">
      <header className="bg-surface-container-lowest text-on-surface border-b-2 border-outline flex flex-wrap items-center justify-between gap-3 px-margin py-4 min-h-[84px] w-full fixed top-0 left-0 z-40 shrink-0">
        <div className="flex items-center gap-4 -mt-1">
          <img alt="TEXPOS Logo" src={TEXPOS_LOGO} className="h-16 md:h-20 w-auto" />
          <div>
            <p className="font-label-lg text-label-lg uppercase tracking-[0.32em] text-on-surface-variant">
              TEXPOS
            </p>
            <div className="font-display-lg text-display-lg font-black text-primary tracking-tight">
              Ticket Operations
            </div>
            <div className="font-body-md text-body-md text-on-surface-variant mt-1 font-semibold">
              Review, split, and close active sales
            </div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => navigateTo(currentScreen, 'push_back')}
            className="inline-flex items-center gap-2 rounded-lg border border-outline-variant bg-surface-container-lowest px-3 py-2 text-on-surface transition hover:bg-surface-container-high"
          >
            <span className="material-symbols-outlined text-[18px]">arrow_back</span>
            <span className="font-label-lg text-label-lg">Back</span>
          </button>
          <button
            type="button"
            onClick={() => navigateTo('main_menu', 'push_back')}
            className="inline-flex items-center gap-2 rounded-lg border border-primary/30 bg-primary-container px-3 py-2 text-on-primary-container transition hover:opacity-90"
          >
            <span className="material-symbols-outlined text-[18px]">home</span>
            <span className="font-label-lg text-label-lg">Main Menu</span>
          </button>
          <span className="font-body-md text-on-surface hidden sm:inline"></span>
          <button
            type="button"
            onClick={() => navigateTo('main_menu', 'push_back')}
            className="material-symbols-outlined cursor-pointer hover:bg-surface-variant p-2 rounded transition-colors text-3xl"
            title="Main Menu"
          >
            account_circle
          </button>
        </div>
      </header>

      <main className="screen-header-offset flex-1 flex flex-col p-margin gap-unit max-w-screen-2xl mx-auto w-full pb-18">
        <div className="bg-surface-container-lowest p-gutter rounded-DEFAULT border-2 border-outline-variant flex flex-col md:flex-row gap-gutter shadow-sm">
          <div className="flex flex-1 gap-gutter flex-wrap md:flex-nowrap">
            <div className="relative flex-1 min-w-[180px]">
              <input
                aria-label="Start Date"
                className="w-full h-touch-target-min font-body-lg text-body-lg border-2 border-outline-variant focus:border-primary focus:ring-0 rounded-DEFAULT px-4 py-2"
                type="text"
                defaultValue="07/08/2026"
              />
              <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-outline-variant cursor-pointer">calendar_month</span>
            </div>
            <div className="relative flex-1 min-w-[180px]">
              <input
                aria-label="End Date"
                className="w-full h-touch-target-min font-body-lg text-body-lg border-2 border-outline-variant focus:border-primary focus:ring-0 rounded-DEFAULT px-4 py-2"
                type="text"
                defaultValue="07/08/2026"
              />
              <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-outline-variant cursor-pointer">calendar_month</span>
            </div>
          </div>

          <div className="flex gap-gutter items-center flex-wrap">
            <button
              type="button"
              aria-label="Previous Day"
              onClick={() => showToast('Date range moved back one day.')}
              className="h-touch-target-min px-4 border-2 border-outline-variant bg-surface hover:bg-surface-variant rounded-DEFAULT active:bg-surface-container-highest transition-colors flex items-center justify-center"
            >
              <span className="material-symbols-outlined">chevron_left</span>
              <span className="material-symbols-outlined -ml-2">chevron_left</span>
            </button>
            <button
              type="button"
              aria-label="Next Day"
              onClick={() => showToast('Date range moved forward one day.')}
              className="h-touch-target-min px-4 border-2 border-outline-variant bg-surface hover:bg-surface-variant rounded-DEFAULT active:bg-surface-container-highest transition-colors flex items-center justify-center"
            >
              <span className="material-symbols-outlined">chevron_right</span>
              <span className="material-symbols-outlined -ml-2">chevron_right</span>
            </button>
            <button
              type="button"
              onClick={() => showToast('Ticket list refreshed.')}
              className="h-touch-target-min px-6 bg-surface-container-lowest border-2 border-outline-variant font-label-lg text-label-lg hover:bg-surface-variant active:bg-surface-container-highest rounded-DEFAULT transition-colors font-bold"
            >
              Refresh
            </button>
          </div>
        </div>

        <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center">
          <select
            value={filterStatus}
            onChange={e => setFilterStatus(e.target.value as 'open' | 'closed' | 'all')}
            className="w-full md:max-w-[260px] h-10 border-2 border-outline-variant bg-surface-container-lowest font-body-md text-body-md rounded-DEFAULT px-3 py-1 focus:border-primary focus:ring-0 font-bold"
          >
            <option value="open">Open Tickets Only</option>
            <option value="closed">Closed Tickets</option>
            <option value="all">All Tickets</option>
          </select>

          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={() => navigateTo('pos', 'push')} className="rounded-DEFAULT border border-outline-variant bg-surface-container-high px-3 py-2 font-label-lg text-label-lg text-on-surface transition hover:bg-surface-container-highest">Open POS</button>
            {isAdminAccess && (
              <button type="button" onClick={() => navigateTo('inventory', 'push')} className="rounded-DEFAULT border border-outline-variant bg-surface-container-high px-3 py-2 font-label-lg text-label-lg text-on-surface transition hover:bg-surface-container-highest">Inventory</button>
            )}
            <button type="button" onClick={() => showToast('Ticket actions ready for review.')} className="rounded-DEFAULT border border-primary/30 bg-primary-container px-3 py-2 font-label-lg text-label-lg text-on-primary-container transition hover:opacity-90">Review Actions</button>
          </div>
        </div>

        <div className="flex-1 bg-surface-container-lowest border-2 border-outline-variant rounded-DEFAULT flex flex-col overflow-hidden min-h-100">
          <div className="overflow-x-auto">
            <div className="min-w-[980px]">
              <div className="grid grid-cols-[1.05fr_0.95fr_0.8fr_0.7fr_0.9fr_1.2fr_0.75fr_1fr_0.95fr] bg-surface-variant border-b-2 border-outline-variant font-label-md text-label-md uppercase text-on-surface-variant tracking-wider font-bold">
                <div className="px-3 py-2 border-r-2 border-outline-variant/30 flex items-center">Ticket Type</div>
                <div className="px-3 py-2 border-r-2 border-outline-variant/30 flex items-center">Number</div>
                <div className="px-3 py-2 border-r-2 border-outline-variant/30 flex items-center">Date</div>
                <div className="px-3 py-2 border-r-2 border-outline-variant/30 flex items-center">Op-Cls</div>
                <div className="px-3 py-2 border-r-2 border-outline-variant/30 flex items-center">User</div>
                <div className="px-3 py-2 border-r-2 border-outline-variant/30 flex items-center">Ticket Note</div>
                <div className="px-3 py-2 border-r-2 border-outline-variant/30 flex items-center justify-end">Total</div>
                <div className="px-3 py-2 border-r-2 border-outline-variant/30 flex items-center">Customer</div>
                <div className="px-3 py-2 flex items-center">Actions</div>
              </div>

              <div className="flex-1 overflow-auto bg-surface-container-lowest relative">
                {filteredTickets.map((ticket, idx) => (
                  <div
                    key={ticket.id}
                    onClick={() => handleTicketAction('view', ticket)}
                    className={`grid grid-cols-[1.05fr_0.95fr_0.8fr_0.7fr_0.9fr_1.2fr_0.75fr_1fr_0.95fr] min-h-[56px] border-b border-outline-variant/20 hover:bg-surface-container-low transition-colors font-body-md text-body-md text-on-surface items-center cursor-pointer ${
                      idx % 2 === 1 ? 'bg-surface-bright' : ''
                    }`}
                  >
                    <div className="px-3 py-2 border-r border-outline-variant/20 truncate font-medium">{ticket.type}</div>
                    <div className="px-3 py-2 border-r border-outline-variant/20 truncate font-bold text-primary">{ticket.number}</div>
                    <div className="px-3 py-2 border-r border-outline-variant/20 truncate text-on-surface-variant">{ticket.time}</div>
                    <div className="px-3 py-2 border-r border-outline-variant/20 truncate font-semibold">{ticket.opCls}</div>
                    <div className="px-3 py-2 border-r border-outline-variant/20 truncate">{ticket.user}</div>
                    <div className="px-3 py-2 border-r border-outline-variant/20 truncate text-on-surface-variant">{ticket.note || '-'}</div>
                    <div className="px-3 py-2 border-r border-outline-variant/20 truncate text-right font-bold">{ticket.total.toFixed(2)}</div>
                    <div className="px-3 py-2 border-r border-outline-variant/20 truncate">{ticket.customer || 'Walk-in'}</div>
                    <div className="px-3 py-2 flex flex-wrap gap-2" onClick={event => event.stopPropagation()}>
                      <button type="button" onClick={() => handleTicketAction('view', ticket)} className="rounded border border-outline-variant bg-surface-container-high px-2 py-1 font-label-md text-label-md">View</button>
                      <button type="button" onClick={() => handleTicketAction('edit', ticket)} className="rounded border border-outline-variant bg-surface-container-high px-2 py-1 font-label-md text-label-md">Edit</button>
                      <button type="button" onClick={() => handleTicketAction('split', ticket)} className="rounded border border-primary/30 bg-primary-container px-2 py-1 font-label-md text-label-md">Split</button>
                      <button type="button" onClick={() => handleTicketAction('close', ticket)} className="rounded border border-error/30 bg-error-container px-2 py-1 font-label-md text-label-md text-error">Close</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="h-touch-target-min border-t-2 border-outline-variant bg-surface-container flex items-center justify-between px-gutter font-headline-sm text-headline-sm">
            <div className="text-on-surface-variant font-bold">Total Selected</div>
            <div className="font-bold text-on-surface bg-surface-container-lowest px-4 py-1 border-2 border-outline-variant rounded-sm">{totalSelected.toFixed(2)}</div>
          </div>
        </div>
      </main>

      {selectedTicket && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 p-4">
          <div className="w-full max-w-md rounded-2xl border border-outline-variant bg-surface-container-lowest p-5 shadow-2xl">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-label-lg text-label-lg uppercase tracking-[0.24em] text-on-surface-variant">Ticket Details</p>
                <h3 className="font-headline-md text-headline-md font-bold text-primary">{selectedTicket.number}</h3>
              </div>
              <button type="button" onClick={closeTicketModal} className="rounded-full border border-outline-variant p-2">✕</button>
            </div>

            <div className="mt-4 space-y-2 text-sm">
              <div className="flex justify-between"><span className="text-on-surface-variant">Customer</span><span className="font-semibold">{selectedTicket.customer || 'Walk-in'}</span></div>
              <div className="flex justify-between"><span className="text-on-surface-variant">Table</span><span className="font-semibold">{selectedTicket.table || '-'}</span></div>
              <div className="flex justify-between"><span className="text-on-surface-variant">Status</span><span className="font-semibold">{selectedTicket.status}</span></div>
              <div className="flex justify-between"><span className="text-on-surface-variant">Total</span><span className="font-semibold">${selectedTicket.total.toFixed(2)}</span></div>
              <div className="rounded-lg border border-outline-variant bg-surface-container p-3 text-on-surface-variant">{selectedTicket.note || 'No note entered.'}</div>
            </div>

            {ticketAction === 'edit' ? (
              <div className="space-y-3">
                <label className="block">
                  <span className="font-label-md text-label-md text-on-surface-variant">Ticket Note</span>
                  <textarea
                    value={editNote}
                    onChange={e => setEditNote(e.target.value)}
                    className="mt-2 w-full rounded-lg border-2 border-outline-variant bg-surface p-3 font-body-md text-body-md"
                    rows={4}
                  />
                </label>
                <div className="flex gap-2 flex-wrap">
                  <button type="button" onClick={saveTicketNote} className="rounded-lg border border-primary/30 bg-primary-container px-3 py-2 font-label-lg text-label-lg text-on-primary-container">Save Note</button>
                  <button type="button" onClick={closeTicketModal} className="rounded-lg border border-outline-variant bg-surface px-3 py-2 font-label-lg text-label-lg">Close</button>
                </div>
              </div>
            ) : ticketAction === 'split' ? (
              <div className="space-y-3">
                <p className="text-on-surface-variant">Split this ticket into two parts. The first part keeps the first half of the line items.</p>
                <div className="flex gap-2 flex-wrap">
                  <button type="button" onClick={executeSplitTicket} className="rounded-lg border border-primary/30 bg-primary-container px-3 py-2 font-label-lg text-label-lg text-on-primary-container">Confirm Split</button>
                  <button type="button" onClick={closeTicketModal} className="rounded-lg border border-outline-variant bg-surface px-3 py-2 font-label-lg text-label-lg">Cancel</button>
                </div>
              </div>
            ) : (
              <div className="mt-5 flex flex-wrap gap-2">
                <button type="button" onClick={() => handleTicketAction('edit', selectedTicket)} className="rounded-lg border border-outline-variant bg-surface-container-high px-3 py-2 font-label-lg text-label-lg">Edit</button>
                <button type="button" onClick={() => handleTicketAction('split', selectedTicket)} className="rounded-lg border border-primary/30 bg-primary-container px-3 py-2 font-label-lg text-label-lg text-on-primary-container">Split</button>
                <button type="button" onClick={() => handleTicketAction('close', selectedTicket)} className="rounded-lg border border-error/30 bg-error-container px-3 py-2 font-label-lg text-label-lg text-error">Close</button>
              </div>
            )}
          </div>
        </div>
      )}

      <nav className="fixed bottom-0 left-0 w-full flex justify-around items-center py-2 px-gutter bg-surface-container-highest border-t-2 border-outline-variant z-50">
        <button type="button" onClick={() => navigateTo('pos', 'push')} className="flex flex-col items-center justify-center text-on-surface-variant px-4 py-1 hover:bg-surface-container-low transition-all">
          <span className="material-symbols-outlined">point_of_sale</span>
          <span className="font-label-md text-label-md mt-1">POS</span>
        </button>

        <button type="button" onClick={() => navigateTo('tickets', 'push')} className="flex flex-col items-center justify-center bg-primary-container text-on-primary-container rounded-xl px-4 py-1 border-b-2 border-on-primary-container font-bold">
          <span className="material-symbols-outlined">receipt_long</span>
          <span className="font-label-md text-label-md mt-1">Tickets</span>
        </button>

        {isAdminAccess && (
          <button type="button" onClick={() => navigateTo('inventory', 'push')} className="flex flex-col items-center justify-center text-on-surface-variant px-4 py-1 hover:bg-surface-container-low transition-all">
            <span className="material-symbols-outlined">inventory_2</span>
            <span className="font-label-md text-label-md mt-1">Inventory</span>
          </button>
        )}

        <button type="button" onClick={() => navigateTo('reports', 'push')} className="flex flex-col items-center justify-center text-on-surface-variant px-4 py-1 hover:bg-surface-container-low transition-all">
          <span className="material-symbols-outlined">assessment</span>
          <span className="font-label-md text-label-md mt-1">Reports</span>
        </button>

        <button type="button" onClick={() => navigateTo('manage', 'push')} className="flex flex-col items-center justify-center text-on-surface-variant px-4 py-1 hover:bg-surface-container-low transition-all">
          <span className="material-symbols-outlined">settings</span>
          <span className="font-label-md text-label-md mt-1">Settings</span>
        </button>
      </nav>
    </div>
  );
};
