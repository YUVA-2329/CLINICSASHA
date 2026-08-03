import React, { useState } from 'react';
import { LAB_PACKAGES, PHARMACY_ITEMS } from '../data/clinicData';
import { LabPackage, PharmacyItem } from '../types';
import { 
  TestTube, 
  Pill, 
  CheckCircle, 
  Clock, 
  Upload, 
  Search, 
  ShoppingBag, 
  ShieldCheck, 
  Home, 
  X, 
  Info, 
  AlertCircle, 
  Calendar, 
  Truck, 
  Phone, 
  RefreshCw, 
  FileText, 
  Plus, 
  Minus, 
  Trash2, 
  Sparkles, 
  Percent,
  Check
} from 'lucide-react';

interface LabAndPharmacySectionProps {
  activeSubTab: string;
  setActiveSubTab: (tab: string) => void;
}

const CATEGORIES = [
  'All',
  'Fever & Pain Relief',
  'Diabetes Care',
  'Cardiac & BP Care',
  'Supplements',
  'Cold & Immunity',
  'Baby Care',
  'First Aid & Care',
  'Ayurvedic & Herbal'
];

export const LabAndPharmacySection: React.FC<LabAndPharmacySectionProps> = ({
  activeSubTab,
  setActiveSubTab,
}) => {
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [filterRxOnly, setFilterRxOnly] = useState<boolean>(false);
  const [cart, setCart] = useState<{ item: PharmacyItem; qty: number }[]>([]);
  
  // Modals
  const [detailModalItem, setDetailModalItem] = useState<PharmacyItem | null>(null);
  const [showPrescriptionModal, setShowPrescriptionModal] = useState<boolean>(false);
  const [prescriptionState, setPrescriptionState] = useState<'idle' | 'analyzing' | 'done'>('idle');
  const [showRefillModal, setShowRefillModal] = useState<boolean>(false);
  const [refillMedName, setRefillMedName] = useState<string>('Metformin Hydrochloride 500mg SR');
  const [refillInterval, setRefillInterval] = useState<number>(30);
  const [refillSuccessMsg, setRefillSuccessMsg] = useState<string>('');

  // Order tracking
  const [placedOrder, setPlacedOrder] = useState<{
    id: string;
    items: { item: PharmacyItem; qty: number }[];
    total: number;
    patientAddress: string;
    status: 'Confirmed' | 'Pharmacist Verification' | 'Packed' | 'Out for Delivery' | 'Delivered';
  } | null>(null);

  const [deliveryAddress, setDeliveryAddress] = useState<string>('Main Road, Near Bus Stand, Bagalur');
  const [patientPhone, setPatientPhone] = useState<string>('9876543210');

  const filteredMedicines = PHARMACY_ITEMS.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (item.activeIngredients && item.activeIngredients.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (item.genericName && item.genericName.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    const matchesRx = !filterRxOnly || item.requiresPrescription;

    return matchesSearch && matchesCategory && matchesRx;
  });

  const handleAddToCart = (item: PharmacyItem) => {
    setCart((prev) => {
      const existing = prev.find((c) => c.item.id === item.id);
      if (existing) {
        return prev.map((c) => (c.item.id === item.id ? { ...c, qty: c.qty + 1 } : c));
      }
      return [...prev, { item, qty: 1 }];
    });
  };

  const handleUpdateQty = (itemId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((c) => {
          if (c.item.id === itemId) {
            const newQty = c.qty + delta;
            return newQty > 0 ? { ...c, qty: newQty } : null;
          }
          return c;
        })
        .filter(Boolean) as { item: PharmacyItem; qty: number }[]
    );
  };

  const cartTotal = cart.reduce((sum, c) => sum + c.item.price * c.qty, 0);

  const handlePrescriptionUpload = () => {
    setPrescriptionState('analyzing');
    setTimeout(() => {
      setPrescriptionState('done');
    }, 1200);
  };

  const handleAddPrescribedToCart = () => {
    const rxItems = PHARMACY_ITEMS.filter((i) => i.id === 'pharm-3' || i.id === 'pharm-4' || i.id === 'pharm-1');
    rxItems.forEach((item) => handleAddToCart(item));
    setShowPrescriptionModal(false);
    setPrescriptionState('idle');
  };

  const handlePlaceOrder = () => {
    if (cart.length === 0) return;
    const newOrder = {
      id: `ORD-ASHA-${Math.floor(100000 + Math.random() * 900000)}`,
      items: [...cart],
      total: cartTotal,
      patientAddress: deliveryAddress,
      status: 'Confirmed' as const,
    };
    setPlacedOrder(newOrder);
    setCart([]);
  };

  const handleRefillScheduleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setRefillSuccessMsg(`Auto-refill subscription activated for ${refillMedName} every ${refillInterval} days. Free delivery configured for Bagalur area!`);
    setTimeout(() => {
      setRefillSuccessMsg('');
      setShowRefillModal(false);
    }, 3500);
  };

  return (
    <section id="lab-pharmacy" className="py-16 px-4 md:px-12 max-w-[1440px] mx-auto">
      {/* Tab Header Switcher */}
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between mb-10 gap-6 border-b border-black/5 pb-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs font-bold uppercase tracking-widest text-[#055db6] bg-blue-50 px-3.5 py-1 rounded-full border border-blue-200 inline-flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-[#055db6]" /> NABL Accredited & Licensed Pharmacy
            </span>
            <span className="hidden sm:inline-block text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
              ⚡ 2-Hour Doorstep Delivery in Bagalur
            </span>
          </div>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-[#0d1c32]">
            Diagnostic Labs & Online Pharmacy
          </h2>
          <p className="text-xs text-[#75777e] mt-1 max-w-xl">
            Order genuine prescription medicines, healthcare supplies, and book home sample collections directly from Asha Clinic’s in-house pharmacy.
          </p>
        </div>

        <div className="flex items-center gap-2 bg-gray-100 p-1.5 rounded-full border border-black/5">
          <button
            onClick={() => setActiveSubTab('lab')}
            className={`px-6 py-2.5 rounded-full text-xs font-bold transition-all cursor-pointer flex items-center gap-2 ${
              activeSubTab === 'lab'
                ? 'bg-[#0d1c32] text-white shadow-xs'
                : 'text-[#44474d] hover:text-[#0d1c32]'
            }`}
          >
            <TestTube className="w-4 h-4 text-cyan-400" />
            <span>Lab Diagnostics</span>
          </button>

          <button
            onClick={() => setActiveSubTab('pharmacy')}
            className={`px-6 py-2.5 rounded-full text-xs font-bold transition-all cursor-pointer flex items-center gap-2 ${
              activeSubTab === 'pharmacy'
                ? 'bg-[#0d1c32] text-white shadow-xs'
                : 'text-[#44474d] hover:text-[#0d1c32]'
            }`}
          >
            <Pill className="w-4 h-4 text-emerald-400" />
            <span>Asha Pharmacy Store</span>
          </button>
        </div>
      </div>

      {/* LAB DIAGNOSTICS SUB-TAB */}
      {activeSubTab === 'lab' && (
        <div className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {LAB_PACKAGES.map((pkg) => (
              <div
                key={pkg.id}
                className="glass-panel p-6 rounded-3xl border border-black/5 flex flex-col justify-between hover:shadow-lg transition-all relative overflow-hidden"
              >
                {pkg.popular && (
                  <span className="absolute top-4 right-4 bg-[#055db6] text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-xs">
                    Popular Choice
                  </span>
                )}

                <div>
                  <span className="text-xs font-semibold text-[#055db6] block mb-1">{pkg.category}</span>
                  <h3 className="font-display text-xl font-bold text-[#0d1c32] mb-3">{pkg.title}</h3>

                  <div className="flex items-center gap-4 text-xs text-[#75777e] mb-4">
                    <span className="flex items-center gap-1 font-medium">
                      <TestTube className="w-3.5 h-3.5 text-[#055db6]" /> {pkg.testCount} Tests Included
                    </span>
                    <span className="flex items-center gap-1 font-medium">
                      <Clock className="w-3.5 h-3.5 text-[#055db6]" /> {pkg.turnaroundTime}
                    </span>
                  </div>

                  <div className="space-y-2 mb-6">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#75777e]">Key Diagnostic Tests:</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {pkg.tests.map((t) => (
                        <div key={t} className="flex items-center gap-2 text-xs text-[#0d1c32]">
                          <CheckCircle className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                          <span className="truncate">{t}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-black/5 flex items-center justify-between">
                  <div>
                    <span className="text-xs text-[#75777e] line-through mr-2">₹{pkg.originalPrice}</span>
                    <span className="font-bold text-xl text-[#0d1c32]">₹{pkg.discountedPrice}</span>
                    <span className="text-[10px] text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md font-bold ml-2">
                      Save {Math.round(((pkg.originalPrice - pkg.discountedPrice) / pkg.originalPrice) * 100)}%
                    </span>
                  </div>

                  <button
                    onClick={() => {
                      alert(`Booked Home Sample Collection for "${pkg.title}". Our Bagalur phlebotomist will contact you at +91 98765 43210.`);
                    }}
                    className="bg-[#0d1c32] text-white hover:bg-[#055db6] px-5 py-2.5 rounded-full text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <Home className="w-3.5 h-3.5" /> Book Home Sample
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* PHARMACY SUB-TAB */}
      {activeSubTab === 'pharmacy' && (
        <div className="space-y-8">
          {/* Quick Pharmacy Action Banner Bar */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Upload Rx Card */}
            <div className="p-6 rounded-3xl bg-gradient-to-br from-[#0d1c32] via-[#053d75] to-[#055db6] text-white shadow-md flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <FileText className="w-5 h-5 text-cyan-300" />
                  <span className="text-xs font-bold uppercase tracking-wider text-cyan-200">Prescription Order</span>
                </div>
                <h3 className="font-display text-lg font-bold mb-2">Upload Doctor's Prescription</h3>
                <p className="text-xs text-white/80 leading-relaxed mb-4">
                  Have a handwritten or digital doctor slip? Upload it here for instant pharmacist verification and free home delivery in Bagalur.
                </p>
              </div>

              <button
                onClick={() => {
                  setShowPrescriptionModal(true);
                  setPrescriptionState('idle');
                }}
                className="w-full bg-white text-[#0d1c32] hover:bg-cyan-50 font-bold text-xs py-3 px-4 rounded-2xl flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-sm"
              >
                <Upload className="w-4 h-4 text-[#055db6]" />
                <span>Upload & Order Medicines</span>
              </button>
            </div>

            {/* Monthly Refill Card */}
            <div className="p-6 rounded-3xl bg-gradient-to-br from-emerald-900 via-teal-900 to-emerald-800 text-white shadow-md flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <RefreshCw className="w-5 h-5 text-emerald-300" />
                  <span className="text-xs font-bold uppercase tracking-wider text-emerald-200">Chronic Care</span>
                </div>
                <h3 className="font-display text-lg font-bold mb-2">Monthly Medicine Auto-Refill</h3>
                <p className="text-xs text-white/80 leading-relaxed mb-4">
                  Never run out of essential Diabetes, Hypertension, or Thyroid pills. Set up automated 30-day refills delivered to your home.
                </p>
              </div>

              <button
                onClick={() => setShowRefillModal(true)}
                className="w-full bg-white text-emerald-950 hover:bg-emerald-50 font-bold text-xs py-3 px-4 rounded-2xl flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-sm"
              >
                <Calendar className="w-4 h-4 text-emerald-700" />
                <span>Setup Auto-Refill Schedule</span>
              </button>
            </div>

            {/* Asha Pharmacist Contact Info Card */}
            <div className="p-6 rounded-3xl bg-slate-900 text-white shadow-md flex flex-col justify-between border border-white/10">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Phone className="w-5 h-5 text-blue-400" />
                  <span className="text-xs font-bold uppercase tracking-wider text-blue-300">Asha Pharmacy Helpdesk</span>
                </div>
                <h3 className="font-display text-lg font-bold mb-2">Consult Registered Pharmacist</h3>
                <p className="text-xs text-slate-300 leading-relaxed mb-3">
                  Questions about medicine dosage, generic equivalents, or urgent emergency deliveries? Talk to our on-duty Bagalur pharmacist.
                </p>
                <div className="bg-white/10 p-3 rounded-2xl mb-2 text-xs space-y-1">
                  <p className="font-bold text-white flex items-center justify-between">
                    <span>Pharmacy Direct Line:</span>
                    <a href="tel:+919876543210" className="text-cyan-300 underline">+91 98765 43210</a>
                  </p>
                  <p className="text-[11px] text-slate-400">Timings: Mon - Sun (8:00 AM - 9:00 PM)</p>
                </div>
              </div>

              <div className="flex items-center gap-2 text-[11px] text-emerald-400 font-medium">
                <ShieldCheck className="w-4 h-4 shrink-0 text-emerald-400" />
                <span>100% Authentic Stock Direct from Pharma Manufacturers</span>
              </div>
            </div>
          </div>

          {/* Search, Categories, & Filters */}
          <div className="glass-panel p-6 rounded-3xl border border-black/5 space-y-4">
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
              {/* Search Bar */}
              <div className="relative w-full md:w-1/2">
                <Search className="w-4 h-4 absolute left-4 top-3.5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search by medicine name, salt name (e.g. Paracetamol, Metformin)..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 rounded-2xl border border-black/10 bg-white text-xs font-medium focus:outline-none focus:border-[#055db6] shadow-2xs"
                />
                {searchTerm && (
                  <button
                    onClick={() => setSearchTerm('')}
                    className="absolute right-3 top-3 text-gray-400 hover:text-black cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              {/* Rx Only Toggle */}
              <div className="flex items-center gap-3 self-end md:self-auto">
                <button
                  onClick={() => setFilterRxOnly(!filterRxOnly)}
                  className={`px-4 py-2.5 rounded-full text-xs font-bold border transition-colors cursor-pointer flex items-center gap-2 ${
                    filterRxOnly
                      ? 'bg-amber-100 border-amber-300 text-amber-900'
                      : 'bg-white border-black/10 text-[#44474d] hover:bg-gray-50'
                  }`}
                >
                  <span className="w-2 h-2 rounded-full bg-amber-500 inline-block"></span>
                  <span>Rx Prescription Required Only</span>
                </button>
              </div>
            </div>

            {/* Category Pills */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2 pt-1 no-scrollbar">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                    selectedCategory === cat
                      ? 'bg-[#0d1c32] text-white shadow-xs'
                      : 'bg-gray-100 text-[#44474d] hover:bg-gray-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Main Layout: Medicine Catalog & Cart */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            {/* Catalog Grid */}
            <div className="lg:col-span-2 space-y-4">
              <div className="flex justify-between items-center px-1">
                <span className="text-xs font-bold text-[#75777e]">
                  Showing {filteredMedicines.length} Medicines & Products
                </span>
                {selectedCategory !== 'All' && (
                  <button
                    onClick={() => setSelectedCategory('All')}
                    className="text-xs text-[#055db6] hover:underline cursor-pointer font-medium"
                  >
                    Clear Filter
                  </button>
                )}
              </div>

              {filteredMedicines.length === 0 ? (
                <div className="glass-panel p-12 text-center rounded-3xl border border-black/5">
                  <Pill className="w-10 h-10 text-gray-300 mx-auto mb-3" />
                  <p className="font-bold text-base text-[#0d1c32] mb-1">No medicines matched your query</p>
                  <p className="text-xs text-[#75777e] mb-4">Try checking spelling or search by generic salt name.</p>
                  <button
                    onClick={() => {
                      setSearchTerm('');
                      setSelectedCategory('All');
                      setFilterRxOnly(false);
                    }}
                    className="bg-[#0d1c32] text-white px-5 py-2 rounded-full text-xs font-semibold cursor-pointer"
                  >
                    Reset All Filters
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {filteredMedicines.map((item) => {
                    const cartItem = cart.find((c) => c.item.id === item.id);

                    return (
                      <div
                        key={item.id}
                        className="glass-panel p-5 rounded-2xl border border-black/5 flex flex-col justify-between hover:shadow-md transition-all group relative bg-white"
                      >
                        <div>
                          <div className="flex justify-between items-start mb-2 gap-2">
                            <span className="text-[10px] font-bold text-[#055db6] uppercase bg-blue-50 border border-blue-100 px-2 py-0.5 rounded-md">
                              {item.category}
                            </span>
                            {item.requiresPrescription ? (
                              <span className="text-[10px] font-bold text-amber-800 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-md flex items-center gap-1">
                                <FileText className="w-2.5 h-2.5 text-amber-600" /> Rx
                              </span>
                            ) : (
                              <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md">
                                OTC
                              </span>
                            )}
                          </div>

                          <h4 
                            onClick={() => setDetailModalItem(item)}
                            className="font-bold text-sm text-[#0d1c32] mb-1 group-hover:text-[#055db6] cursor-pointer transition-colors"
                          >
                            {item.name}
                          </h4>

                          <p className="text-xs text-[#75777e] mb-1.5 font-medium">{item.dosage} • {item.packSize}</p>

                          {item.activeIngredients && (
                            <p className="text-[11px] text-[#055db6] font-mono bg-blue-50/50 p-1.5 rounded-lg mb-2 truncate">
                              Salt: {item.activeIngredients}
                            </p>
                          )}

                          <p className="text-xs text-[#44474d] line-clamp-2 mb-3 leading-relaxed">
                            {item.description}
                          </p>

                          {item.genericSavingsPercent && (
                            <div className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-md mb-3">
                              <Percent className="w-3 h-3 text-emerald-600" /> Save {item.genericSavingsPercent}% with Bio-Equivalent Generic
                            </div>
                          )}
                        </div>

                        <div className="pt-3 border-t border-black/5 flex items-center justify-between">
                          <div>
                            <span className="font-bold text-base text-[#0d1c32]">₹{item.price}</span>
                            <button
                              onClick={() => setDetailModalItem(item)}
                              className="text-[11px] text-[#055db6] hover:underline font-semibold block cursor-pointer"
                            >
                              Details & Usage →
                            </button>
                          </div>

                          {cartItem ? (
                            <div className="flex items-center gap-2 bg-gray-100 p-1 rounded-xl border border-black/5">
                              <button
                                onClick={() => handleUpdateQty(item.id, -1)}
                                className="w-6 h-6 rounded-lg bg-white flex items-center justify-center text-black hover:bg-gray-200 cursor-pointer text-xs font-bold shadow-2xs"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="text-xs font-bold text-[#0d1c32] px-1">{cartItem.qty}</span>
                              <button
                                onClick={() => handleUpdateQty(item.id, 1)}
                                className="w-6 h-6 rounded-lg bg-[#0d1c32] text-white flex items-center justify-center hover:bg-[#055db6] cursor-pointer text-xs font-bold shadow-2xs"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>
                          ) : (
                            <button
                              onClick={() => handleAddToCart(item)}
                              className="bg-[#0d1c32] text-white hover:bg-[#055db6] px-4 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer flex items-center gap-1 shadow-2xs"
                            >
                              <Plus className="w-3.5 h-3.5" /> Add
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Cart & Order Sidebar / Live Order Tracker */}
            <div className="lg:col-span-1 space-y-6">
              {/* CART PANEL */}
              <div className="glass-panel p-6 rounded-3xl border border-black/5 shadow-md sticky top-28 bg-white">
                <div className="flex items-center justify-between mb-4 pb-3 border-b border-black/5">
                  <div className="flex items-center gap-2">
                    <ShoppingBag className="w-5 h-5 text-[#055db6]" />
                    <h4 className="font-display text-lg font-bold text-[#0d1c32]">Pharmacy Cart</h4>
                  </div>
                  {cart.length > 0 && (
                    <span className="bg-[#055db6] text-white text-xs font-bold px-2.5 py-0.5 rounded-full">
                      {cart.reduce((a, b) => a + b.qty, 0)} Items
                    </span>
                  )}
                </div>

                {cart.length === 0 ? (
                  <div className="py-8 text-center space-y-3">
                    <div className="w-12 h-12 rounded-full bg-blue-50 text-[#055db6] flex items-center justify-center mx-auto">
                      <ShoppingBag className="w-6 h-6" />
                    </div>
                    <p className="text-xs text-[#75777e]">Your pharmacy cart is currently empty.</p>
                    <p className="text-[11px] text-gray-400">Select medicines from the catalog or upload a prescription to populate.</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="space-y-3 max-h-64 overflow-y-auto pr-1 divide-y divide-gray-100">
                      {cart.map((c) => (
                        <div key={c.item.id} className="pt-2 flex items-center justify-between text-xs">
                          <div className="pr-2">
                            <p className="font-bold text-[#0d1c32] leading-tight">{c.item.name}</p>
                            <p className="text-[10px] text-[#75777e] mt-0.5">
                              ₹{c.item.price} × {c.qty}
                            </p>
                          </div>

                          <div className="flex items-center gap-2 shrink-0">
                            <span className="font-bold text-[#0d1c32]">₹{c.item.price * c.qty}</span>
                            <button
                              onClick={() => handleUpdateQty(c.item.id, -c.qty)}
                              className="text-red-400 hover:text-red-600 p-1 cursor-pointer"
                              title="Remove"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Delivery Form inputs */}
                    <div className="pt-3 border-t border-black/10 space-y-3 bg-gray-50 p-3 rounded-2xl text-xs">
                      <div>
                        <label className="block text-[10px] font-bold uppercase text-[#75777e] mb-1">
                          Delivery Address (Bagalur & Surrounds):
                        </label>
                        <input
                          type="text"
                          value={deliveryAddress}
                          onChange={(e) => setDeliveryAddress(e.target.value)}
                          className="w-full bg-white p-2 border border-black/10 rounded-xl text-xs focus:outline-none focus:border-[#055db6]"
                          placeholder="House No, Street, Bagalur"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold uppercase text-[#75777e] mb-1">
                          Contact Mobile Number:
                        </label>
                        <input
                          type="tel"
                          value={patientPhone}
                          onChange={(e) => setPatientPhone(e.target.value)}
                          className="w-full bg-white p-2 border border-black/10 rounded-xl text-xs focus:outline-none focus:border-[#055db6]"
                          placeholder="Phone number"
                        />
                      </div>
                    </div>

                    {/* Billing Summary */}
                    <div className="space-y-1.5 text-xs pt-2">
                      <div className="flex justify-between text-[#75777e]">
                        <span>Medicine Subtotal</span>
                        <span>₹{cartTotal}</span>
                      </div>
                      <div className="flex justify-between text-[#75777e]">
                        <span>Express Bagalur Delivery</span>
                        <span className="text-emerald-600 font-bold">FREE</span>
                      </div>
                      <div className="flex justify-between font-bold text-sm text-[#0d1c32] pt-2 border-t border-gray-200">
                        <span>Total Amount</span>
                        <span>₹{cartTotal}</span>
                      </div>
                    </div>

                    <button
                      onClick={handlePlaceOrder}
                      className="w-full bg-[#0d1c32] hover:bg-[#055db6] text-white py-3 rounded-2xl font-semibold text-xs shadow-md transition-colors cursor-pointer flex items-center justify-center gap-2"
                    >
                      <Truck className="w-4 h-4 text-cyan-300" />
                      <span>Confirm & Deliver Order (Pay on Delivery)</span>
                    </button>
                  </div>
                )}
              </div>

              {/* LIVE ORDER STATUS CARD (If order exists) */}
              {placedOrder && (
                <div className="glass-panel p-6 rounded-3xl border border-emerald-200 bg-emerald-50/50 space-y-4">
                  <div className="flex items-center justify-between pb-2 border-b border-emerald-200">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-5 h-5 text-emerald-600" />
                      <h4 className="font-bold text-sm text-[#0d1c32]">Active Order Tracker</h4>
                    </div>
                    <span className="text-[10px] font-mono bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-md">
                      {placedOrder.id}
                    </span>
                  </div>

                  <p className="text-xs text-[#44474d]">
                    Your pharmacy order of <span className="font-bold">₹{placedOrder.total}</span> has been dispatched to Asha Clinic Bagalur Pharmacy.
                  </p>

                  {/* Status Steps */}
                  <div className="space-y-2 text-xs">
                    <div className="flex items-center gap-2 text-emerald-700 font-bold">
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-600"></span>
                      <span>1. Order Received</span>
                    </div>
                    <div className="flex items-center gap-2 text-emerald-700 font-bold">
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-600 animate-pulse"></span>
                      <span>2. Registered Pharmacist Verification</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-400">
                      <span className="w-2.5 h-2.5 rounded-full bg-gray-300"></span>
                      <span>3. Out for Delivery in Bagalur Area</span>
                    </div>
                  </div>

                  <p className="text-[11px] text-[#75777e] italic">
                    Estimated Delivery Time: Within 60-90 minutes at <span className="font-bold">{placedOrder.patientAddress}</span>.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* MEDICINE DETAIL MODAL */}
      {detailModalItem && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl relative max-h-[90vh] overflow-y-auto space-y-5">
            <button
              onClick={() => setDetailModalItem(null)}
              className="absolute top-4 right-4 text-gray-400 hover:text-black p-1 rounded-full cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-[#055db6] uppercase bg-blue-50 border border-blue-100 px-3 py-1 rounded-full">
                {detailModalItem.category}
              </span>
              {detailModalItem.requiresPrescription ? (
                <span className="text-xs font-bold text-amber-800 bg-amber-50 border border-amber-200 px-3 py-1 rounded-full flex items-center gap-1">
                  <FileText className="w-3 h-3 text-amber-600" /> Prescription Required
                </span>
              ) : (
                <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full">
                  Over-The-Counter (OTC)
                </span>
              )}
            </div>

            <div>
              <h3 className="font-display text-2xl font-bold text-[#0d1c32]">{detailModalItem.name}</h3>
              <p className="text-xs text-[#75777e] font-medium">{detailModalItem.dosage} • Pack Size: {detailModalItem.packSize}</p>
            </div>

            {/* Salt & Manufacturer Details */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-gray-50 p-4 rounded-2xl text-xs">
              <div>
                <span className="text-[10px] font-bold text-[#75777e] uppercase block">Active Ingredients / Salt:</span>
                <span className="font-semibold text-[#0d1c32]">{detailModalItem.activeIngredients || 'Standard Formula'}</span>
              </div>
              <div>
                <span className="text-[10px] font-bold text-[#75777e] uppercase block">Manufacturer:</span>
                <span className="font-semibold text-[#0d1c32]">{detailModalItem.manufacturer || 'Authorized Pharma Partner'}</span>
              </div>
            </div>

            {/* Description & Usage */}
            <div className="space-y-3 text-xs text-[#44474d]">
              <div>
                <h4 className="font-bold text-[#0d1c32] mb-1">Product Description:</h4>
                <p className="leading-relaxed">{detailModalItem.description}</p>
              </div>

              {detailModalItem.usageInstructions && (
                <div className="bg-blue-50/70 p-3 rounded-2xl border border-blue-100">
                  <h4 className="font-bold text-[#055db6] mb-1 flex items-center gap-1.5">
                    <Info className="w-4 h-4" /> Dosage & Administration:
                  </h4>
                  <p className="text-[#0d1c32] leading-relaxed">{detailModalItem.usageInstructions}</p>
                </div>
              )}

              {detailModalItem.precautions && (
                <div className="bg-amber-50 p-3 rounded-2xl border border-amber-100">
                  <h4 className="font-bold text-amber-900 mb-1 flex items-center gap-1.5">
                    <AlertCircle className="w-4 h-4 text-amber-600" /> Precautions & Warnings:
                  </h4>
                  <p className="text-amber-950 leading-relaxed">{detailModalItem.precautions}</p>
                </div>
              )}

              {detailModalItem.genericName && (
                <div className="bg-emerald-50 p-3 rounded-2xl border border-emerald-100 flex items-start gap-3">
                  <Sparkles className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-emerald-900 text-xs">Asha Bio-Equivalent Generic Match:</h4>
                    <p className="text-emerald-950 text-xs font-semibold">{detailModalItem.genericName}</p>
                    <p className="text-[11px] text-emerald-700">
                      Save approx <span className="font-bold">{detailModalItem.genericSavingsPercent}%</span> by choosing the generic equivalent during pharmacy checkout.
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="pt-4 border-t border-black/10 flex items-center justify-between">
              <div>
                <span className="text-xs text-[#75777e] block">MRP inclusive of all taxes</span>
                <span className="font-bold text-2xl text-[#0d1c32]">₹{detailModalItem.price}</span>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => {
                    handleAddToCart(detailModalItem);
                    setDetailModalItem(null);
                  }}
                  className="bg-[#0d1c32] text-white hover:bg-[#055db6] px-5 py-2.5 rounded-2xl text-xs font-bold cursor-pointer transition-colors"
                >
                  + Add to Order
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* PRESCRIPTION UPLOAD & OCR SCANNER MODAL */}
      {showPrescriptionModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl relative space-y-5">
            <button
              onClick={() => setShowPrescriptionModal(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-black p-1 rounded-full cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2">
              <FileText className="w-6 h-6 text-[#055db6]" />
              <h3 className="font-display text-xl font-bold text-[#0d1c32]">Upload Prescription Slip</h3>
            </div>

            {prescriptionState === 'idle' && (
              <div className="space-y-4">
                <div className="border-2 border-dashed border-gray-300 rounded-3xl p-8 text-center bg-gray-50 hover:bg-gray-100 transition-colors cursor-pointer">
                  <Upload className="w-10 h-10 text-[#055db6] mx-auto mb-3" />
                  <p className="font-bold text-sm text-[#0d1c32] mb-1">Click or drag prescription photo here</p>
                  <p className="text-xs text-[#75777e]">Supports JPG, PNG, PDF up to 10MB</p>
                  <button
                    onClick={handlePrescriptionUpload}
                    className="mt-4 bg-[#0d1c32] text-white px-5 py-2.5 rounded-full text-xs font-semibold hover:bg-[#055db6] transition-colors cursor-pointer"
                  >
                    Select File & Analyze
                  </button>
                </div>

                <div className="bg-blue-50 p-4 rounded-2xl border border-blue-100 text-xs space-y-2">
                  <p className="font-bold text-[#055db6] flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-[#055db6]" /> Asha Pharmacist Guarantee:
                  </p>
                  <p className="text-[#0d1c32]">
                    Our registered Bagalur pharmacist reviews every prescription to verify medication, dosage, and patient instructions before packing.
                  </p>
                </div>
              </div>
            )}

            {prescriptionState === 'analyzing' && (
              <div className="py-12 text-center space-y-4">
                <div className="w-12 h-12 border-4 border-[#055db6] border-t-transparent rounded-full animate-spin mx-auto"></div>
                <p className="font-bold text-sm text-[#0d1c32]">Analyzing Doctor Slip with Asha Health OCR...</p>
                <p className="text-xs text-[#75777e]">Reading doctor stamp, medication names, and dosage specifications.</p>
              </div>
            )}

            {prescriptionState === 'done' && (
              <div className="space-y-4">
                <div className="bg-emerald-50 p-4 rounded-2xl border border-emerald-200">
                  <div className="flex items-center gap-2 text-emerald-800 font-bold text-xs mb-2">
                    <CheckCircle className="w-4 h-4 text-emerald-600" /> Prescription Verified by Asha Pharmacist
                  </div>
                  <p className="text-xs text-emerald-900 font-medium">Doctor: Dr. Ananya Sharma (Reg No: KMC-88321)</p>
                  <p className="text-[11px] text-emerald-700">Date: 28 Jul 2026 • Patient: Kishore V.</p>
                </div>

                <div className="space-y-2">
                  <p className="text-xs font-bold text-[#0d1c32] uppercase tracking-wider">Detected Medicines on Slip:</p>
                  <div className="space-y-2 text-xs">
                    <div className="flex justify-between bg-gray-50 p-2.5 rounded-xl border border-black/5">
                      <div>
                        <p className="font-bold text-[#0d1c32]">Metformin Hydrochloride 500mg SR</p>
                        <p className="text-[10px] text-[#75777e]">10 Tablets • 1 Tab Evening</p>
                      </div>
                      <span className="font-bold text-[#0d1c32]">₹45</span>
                    </div>

                    <div className="flex justify-between bg-gray-50 p-2.5 rounded-xl border border-black/5">
                      <div>
                        <p className="font-bold text-[#0d1c32]">Amlodipine Besylate 5mg</p>
                        <p className="text-[10px] text-[#75777e]">15 Tablets • 1 Tab Morning</p>
                      </div>
                      <span className="font-bold text-[#0d1c32]">₹32</span>
                    </div>

                    <div className="flex justify-between bg-gray-50 p-2.5 rounded-xl border border-black/5">
                      <div>
                        <p className="font-bold text-[#0d1c32]">Asha Daily Multivitamin</p>
                        <p className="text-[10px] text-[#75777e]">30 Tablets • 1 Tab Post Breakfast</p>
                      </div>
                      <span className="font-bold text-[#0d1c32]">₹340</span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={handleAddPrescribedToCart}
                  className="w-full bg-[#0d1c32] hover:bg-[#055db6] text-white py-3 rounded-2xl font-bold text-xs cursor-pointer shadow-md transition-colors"
                >
                  Add All Prescribed Items to Cart (₹417)
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* MONTHLY REFILL SUBSCRIPTION MODAL */}
      {showRefillModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl relative space-y-5">
            <button
              onClick={() => setShowRefillModal(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-black p-1 rounded-full cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2">
              <RefreshCw className="w-6 h-6 text-emerald-600" />
              <h3 className="font-display text-xl font-bold text-[#0d1c32]">Monthly Auto-Refill Subscription</h3>
            </div>

            <p className="text-xs text-[#75777e] leading-relaxed">
              Ensure continuous treatment without interruption. We will deliver your monthly chronic medications right to your Bagalur doorstep with reminder SMS.
            </p>

            {refillSuccessMsg ? (
              <div className="bg-emerald-50 text-emerald-900 p-4 rounded-2xl border border-emerald-200 text-xs font-medium space-y-2">
                <CheckCircle className="w-6 h-6 text-emerald-600" />
                <p>{refillSuccessMsg}</p>
              </div>
            ) : (
              <form onSubmit={handleRefillScheduleSubmit} className="space-y-4 text-xs">
                <div>
                  <label className="block font-bold text-[#0d1c32] mb-1">Select Medicine for Auto-Refill:</label>
                  <select
                    value={refillMedName}
                    onChange={(e) => setRefillMedName(e.target.value)}
                    className="w-full bg-gray-50 border border-black/10 rounded-2xl p-3 focus:outline-none focus:border-[#055db6]"
                  >
                    {PHARMACY_ITEMS.map((med) => (
                      <option key={med.id} value={med.name}>
                        {med.name} ({med.packSize}) - ₹{med.price}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-[#0d1c32] mb-1">Refill Frequency:</label>
                  <div className="grid grid-cols-3 gap-2">
                    {[15, 30, 60].map((days) => (
                      <button
                        type="button"
                        key={days}
                        onClick={() => setRefillInterval(days)}
                        className={`p-3 rounded-2xl border text-center font-bold cursor-pointer transition-colors ${
                          refillInterval === days
                            ? 'bg-[#0d1c32] text-white border-[#0d1c32]'
                            : 'bg-gray-50 border-black/10 text-gray-700 hover:bg-gray-100'
                        }`}
                      >
                        Every {days} Days
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-[#0d1c32] mb-1">Delivery Address:</label>
                  <input
                    type="text"
                    defaultValue="Main Road, Near Bus Stand, Bagalur"
                    required
                    className="w-full bg-gray-50 border border-black/10 rounded-2xl p-3 focus:outline-none focus:border-[#055db6]"
                  />
                </div>

                <div className="bg-emerald-50 p-3 rounded-2xl border border-emerald-100 text-[11px] text-emerald-800">
                  ✓ Free delivery included for Bagalur residents. Cancel or pause anytime with 1 click.
                </div>

                <button
                  type="submit"
                  className="w-full bg-emerald-700 hover:bg-emerald-800 text-white py-3 rounded-2xl font-bold cursor-pointer transition-colors shadow-md"
                >
                  Activate Auto-Refill Plan
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
};
