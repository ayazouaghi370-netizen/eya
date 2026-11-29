import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { 
  Bell, 
  Package, 
  Store, 
  Sparkles, 
  Check, 
  Trash2, 
  Clock, 
  CheckCircle2, 
  AlertCircle,
  ArrowLeft
} from 'lucide-react';

export default function NotificationsPage({
  notifications = [],
  onMarkRead,
  onClearAll,
  onBackToHome
}) {
  const [filterType, setFilterType] = useState('all'); // 'all' | 'order' | 'seller' | 'platform'

  const initialList = notifications.length > 0 ? notifications : [
    {
      id: 'notif-1',
      type: 'order',
      title: 'Commande LH-TN-849201 confirmée',
      message: 'Votre commande multi-vendeurs auprès de l\'Atelier Fekhar Nabeul et Dar El Margoum a bien été validée.',
      timestamp: 'Il y a 15 min',
      read: false
    },
    {
      id: 'notif-2',
      type: 'seller',
      title: 'Nouvelle création disponible chez Dar El Margoum',
      message: 'Découvrez la nouvelle collection de tissages traditionnels en laine naturelle de Djerba.',
      timestamp: 'Il y a 2 heures',
      read: false
    },
    {
      id: 'notif-3',
      type: 'platform',
      title: 'Foire Artisanale de Tunisie',
      message: 'Profitez de 15% de remise immédiate sur l\'artisanat avec le coupon TOUNES15.',
      timestamp: 'Hier',
      read: true
    },
    {
      id: 'notif-4',
      type: 'order',
      title: 'Commande LH-TN-718293 expédiée',
      message: 'Le colis a été remis au transporteur express pour livraison à domicile à Sousse.',
      timestamp: 'Il y a 2 jours',
      read: true
    }
  ];

  const [notifList, setNotifList] = useState(initialList);

  useEffect(() => {
    api.getNotifications().then(backendNotifs => {
      if (backendNotifs && Array.isArray(backendNotifs) && backendNotifs.length > 0) {
        setNotifList(backendNotifs.map(n => ({
          id: n.id,
          type: n.type || 'platform',
          title: n.title,
          message: n.message,
          timestamp: n.createdAt ? new Date(n.createdAt).toLocaleDateString('fr-TN', { hour: '2-digit', minute: '2-digit' }) : 'Récemment',
          read: Boolean(n.isRead)
        })));
      }
    }).catch(() => {});
  }, []);

  const filteredNotifs = notifList.filter((n) => {
    if (filterType === 'all') return true;
    return n.type === filterType;
  });

  const handleMarkAsRead = (id) => {
    setNotifList(notifList.map((n) => n.id === id ? { ...n, read: true } : n));
    api.markNotificationRead(id).catch(() => {});
    if (onMarkRead) onMarkRead(id);
  };

  const handleClear = () => {
    setNotifList([]);
    if (onClearAll) onClearAll();
  };

  const unreadCount = notifList.filter((n) => !n.read).length;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 min-h-[70vh]">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 gap-4 border-b border-purple-100">
        <div>
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-2xl bg-purple-100 text-purple-700 flex items-center justify-center">
              <Bell className="w-5 h-5" />
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900">
              Centre de Notifications
            </h1>
            {unreadCount > 0 && (
              <span className="text-xs bg-purple-600 text-white font-bold px-2.5 py-0.5 rounded-full">
                {unreadCount} non lues
              </span>
            )}
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Suivi des commandes, messages des artisans et actualités de la plateforme.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={onBackToHome}
            className="inline-flex items-center gap-2 text-xs font-bold text-purple-700 bg-purple-50 hover:bg-purple-100 px-4 py-2 rounded-xl border border-purple-200 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Accueil</span>
          </button>

          {notifList.length > 0 && (
            <button
              onClick={handleClear}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-slate-800 bg-slate-100 hover:bg-slate-200 px-3.5 py-2 rounded-xl transition-colors"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Tout effacer</span>
            </button>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 pt-6 pb-4 overflow-x-auto">
        <button
          onClick={() => setFilterType('all')}
          className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
            filterType === 'all'
              ? 'bg-purple-700 text-white shadow-sm'
              : 'text-slate-600 bg-white border border-purple-100 hover:bg-purple-50'
          }`}
        >
          Toutes ({notifList.length})
        </button>
        <button
          onClick={() => setFilterType('order')}
          className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap flex items-center gap-1.5 ${
            filterType === 'order'
              ? 'bg-purple-700 text-white shadow-sm'
              : 'text-slate-600 bg-white border border-purple-100 hover:bg-purple-50'
          }`}
        >
          <Package className="w-3.5 h-3.5" />
          <span>Commandes</span>
        </button>
        <button
          onClick={() => setFilterType('seller')}
          className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap flex items-center gap-1.5 ${
            filterType === 'seller'
              ? 'bg-purple-700 text-white shadow-sm'
              : 'text-slate-600 bg-white border border-purple-100 hover:bg-purple-50'
          }`}
        >
          <Store className="w-3.5 h-3.5" />
          <span>Vendeurs</span>
        </button>
        <button
          onClick={() => setFilterType('platform')}
          className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap flex items-center gap-1.5 ${
            filterType === 'platform'
              ? 'bg-purple-700 text-white shadow-sm'
              : 'text-slate-600 bg-white border border-purple-100 hover:bg-purple-50'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Plateforme</span>
        </button>
      </div>

      {/* Notifications List */}
      <div className="space-y-3 mt-4">
        {filteredNotifs.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center border border-purple-100">
            <Bell className="w-10 h-10 text-purple-300 mx-auto mb-3" />
            <p className="text-slate-600 text-xs font-bold">Aucune notification dans cette rubrique</p>
          </div>
        ) : (
          filteredNotifs.map((item) => (
            <div
              key={item.id}
              onClick={() => handleMarkAsRead(item.id)}
              className={`p-4 sm:p-5 rounded-2xl border transition-all duration-200 cursor-pointer flex items-start gap-4 ${
                item.read
                  ? 'bg-white border-purple-100/70 opacity-80'
                  : 'bg-purple-50/70 border-purple-200 shadow-sm'
              }`}
            >
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                item.type === 'order'
                  ? 'bg-purple-100 text-purple-700'
                  : item.type === 'seller'
                  ? 'bg-indigo-100 text-indigo-700'
                  : 'bg-pink-100 text-pink-700'
              }`}>
                {item.type === 'order' ? (
                  <Package className="w-5 h-5" />
                ) : item.type === 'seller' ? (
                  <Store className="w-5 h-5" />
                ) : (
                  <Sparkles className="w-5 h-5" />
                )}
              </div>

              <div className="flex-1">
                <div className="flex items-center justify-between gap-2">
                  <h4 className={`text-sm font-bold ${item.read ? 'text-slate-700' : 'text-slate-900'}`}>
                    {item.title}
                  </h4>
                  <span className="text-[10px] text-slate-400 flex items-center gap-1 shrink-0">
                    <Clock className="w-3 h-3" />
                    <span>{item.timestamp}</span>
                  </span>
                </div>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                  {item.message}
                </p>
              </div>

              {!item.read && (
                <span className="w-2.5 h-2.5 rounded-full bg-purple-600 shrink-0 self-center" />
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
