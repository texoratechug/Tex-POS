import React, { useState } from 'react';
import { usePOS } from '../context/POSContext';
import { Product } from '../types';

const TEXPOS_LOGO = 'https://lh3.googleusercontent.com/aida-public/AB6AXuCosi2gwQn-ljjD91KrFrfm4gTKzEgZKWVLnfj7bC_Kc889LatLbQo44h1OcWY5dt2TwTWKDPLGW0n5dq-w7XNh2EN9sT3vYaE1Pp-hEH0ONzDg_-QJ6dIRUaOSz-vgeJ9MZ6LZIBprux8eG_7mj4JvHaWeUlE3hBOMMERA67aCgpA7_7oZftJDWnKo2o8_6cnWMCdJHZELNdOwskFT96BRsAG9UuYP2yxqfngJuoTV6-ExL5Yme7L_JiP4RZLvSnstTw';

export const InventoryScreen: React.FC = () => {
  const { currentScreen, navigateTo, products, addProduct, updateProduct, showToast } = usePOS();
  const [search, setSearch] = useState('');
  const [selectedCat, setSelectedCat] = useState('All');
  const [showAddModal, setShowAddModal] = useState(false);

  // New product form
  const [newName, setNewName] = useState('');
  const [newSku, setNewSku] = useState('');
  const [newCat, setNewCat] = useState('Cement');
  const [newPrice, setNewPrice] = useState('15.00');
  const [newStock, setNewStock] = useState('100');

  const filtered = products.filter(p => {
    const matchesSearch =
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.sku.toLowerCase().includes(search.toLowerCase());
    const matchesCat = selectedCat === 'All' || p.category.toLowerCase() === selectedCat.toLowerCase();
    return matchesSearch && matchesCat;
  });

  const handleCreateProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName || !newSku) {
      showToast('Please enter Name and SKU');
      return;
    }
    const newP: Product = {
      id: 'p_' + Date.now(),
      sku: newSku,
      name: newName,
      category: newCat,
      price: parseFloat(newPrice) || 0,
      stock: parseInt(newStock, 10) || 0,
      unit: 'pcs',
      status: parseInt(newStock, 10) < 20 ? 'Low Stock' : 'In Stock',
    };
    addProduct(newP);
    setShowAddModal(false);
    setNewName('');
    setNewSku('');
  };

  const adjustStock = (p: Product, delta: number) => {
    const updatedStock = Math.max(0, p.stock + delta);
    const updatedP: Product = {
      ...p,
      stock: updatedStock,
      status: updatedStock === 0 ? 'Out of Stock' : updatedStock < 20 ? 'Low Stock' : 'In Stock',
    };
    updateProduct(updatedP);
  };

  return (
    <div className="bg-background text-on-background min-h-screen flex flex-col font-body-md select-none">
      {/* TopAppBar */}
      <header className="bg-surface-container-lowest text-on-surface border-b-2 border-outline flex flex-wrap items-center justify-between gap-3 px-margin py-4 min-h-[84px] w-full z-50 fixed top-0 left-0">
        <div className="flex items-center gap-4 -mt-1">
          <img alt="TEXPOS Logo" src={TEXPOS_LOGO} className="h-16 md:h-20 w-auto" />
          <div>
            <p className="font-label-lg text-label-lg uppercase tracking-[0.32em] text-on-surface-variant font-semibold">
              TEXPOS
            </p>
            <div className="font-display-lg text-display-lg font-black text-primary tracking-tight">
              Inventory Control
            </div>
            <div className="font-body-md text-body-md text-on-surface mt-1 font-semibold">
              Stock movement and replenishment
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
          <button
            onClick={() => setShowAddModal(true)}
            className="inline-flex items-center gap-2 rounded-lg border border-on-secondary-fixed-variant bg-secondary text-on-secondary px-4 py-2 font-semibold hover:opacity-90 transition-all shadow-sm"
          >
            <span className="material-symbols-outlined">add</span>
            <span className="font-label-lg text-label-lg">Add Product</span>
          </button>
        </div>
      </header>

      <main className="screen-header-offset flex-1 p-margin md:p-8 max-w-7xl mx-auto w-full flex flex-col gap-margin">
        {/* Filters Bar */}
        <div className="bg-surface-container-lowest border-2 border-outline-variant p-4 rounded-DEFAULT flex flex-col sm:flex-row gap-4 items-center justify-between shadow-sm">
          <div className="flex-1 w-full sm:w-auto relative">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline-variant">
              search
            </span>
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search by SKU or item name..."
              className="w-full pl-10 pr-4 py-2 border-2 border-outline rounded font-body-lg focus:border-primary focus:ring-0"
            />
          </div>

          <div className="flex gap-2 w-full sm:w-auto overflow-x-auto">
            {['All', 'Cement', 'Roofing', 'Plumbing', 'Electrical', 'Tools', 'Timber', 'Safety'].map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCat(cat)}
                className={`px-4 py-2 font-bold rounded border ${
                  selectedCat === cat
                    ? 'bg-primary text-on-primary border-primary'
                    : 'bg-surface-container text-on-surface border-outline-variant'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Inventory Table */}
        <div className="bg-surface-container-lowest border-2 border-outline-variant rounded-DEFAULT overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-surface-variant border-b-2 border-outline text-on-surface-variant font-label-lg uppercase">
                  <th className="p-4">SKU</th>
                  <th className="p-4">Product Name</th>
                  <th className="p-4">Category</th>
                  <th className="p-4 text-right">Price</th>
                  <th className="p-4 text-center">Stock Level</th>
                  <th className="p-4 text-center">Status</th>
                  <th className="p-4 text-center">Adjust Stock</th>
                </tr>
              </thead>
              <tbody className="font-body-lg text-body-lg">
                {filtered.map((p, idx) => (
                  <tr
                    key={p.id}
                    className={`border-b border-outline-variant hover:bg-surface-bright ${
                      idx % 2 === 0 ? 'bg-surface-container-lowest' : 'bg-surface'
                    }`}
                  >
                    <td className="p-4 font-bold text-primary">{p.sku}</td>
                    <td className="p-4 font-semibold">{p.name}</td>
                    <td className="p-4 text-on-surface-variant">{p.category}</td>
                    <td className="p-4 text-right font-bold">${p.price.toFixed(2)}</td>
                    <td className="p-4 text-center font-black text-xl">{p.stock}</td>
                    <td className="p-4 text-center">
                      <span
                        className={`px-3 py-1 text-xs font-bold uppercase rounded border ${
                          p.status === 'In Stock'
                            ? 'bg-secondary-container text-on-secondary-container border-secondary'
                            : 'bg-error-container text-error border-error'
                        }`}
                      >
                        {p.status}
                      </span>
                    </td>
                    <td className="p-4 text-center">
                      <div className="flex items-center justify-center gap-2">
                        <button
                          onClick={() => adjustStock(p, -10)}
                          className="w-8 h-8 bg-surface-container-high border font-bold rounded hover:bg-error hover:text-on-error"
                        >
                          -10
                        </button>
                        <button
                          onClick={() => adjustStock(p, -1)}
                          className="w-8 h-8 bg-surface-container-high border font-bold rounded hover:bg-error hover:text-on-error"
                        >
                          -1
                        </button>
                        <button
                          onClick={() => adjustStock(p, 1)}
                          className="w-8 h-8 bg-surface-container-high border font-bold rounded hover:bg-primary hover:text-on-primary"
                        >
                          +1
                        </button>
                        <button
                          onClick={() => adjustStock(p, 10)}
                          className="w-8 h-8 bg-surface-container-high border font-bold rounded hover:bg-primary hover:text-on-primary"
                        >
                          +10
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      {/* Add Product Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <form
            onSubmit={handleCreateProduct}
            className="bg-surface-container-lowest border-2 border-outline rounded-lg p-6 max-w-lg w-full shadow-2xl flex flex-col gap-4"
          >
            <h3 className="font-headline-md text-headline-md font-bold text-primary">
              Add New Hardware Item
            </h3>

            <div>
              <label className="font-label-md font-bold block mb-1">Product Name</label>
              <input
                required
                type="text"
                value={newName}
                onChange={e => setNewName(e.target.value)}
                className="w-full border p-2 rounded"
                placeholder="e.g. DeWalt 20V Max Hammer Drill"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="font-label-md font-bold block mb-1">SKU Code</label>
                <input
                  required
                  type="text"
                  value={newSku}
                  onChange={e => setNewSku(e.target.value)}
                  className="w-full border p-2 rounded"
                  placeholder="e.g. DW-20V-001"
                />
              </div>

              <div>
                <label className="font-label-md font-bold block mb-1">Category</label>
                <select
                  value={newCat}
                  onChange={e => setNewCat(e.target.value)}
                  className="w-full border p-2 rounded"
                >
                  <option value="Cement">Cement</option>
                  <option value="Roofing">Roofing</option>
                  <option value="Plumbing">Plumbing</option>
                  <option value="Electrical">Electrical</option>
                  <option value="Tools">Tools</option>
                  <option value="Timber">Timber</option>
                  <option value="Fasteners">Fasteners</option>
                  <option value="Safety">Safety</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="font-label-md font-bold block mb-1">Unit Price ($)</label>
                <input
                  type="number"
                  step="0.01"
                  value={newPrice}
                  onChange={e => setNewPrice(e.target.value)}
                  className="w-full border p-2 rounded"
                />
              </div>

              <div>
                <label className="font-label-md font-bold block mb-1">Initial Stock</label>
                <input
                  type="number"
                  value={newStock}
                  onChange={e => setNewStock(e.target.value)}
                  className="w-full border p-2 rounded"
                />
              </div>
            </div>

            <div className="flex gap-4 mt-4">
              <button
                type="submit"
                className="flex-1 bg-primary text-on-primary py-3 font-bold rounded"
              >
                Create Product
              </button>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="flex-1 bg-surface-container-high py-3 font-bold rounded"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
