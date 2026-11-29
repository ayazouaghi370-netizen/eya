import React, { useState } from 'react';
import { 
  X, 
  Package, 
  Clock, 
  CheckCircle2, 
  MapPin, 
  Truck, 
  AlertCircle,
  ChevronDown,
  ChevronUp,
  ShieldCheck
} from 'lucide-react';

export default function OrderHistoryModal({ isOpen, onClose, orders = [], onCancelOrder }) {
  const [expandedOrderId, setExpandedOrderId] = useState(null);

  if (!isOpen) return null;

  const getStatusStepIndex = (status) => {
    switch (status) {
      case 'pending': return 1;
      case 'confirmed': return 2;
      case 'processing': return 3;
      case 'shipped': return 4;
      case 'delivered': return 5;
      default: return 1;
    }
  };

  const steps = [
    { id: 1, label: 'En attente' },
    { id: 2, label: 'Confirmée' },
    { id: 3, label: 'En préparation' },
    { id: 4, label: 'Expédiée' },
    { id: 5, label: 'Livrée' }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div 
        onClick={onClose}
        className="absolute inset-0 bg-purple-950/60 backdrop-blur-sm animate-in fade-in"
      />

      <div className="relative bg-white rounded-3xl shadow-2xl border border-purple-100 max-w-3xl w-full p-6 md:p-8 z-10 animate-in zoom-in-95 max-h-[85vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-purple-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center">
              <Package className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xl font-black text-slate-900">Suivi & Historique des Commandes</h3>
              <p className="text-xs text-slate-500">Suivez l'acheminement de vos créations artisanales en temps réel</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-700 rounded-xl transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Orders list */}
        <div className="flex-1 overflow-y-auto py-4 space-y-4">
          {orders.length === 0 ? (
            <div className="py-12 text-center space-y-3">
              <Package className="w-12 h-12 text-purple-300 mx-auto" />
              <p className="text-sm font-bold text-slate-700">Aucune commande enregistrée</p>
              <p className="text-xs text-slate-400">Vos commandes passées apparaîtront ici avec leur suivi.</p>
            </div>
          ) : (
            orders.map((order) => {
              const currentStep = getStatusStepIndex(order.status);
              const isCancelled = order.status === 'cancelled';
              const isExpanded = expandedOrderId === order.id;

              return (
                <div 
                  key={order.id} 
                  className="p-5 rounded-2xl bg-purple-50/40 border border-purple-100/80 space-y-4"
                >
                  <div className="flex items-center justify-between flex-wrap gap-2 text-xs">
                    <div>
                      <span className="font-mono font-bold text-purple-950 text-sm">{order.orderNumber}</span>
                      <span className="text-slate-400 ml-2">
                        {new Date(order.createdAt).toLocaleDateString('fr-TN', { day: 'numeric', month: 'long', year: 'numeric' })}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className={`px-2.5 py-1 rounded-full font-bold text-[11px] capitalize ${
                        order.status === 'delivered' ? 'bg-emerald-100 text-emerald-800' :
                        order.status === 'shipped' ? 'bg-blue-100 text-blue-800' :
                        order.status === 'cancelled' ? 'bg-rose-100 text-rose-800' :
                        order.status === 'confirmed' ? 'bg-indigo-100 text-indigo-800' :
                        order.status === 'processing' ? 'bg-amber-100 text-amber-800' :
                        'bg-purple-100 text-purple-800'
                      }`}>
                        {order.status === 'delivered' ? 'Livré' :
                         order.status === 'shipped' ? 'Expédié' :
                         order.status === 'confirmed' ? 'Confirmée' :
                         order.status === 'processing' ? 'En préparation' :
                         order.status === 'cancelled' ? 'Annulée' : 'En attente'}
                      </span>

                      <button
                        onClick={() => setExpandedOrderId(isExpanded ? null : order.id)}
                        className="p-1 text-slate-400 hover:text-slate-700 rounded-lg cursor-pointer"
                        title="Détails"
                      >
                        {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  {/* 5-Step Visual Tracking Bar */}
                  {!isCancelled ? (
                    <div className="py-2">
                      <div className="flex items-center justify-between relative">
                        {/* Connecting track line */}
                        <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-1 bg-purple-100 -z-0" />
                        <div 
                          className="absolute left-0 top-1/2 -translate-y-1/2 h-1 bg-purple-600 transition-all duration-500 -z-0"
                          style={{ width: `${((currentStep - 1) / (steps.length - 1)) * 100}%` }}
                        />

                        {steps.map((st) => {
                          const isDone = currentStep >= st.id;
                          const isCurrent = currentStep === st.id;
                          return (
                            <div key={st.id} className="flex flex-col items-center relative z-10">
                              <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold border-2 transition-all ${
                                isDone 
                                  ? 'bg-purple-700 border-purple-700 text-white' 
                                  : 'bg-white border-purple-200 text-slate-400'
                              } ${isCurrent ? 'ring-4 ring-purple-200 scale-110' : ''}`}>
                                {isDone ? '✓' : st.id}
                              </div>
                              <span className={`text-[10px] mt-1 font-semibold whitespace-nowrap ${
                                isCurrent ? 'text-purple-900 font-bold' : isDone ? 'text-slate-700' : 'text-slate-400'
                              }`}>
                                {st.label}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  ) : (
                    <div className="p-2.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
                      <span>Commande annulée. Le stock réservé a été réapprovisionné auprès des ateliers.</span>
                    </div>
                  )}

                  {/* Order items */}
                  <div className="divide-y divide-purple-100/60 pt-1">
                    {order.items?.map((item, idx) => (
                      <div key={idx} className="py-2 flex items-center justify-between text-xs">
                        <div>
                          <p className="font-semibold text-slate-800">{item.title}</p>
                          <p className="text-[11px] text-purple-600 font-medium">{item.storeName || 'Atelier Artisanal'}</p>
                        </div>
                        <span className="font-bold text-slate-900">
                          {item.quantity} x {Number(item.unitPrice || item.price || 0).toFixed(2)} DT
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Summary & Actions */}
                  <div className="pt-2 border-t border-purple-200/60 flex items-center justify-between text-xs flex-wrap gap-2">
                    <div className="flex items-center gap-1.5 text-slate-500">
                      <MapPin className="w-3.5 h-3.5 text-purple-500" />
                      <span>{order.shippingAddress?.region || 'Tunisie'}</span>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="text-sm font-black text-purple-950">
                        Total : {Number(order.totalAmount || order.total || 0).toFixed(2)} DT
                      </span>

                      {order.status === 'pending' && onCancelOrder && (
                        <button
                          onClick={() => {
                            if (window.confirm(`Voulez-vous vraiment annuler la commande ${order.orderNumber} ?`)) {
                              onCancelOrder(order.id);
                            }
                          }}
                          className="px-2.5 py-1 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold text-[11px] transition-colors border border-rose-200/60 cursor-pointer"
                          title="Annuler la commande et réapprovisionner le stock"
                        >
                          Annuler
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
