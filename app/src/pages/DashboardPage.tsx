import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  LayoutDashboard, Home, MessageSquare, CalendarDays, BarChart3, User, Settings,
  PlusCircle, Eye, Heart, Phone, Pause, Play, Trash2, Rocket, Bell,
  X, TrendingUp, Clock, CheckCircle, XCircle, AlertCircle, Star, Shield,
  LogOut, Mail, MapPin, Lock, FileText
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/context/AuthContext';
import { useI18n } from '@/context/I18nContext';
import { listings as allListings, agents, mockReservations, mockActivities } from '@/data/mockData';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

const chartData = [
  { day: 'Lun', vues: 120, contacts: 8 }, { day: 'Mar', vues: 180, contacts: 12 },
  { day: 'Mer', vues: 150, contacts: 10 }, { day: 'Jeu', vues: 220, contacts: 15 },
  { day: 'Ven', vues: 280, contacts: 20 }, { day: 'Sam', vues: 350, contacts: 25 },
  { day: 'Dim', vues: 200, contacts: 14 }, { day: 'Lun2', vues: 240, contacts: 18 },
  { day: 'Mar2', vues: 310, contacts: 22 }, { day: 'Mer2', vues: 290, contacts: 19 },
  { day: 'Jeu2', vues: 380, contacts: 28 }, { day: 'Ven2', vues: 420, contacts: 32 },
  { day: 'Sam2', vues: 450, contacts: 35 }, { day: 'Dim2', vues: 300, contacts: 21 },
];

export default function DashboardPage() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { t, lang } = useI18n();
  const d = t('dashboard') as Record<string, unknown>;
  const a = t('actions') as Record<string, string>;
  const st = t('status') as Record<string, string>;

  const statsLabels = d.stats as Record<string, string> || {};

  const sidebarItems = [
    { id: 'dashboard', label: t('nav.dashboard'), icon: LayoutDashboard },
    { id: 'listings', label: (d.myListings as string) || 'Mes annonces', icon: Home },
    { id: 'reservations', label: (d.reservations as string) || 'Reservations', icon: CalendarDays },
    { id: 'messages', label: t('nav.messages'), icon: MessageSquare },
    { id: 'statistics', label: (d.statistics as string) || 'Statistiques', icon: BarChart3 },
    { id: 'profile', label: t('nav.profile'), icon: User },
    { id: 'settings', label: (d.settings as string) || 'Parametres', icon: Settings },
  ];

  const statusConfig: Record<string, { label: string; className: string; icon: React.ElementType }> = {
    active: { label: st.active || 'Active', className: 'bg-[#2ecc71] text-white', icon: CheckCircle },
    pending: { label: st.pending || 'En attente', className: 'bg-[#f39c12] text-white', icon: Clock },
    reserved: { label: st.reserved || 'Reservee', className: 'bg-[#1a5f7a] text-white', icon: Shield },
    sold: { label: st.sold || 'Vendue', className: 'bg-[#7f8c8d] text-white', icon: CheckCircle },
  };

  const resStatusConfig: Record<string, { label: string; className: string }> = {
    pending: { label: st.pending || 'En attente', className: 'bg-[#f39c12] text-white' },
    confirmed: { label: st.confirmed || 'Confirmee', className: 'bg-[#2ecc71] text-white' },
    cancelled: { label: st.cancelled || 'Annulee', className: 'bg-[#e74c3c] text-white' },
    expired: { label: st.expired || 'Expiree', className: 'bg-[#7f8c8d] text-white' },
  };

  const [activeTab, setActiveTab] = useState('dashboard');
  const [listingTab, setListingTab] = useState('actives');
  const [showBoostModal, setShowBoostModal] = useState(false);
  const [mobileSidebar, setMobileSidebar] = useState(false);
  const [myListings, setMyListings] = useState(allListings.map(l => ({ ...l, paused: false })));
  const [showDeleteConfirm, setShowDeleteConfirm] = useState<string | null>(null);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  const showToast = (message: string, type: 'success' | 'error' = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const activeCount = myListings.filter(l => l.status === 'active' && !l.paused).length;
  const pausedCount = myListings.filter(l => l.paused).length;
  const pendingCount = myListings.filter(l => l.status === 'pending').length;
  const totalViews = myListings.reduce((s, l) => s + l.views, 0);
  const totalContacts = Math.floor(totalViews * 0.15);
  const totalFavs = myListings.reduce((s, l) => s + l.favorites, 0);

  const stats = [
    { label: statsLabels.activeListings || 'Annonces actives', value: activeCount, icon: Home, change: '+3', color: 'bg-[#1a5f7a]' },
    { label: statsLabels.totalViews || 'Vues totales', value: totalViews.toLocaleString(), icon: Eye, change: '+12%', color: 'bg-[#2ecc71]' },
    { label: statsLabels.contacts || 'Contacts', value: totalContacts, icon: Phone, change: '5 nouv.', color: 'bg-[#f39c12]' },
    { label: statsLabels.favorites || 'Favoris', value: totalFavs, icon: Heart, change: '+8', color: 'bg-[#c84b31]' },
  ];

  const handlePause = (id: string) => {
    setMyListings(prev => prev.map(l => l.id === id ? { ...l, paused: !l.paused } : l));
    const listing = myListings.find(l => l.id === id);
    showToast(listing?.paused ? (d.unpaused as string) || 'Annonce reactivee' : (d.paused as string) || 'Annonce mise en pause');
  };

  const handleDelete = (id: string) => {
    setMyListings(prev => prev.filter(l => l.id !== id));
    setShowDeleteConfirm(null);
    showToast((d.deleted as string) || 'Annonce supprimee', 'success');
  };

  const handleBoost = () => {
    setShowBoostModal(true);
  };

  const confirmBoost = (type: string) => {
    setShowBoostModal(false);
    showToast(`${(d.boosted as string) || 'Boost'} "${type}" ${(d.activeDays as string) || 'active pour 7 jours !'}`);
  };

  const agent = agents.find(a => a.id === 'agent-1');

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {stats.map((stat, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
                  className="bg-white rounded-xl p-5 shadow-sm border border-[#e0e0e0]">
                  <div className="flex items-start justify-between mb-3">
                    <div className={`w-10 h-10 ${stat.color} rounded-lg flex items-center justify-center`}><stat.icon className="w-5 h-5 text-white" /></div>
                    <span className="text-xs text-[#2ecc71] font-medium bg-[#2ecc71]/10 px-2 py-0.5 rounded-full flex items-center gap-1"><TrendingUp className="w-3 h-3" />{stat.change}</span>
                  </div>
                  <p className="text-2xl font-bold text-[#2c3e50]">{stat.value}</p>
                  <p className="text-sm text-[#7f8c8d]">{stat.label}</p>
                </motion.div>
              ))}
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 bg-white rounded-xl p-6 shadow-sm border border-[#e0e0e0]">
                <h3 className="font-semibold text-[#2c3e50] mb-4">{(d.viewsAndContacts as string) || 'Vues et contacts (14 derniers jours)'}</h3>
                <ResponsiveContainer width="100%" height={250}>
                  <LineChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                    <XAxis dataKey="day" stroke="#7f8c8d" fontSize={11} tickFormatter={(v) => v.replace(/\d/, '')} />
                    <YAxis stroke="#7f8c8d" fontSize={11} />
                    <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
                    <Line type="monotone" dataKey="vues" name={(d.viewsLabel as string) || 'Vues'} stroke="#1a5f7a" strokeWidth={2} dot={{ fill: '#1a5f7a', r: 3 }} />
                    <Line type="monotone" dataKey="contacts" name={(d.contactsLabel as string) || 'Contacts'} stroke="#c84b31" strokeWidth={2} dot={{ fill: '#c84b31', r: 3 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-sm border border-[#e0e0e0]">
                <h3 className="font-semibold text-[#2c3e50] mb-4">{(d.recentActivity as string) || 'Activite recente'}</h3>
                <div className="space-y-3 max-h-[260px] overflow-y-auto">
                  {mockActivities.slice(0, 6).map((item, i) => (
                    <div key={i} className="flex items-start gap-3 p-2 rounded-lg hover:bg-[#f5f6fa] transition-colors">
                      <div className="w-8 h-8 bg-[#1a5f7a]/10 rounded-lg flex items-center justify-center shrink-0"><Eye className="w-4 h-4 text-[#1a5f7a]" /></div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-[#2c3e50]">{item.title}</p>
                        <p className="text-xs text-[#7f8c8d] truncate">{item.description}</p>
                      </div>
                      <span className="text-[10px] text-[#7f8c8d] whitespace-nowrap">{item.timestamp}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-sm border border-[#e0e0e0]">
              <h3 className="font-semibold text-[#2c3e50] mb-4">{(d.quickActions as string) || 'Actions rapides'}</h3>
              <div className="flex flex-wrap gap-3">
                <Button onClick={() => navigate('/publish')} className="bg-[#1a5f7a] hover:bg-[#0d3d4d] rounded-xl"><PlusCircle className="w-4 h-4 mr-2" /> {(d.newListing as string) || 'Nouvelle annonce'}</Button>
                <Button variant="outline" onClick={() => setActiveTab('listings')} className="rounded-xl border-[#f39c12] text-[#f39c12] hover:bg-[#f39c12]/10"><Rocket className="w-4 h-4 mr-2" /> {(d.boost as string) || 'Booster'}</Button>
                <Button variant="outline" onClick={() => setActiveTab('messages')} className="rounded-xl"><MessageSquare className="w-4 h-4 mr-2" /> {(d.messagesShort as string) || 'Messages'}</Button>
                <Button variant="outline" onClick={() => setActiveTab('reservations')} className="rounded-xl"><CalendarDays className="w-4 h-4 mr-2" /> {(d.reservationsShort as string) || 'Reservations'}</Button>
              </div>
            </div>
          </div>
        );

      case 'listings':
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between flex-wrap gap-3">
              <h2 className="text-xl font-bold text-[#2c3e50]">{(d.myListings as string) || 'Mes annonces'}</h2>
              <Button onClick={() => navigate('/publish')} size="sm" className="bg-[#1a5f7a] hover:bg-[#0d3d4d] rounded-lg"><PlusCircle className="w-4 h-4 mr-1" /> {(d.newShort as string) || 'Nouvelle'}</Button>
            </div>
            <div className="flex gap-2 border-b border-[#e0e0e0] overflow-x-auto">
              {[{ id: 'actives', label: (d.active as string) || 'Actives', count: activeCount }, { id: 'attente', label: (d.pending as string) || 'En attente', count: pendingCount }, { id: 'pause', label: (d.paused as string) || 'En pause', count: pausedCount }, { id: 'toutes', label: (d.all as string) || 'Toutes', count: myListings.length }].map(tab => (
                <button key={tab.id} onClick={() => setListingTab(tab.id)}
                  className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${listingTab === tab.id ? 'border-[#1a5f7a] text-[#1a5f7a]' : 'border-transparent text-[#7f8c8d]'}`}>
                  {tab.label} <span className="ml-1 text-xs bg-[#f5f6fa] px-1.5 py-0.5 rounded-full">{tab.count}</span>
                </button>
              ))}
            </div>
            <div className="bg-white rounded-xl shadow-sm border border-[#e0e0e0] overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-[#f5f6fa]">
                    <tr>
                      <th className="text-left px-4 py-3 text-xs font-medium text-[#7f8c8d] uppercase">{(d.colListing as string) || 'Annonce'}</th>
                      <th className="text-left px-4 py-3 text-xs font-medium text-[#7f8c8d] uppercase">{(d.colPrice as string) || 'Prix'}</th>
                      <th className="text-left px-4 py-3 text-xs font-medium text-[#7f8c8d] uppercase">{(d.colViews as string) || 'Vues'}</th>
                      <th className="text-left px-4 py-3 text-xs font-medium text-[#7f8c8d] uppercase">{(d.colContacts as string) || 'Contacts'}</th>
                      <th className="text-left px-4 py-3 text-xs font-medium text-[#7f8c8d] uppercase">{(d.colStatus as string) || 'Statut'}</th>
                      <th className="text-left px-4 py-3 text-xs font-medium text-[#7f8c8d] uppercase">{(d.colActions as string) || 'Actions'}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#e0e0e0]">
                    {myListings.filter(l => {
                      if (listingTab === 'actives') return l.status === 'active' && !l.paused;
                      if (listingTab === 'attente') return l.status === 'pending';
                      if (listingTab === 'pause') return l.paused;
                      return true;
                    }).map(listing => (
                      <tr key={listing.id} className="hover:bg-[#f5f6fa]/50 transition-colors">
                        <td className="px-4 py-3"><div className="flex items-center gap-3"><img src={listing.images[0]} alt="" className="w-12 h-10 rounded-lg object-cover" /><span className="text-sm font-medium text-[#2c3e50] line-clamp-1 max-w-[200px]">{listing.title}</span></div></td>
                        <td className="px-4 py-3 text-sm font-medium text-[#1a5f7a]">{listing.price.toLocaleString()} F</td>
                        <td className="px-4 py-3 text-sm">{listing.views}</td>
                        <td className="px-4 py-3 text-sm">{Math.floor(listing.views * 0.15)}</td>
                        <td className="px-4 py-3">
                          <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${listing.paused ? 'bg-[#7f8c8d] text-white' : statusConfig[listing.status]?.className}`}>
                            {listing.paused ? <Pause className="w-3 h-3" /> : <span />} {listing.paused ? (d.pausedStatus as string) || 'En pause' : statusConfig[listing.status]?.label}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-1">
                            <button onClick={() => handlePause(listing.id)} className="p-1.5 rounded-lg hover:bg-[#f5f6fa] text-[#7f8c8d]" title={listing.paused ? (a.unpause || 'Reactiver') : (a.pause || 'Mettre en pause')}>{listing.paused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}</button>
                            <button onClick={() => navigate(`/listing/${listing.id}`)} className="p-1.5 rounded-lg hover:bg-[#1a5f7a]/10 text-[#1a5f7a]"><Eye className="w-4 h-4" /></button>
                            <button onClick={() => handleBoost()} className="p-1.5 rounded-lg hover:bg-[#f39c12]/10 text-[#f39c12]"><Rocket className="w-4 h-4" /></button>
                            <button onClick={() => setShowDeleteConfirm(listing.id)} className="p-1.5 rounded-lg hover:bg-red-50 text-[#e74c3c]"><Trash2 className="w-4 h-4" /></button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        );

      case 'reservations':
        return (
          <div className="space-y-6">
            <h2 className="text-xl font-bold text-[#2c3e50]">{(d.reservations as string) || 'Reservations 48h'}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {mockReservations.map((res, i) => (
                <motion.div key={res.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
                  className="bg-white rounded-xl p-5 shadow-sm border border-[#e0e0e0]">
                  <div className="flex items-start gap-3 mb-4">
                    <img src={res.listingImage} alt="" className="w-16 h-14 rounded-lg object-cover" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-[#2c3e50] line-clamp-1">{res.listingTitle}</p>
                      <p className="text-xs text-[#7f8c8d]">{res.price.toLocaleString()} FCFA/{(d.perMonth as string) || 'mois'}</p>
                    </div>
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${resStatusConfig[res.status].className}`}>{resStatusConfig[res.status].label}</span>
                  </div>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between"><span className="text-[#7f8c8d]">{(d.client as string) || 'Client'}:</span><span className="font-medium">{res.clientName}</span></div>
                    <div className="flex justify-between"><span className="text-[#7f8c8d]">{(d.phone as string) || 'Telephone'}:</span><span>{res.clientPhone}</span></div>
                    <div className="flex justify-between"><span className="text-[#7f8c8d]">{(d.expires as string) || 'Expire le'}:</span><span className="text-[#c84b31]">{res.expiresAt}</span></div>
                  </div>
                  {res.status === 'pending' && (
                    <div className="flex gap-2 mt-4">
                      <Button size="sm" className="flex-1 bg-[#2ecc71] hover:bg-[#27ae60] rounded-lg text-xs"><CheckCircle className="w-3 h-3 mr-1" /> {(d.confirm as string) || 'Confirmer'}</Button>
                      <Button size="sm" variant="outline" className="rounded-lg text-xs border-[#e74c3c] text-[#e74c3c]"><XCircle className="w-3 h-3 mr-1" /> {(d.refuse as string) || 'Refuser'}</Button>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        );

      case 'messages':
        return (
          <div className="bg-white rounded-xl shadow-sm border border-[#e0e0e0] overflow-hidden">
            <div className="p-4 border-b border-[#e0e0e0]"><h2 className="font-semibold text-[#2c3e50]">{(d.receivedMessages as string) || 'Messages recus'}</h2></div>
            <div className="divide-y divide-[#e0e0e0]">
              {[
                { name: 'Emmanuel Tchinda', msg: lang === 'en' ? 'Hello, is the Bastos studio still available?' : 'Bonjour, le studio de Bastos est-il toujours disponible ?', time: '10 min', unread: true },
                { name: 'Bernard Fouda', msg: lang === 'en' ? 'Thanks for the photos. Can we visit this weekend?' : 'Merci pour les photos. Pouvons-nous organiser une visite ce week-end ?', time: '1h', unread: true },
                { name: 'Sophie Mbarga', msg: lang === 'en' ? 'Is the price negotiable? I can offer 400,000 FCFA per month.' : 'Le prix est-il negociable ? Je peux proposer 400,000 FCFA par mois.', time: '3h', unread: false },
                { name: 'Fatima Ousmanou', msg: lang === 'en' ? 'I received the documents. I am preparing the transfer.' : 'J\'ai bien recu les documents. Je prepare le virement.', time: '5h', unread: false },
                { name: 'David Essomba', msg: lang === 'en' ? 'Do you have other similar properties in the area?' : 'Avez-vous d\'autres biens similaires dans le quartier ?', time: '1j', unread: false },
                { name: 'Celine Njonkou', msg: lang === 'en' ? 'Thanks for the visit yesterday. The property suits us perfectly.' : 'Merci pour la visite d\'hier. Le bien nous convient parfaitement.', time: '2j', unread: false },
              ].map((conv, i) => (
                <div key={i} className={`flex items-start gap-4 p-4 hover:bg-[#f5f6fa] cursor-pointer transition-colors ${conv.unread ? 'bg-[#1a5f7a]/5' : ''}`}>
                  <div className="relative shrink-0"><img src={`/assets/avatar-${i % 2 === 0 ? 'agent-1' : 'agent-2'}.jpg`} alt="" className="w-10 h-10 rounded-full object-cover" />{conv.unread && <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-[#c84b31] rounded-full" />}</div>
                  <div className="flex-1 min-w-0"><div className="flex items-center justify-between mb-0.5"><p className="text-sm font-medium text-[#2c3e50]">{conv.name}</p><span className="text-xs text-[#7f8c8d]">{conv.time}</span></div><p className="text-sm text-[#7f8c8d] line-clamp-1">{conv.msg}</p></div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'statistics':
        return (
          <div className="space-y-6">
            <h2 className="text-xl font-bold text-[#2c3e50]">{(d.statistics as string) || 'Statistiques detaillees'}</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl p-6 shadow-sm border border-[#e0e0e0]">
                <h3 className="font-semibold text-[#2c3e50] mb-4">{(d.viewsByListing as string) || 'Vues par annonce'}</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={myListings.slice(0, 6).map(l => ({ name: l.title.slice(0, 20) + '...', vues: l.views }))}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                    <XAxis dataKey="name" stroke="#7f8c8d" fontSize={10} angle={-15} textAnchor="end" height={60} />
                    <YAxis stroke="#7f8c8d" fontSize={11} />
                    <Tooltip contentStyle={{ borderRadius: '8px', border: 'none' }} />
                    <Bar dataKey="vues" fill="#1a5f7a" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-sm border border-[#e0e0e0]">
                <h3 className="font-semibold text-[#2c3e50] mb-4">{(d.favsByListing as string) || 'Favoris par annonce'}</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={myListings.slice(0, 6).map(l => ({ name: l.title.slice(0, 20) + '...', favoris: l.favorites }))}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                    <XAxis dataKey="name" stroke="#7f8c8d" fontSize={10} angle={-15} textAnchor="end" height={60} />
                    <YAxis stroke="#7f8c8d" fontSize={11} />
                    <Tooltip contentStyle={{ borderRadius: '8px', border: 'none' }} />
                    <Bar dataKey="favoris" fill="#c84b31" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-sm border border-[#e0e0e0]">
              <h3 className="font-semibold text-[#2c3e50] mb-4">{(d.summaryTable as string) || 'Tableau recapitulatif'}</h3>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-[#f5f6fa]">
                    <tr>
                      <th className="text-left px-4 py-3 text-xs font-medium text-[#7f8c8d] uppercase">{(d.colListing as string) || 'Annonce'}</th>
                      <th className="text-right px-4 py-3 text-xs font-medium text-[#7f8c8d] uppercase">{(d.colViews as string) || 'Vues'}</th>
                      <th className="text-right px-4 py-3 text-xs font-medium text-[#7f8c8d] uppercase">{(d.colFavs as string) || 'Favoris'}</th>
                      <th className="text-right px-4 py-3 text-xs font-medium text-[#7f8c8d] uppercase">{(d.colContacts as string) || 'Contacts'}</th>
                      <th className="text-right px-4 py-3 text-xs font-medium text-[#7f8c8d] uppercase">{(d.colConvRate as string) || 'Taux conv.'}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#e0e0e0]">
                    {myListings.map(l => (
                      <tr key={l.id} className="hover:bg-[#f5f6fa]/50"><td className="px-4 py-3 text-sm font-medium text-[#2c3e50]">{l.title}</td><td className="px-4 py-3 text-sm text-right">{l.views}</td><td className="px-4 py-3 text-sm text-right">{l.favorites}</td><td className="px-4 py-3 text-sm text-right">{Math.floor(l.views * 0.15)}</td><td className="px-4 py-3 text-sm text-right text-[#2ecc71]">{((Math.floor(l.views * 0.15) / l.views) * 100).toFixed(1)}%</td></tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        );

      case 'profile':
        return (
          <div className="max-w-2xl">
            <div className="bg-white rounded-xl p-6 shadow-sm border border-[#e0e0e0] mb-6">
              <div className="flex items-center gap-4 mb-6">
                <img src={agent?.avatar} alt="" className="w-20 h-20 rounded-full object-cover" />
                <div>
                  <h2 className="text-xl font-bold text-[#2c3e50]">{agent?.name}</h2>
                  <p className="text-sm text-[#7f8c8d]">{lang === 'en' ? 'Verified real estate agent' : 'Agent immobilier verifie'}</p>
                  <div className="flex items-center gap-2 mt-1"><Star className="w-4 h-4 text-[#f9d423] fill-[#f9d423]" /><span className="text-sm font-medium">{agent?.rating}</span><span className="text-xs text-[#7f8c8d]">({agent?.reviewCount} {(d.reviews as string) || 'avis'})</span></div>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div><label className="text-xs text-[#7f8c8d] mb-1 block">{(d.fullName as string) || 'Nom complet'}</label><p className="text-sm font-medium bg-[#f5f6fa] rounded-lg px-3 py-2">{agent?.name}</p></div>
                <div><label className="text-xs text-[#7f8c8d] mb-1 block">Email</label><div className="flex items-center gap-2 text-sm bg-[#f5f6fa] rounded-lg px-3 py-2"><Mail className="w-4 h-4 text-[#1a5f7a]" /> jean.kombou@email.cm</div></div>
                <div><label className="text-xs text-[#7f8c8d] mb-1 block">{(d.phone as string) || 'Telephone'}</label><div className="flex items-center gap-2 text-sm bg-[#f5f6fa] rounded-lg px-3 py-2"><Phone className="w-4 h-4 text-[#1a5f7a]" /> {agent?.phone}</div></div>
                <div><label className="text-xs text-[#7f8c8d] mb-1 block">{(d.city as string) || 'Ville'}</label><div className="flex items-center gap-2 text-sm bg-[#f5f6fa] rounded-lg px-3 py-2"><MapPin className="w-4 h-4 text-[#1a5f7a]" /> Yaounde</div></div>
                <div><label className="text-xs text-[#7f8c8d] mb-1 block">{(d.memberSince as string) || 'Membre depuis'}</label><p className="text-sm font-medium bg-[#f5f6fa] rounded-lg px-3 py-2">{agent?.memberSince}</p></div>
                <div><label className="text-xs text-[#7f8c8d] mb-1 block">{(d.currentPlan as string) || 'Forfait actuel'}</label><p className="text-sm font-medium bg-[#f5f6fa] rounded-lg px-3 py-2"><span className="text-[#1a5f7a]">Standard</span> - 5,000 FCFA/{(d.perMonth as string) || 'mois'}</p></div>
              </div>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-sm border border-[#e0e0e0]">
              <h3 className="font-semibold text-[#2c3e50] mb-4">{(d.performance as string) || 'Performance'}</h3>
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center p-4 bg-[#f5f6fa] rounded-xl"><p className="text-2xl font-bold text-[#1a5f7a]">{agent?.listings}</p><p className="text-xs text-[#7f8c8d]">{(d.listingsShort as string) || 'Annonces'}</p></div>
                <div className="text-center p-4 bg-[#f5f6fa] rounded-xl"><p className="text-2xl font-bold text-[#2ecc71]">{totalViews}</p><p className="text-xs text-[#7f8c8d]">{(d.viewsShort as string) || 'Vues'}</p></div>
                <div className="text-center p-4 bg-[#f5f6fa] rounded-xl"><p className="text-2xl font-bold text-[#c84b31]">{agent?.reviewCount}</p><p className="text-xs text-[#7f8c8d]">{(d.reviewsShort as string) || 'Avis'}</p></div>
              </div>
            </div>
          </div>
        );

      case 'settings':
        return (
          <div className="max-w-2xl space-y-6">
            <div className="bg-white rounded-xl p-6 shadow-sm border border-[#e0e0e0]">
              <h3 className="font-semibold text-[#2c3e50] mb-4">{(d.notifications as string) || 'Notifications'}</h3>
              <div className="space-y-3">
                {[
                  { label: (d.notifContact as string) || 'Nouveau contact sur mes annonces', desc: (d.notifContactDesc as string) || 'Recevoir un email quand un client contacte', checked: true },
                  { label: (d.notifRes as string) || 'Nouvelle reservation', desc: (d.notifResDesc as string) || 'Notification quand une reservation 48h est creee', checked: true },
                  { label: (d.notifMsg as string) || 'Messages', desc: (d.notifMsgDesc as string) || 'Notification des nouveaux messages', checked: true },
                  { label: (d.notifRenewal as string) || 'Rappels de renouvellement', desc: (d.notifRenewalDesc as string) || 'Alerte avant expiration du forfait', checked: true },
                  { label: (d.notifNews as string) || 'Newsletter CAMIMO', desc: (d.notifNewsDesc as string) || 'Actualites et conseils immobiliers', checked: false },
                ].map((notif, i) => (
                  <label key={i} className="flex items-start gap-3 p-3 rounded-lg hover:bg-[#f5f6fa] cursor-pointer"><input type="checkbox" defaultChecked={notif.checked} className="mt-0.5 accent-[#1a5f7a]" /><div><p className="text-sm font-medium text-[#2c3e50]">{notif.label}</p><p className="text-xs text-[#7f8c8d]">{notif.desc}</p></div></label>
                ))}
              </div>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-sm border border-[#e0e0e0]">
              <h3 className="font-semibold text-[#2c3e50] mb-4">{(d.security as string) || 'Securite'}</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-[#f5f6fa] rounded-lg">
                  <div className="flex items-center gap-2"><Lock className="w-4 h-4 text-[#1a5f7a]" /><span className="text-sm">{(d.changePwd as string) || 'Changer le mot de passe'}</span></div>
                  <Button size="sm" variant="outline" className="rounded-lg text-xs">{a.modify || 'Modifier'}</Button>
                </div>
                <div className="flex items-center justify-between p-3 bg-[#f5f6fa] rounded-lg">
                  <div className="flex items-center gap-2"><Shield className="w-4 h-4 text-[#2ecc71]" /><span className="text-sm">{(d.kycShort as string) || 'Verification KYC'} <span className="text-xs text-[#2ecc71]">({(d.verified as string) || 'verifie'})</span></span></div>
                  <Button size="sm" variant="outline" className="rounded-lg text-xs" disabled>{(d.verified as string) || 'Verifie'}</Button>
                </div>
                <div className="flex items-center justify-between p-3 bg-[#f5f6fa] rounded-lg">
                  <div className="flex items-center gap-2"><FileText className="w-4 h-4 text-[#7f8c8d]" /><span className="text-sm">{(d.exportData as string) || 'Telecharger mes donnees'} (RGPD)</span></div>
                  <Button size="sm" variant="outline" className="rounded-lg text-xs">{(d.export as string) || 'Exporter'}</Button>
                </div>
              </div>
            </div>
            <div className="bg-[#e74c3c]/5 border border-[#e74c3c]/20 rounded-xl p-6">
              <h3 className="font-semibold text-[#e74c3c] mb-2">{(d.dangerZone as string) || 'Zone dangereuse'}</h3>
              <p className="text-sm text-[#7f8c8d] mb-4">{(d.deleteWarning as string) || 'La suppression de votre compte est irreversible.'}</p>
              <Button variant="outline" className="border-[#e74c3c] text-[#e74c3c] hover:bg-[#e74c3c]/10 rounded-lg">{(d.deleteAccount as string) || 'Supprimer mon compte'}</Button>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-[#f5f6fa] pt-[72px]">
      {/* Toast */}
      {toast && (
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
          className={`fixed top-20 right-4 z-[70] px-4 py-3 rounded-xl shadow-lg text-white text-sm font-medium ${toast.type === 'success' ? 'bg-[#2ecc71]' : 'bg-[#e74c3c]'}`}>
          {toast.message}
        </motion.div>
      )}

      <div className="flex">
        {mobileSidebar && <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setMobileSidebar(false)} />}
        <aside className={`fixed lg:static inset-y-0 left-0 z-50 w-64 bg-[#0d3d4d] text-white transform transition-transform lg:transform-none ${mobileSidebar ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 flex flex-col h-screen lg:h-[calc(100vh-72px)] overflow-y-auto`}>
          <div className="p-6 border-b border-white/10"><div className="flex items-center gap-1"><span className="text-xl font-bold">CAMIMO</span><span className="text-sm font-bold text-[#f9d423]">cm</span></div></div>
          <div className="flex-1 py-4 px-3 space-y-1">
            {sidebarItems.map(item => (
              <button key={item.id} onClick={() => { setActiveTab(item.id); setMobileSidebar(false); }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-all ${activeTab === item.id ? 'bg-white text-[#1a5f7a] font-medium' : 'text-white/70 hover:bg-white/10 hover:text-white'}`}>
                <item.icon className="w-5 h-5" />{item.label}
              </button>
            ))}
          </div>
          <div className="p-4 border-t border-white/10">
            <div className="flex items-center gap-3 mb-3"><img src={agent?.avatar} alt="" className="w-10 h-10 rounded-full object-cover" /><div className="flex-1 min-w-0"><p className="text-sm font-medium truncate">{agent?.name}</p><p className="text-xs text-white/50 capitalize">{user?.role}</p></div></div>
            <button onClick={() => { logout(); navigate('/'); }} className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-white/70 hover:bg-white/10 hover:text-white text-sm transition-colors"><LogOut className="w-4 h-4" /> {t('nav.logout')}</button>
          </div>
        </aside>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-x-hidden">
          <div className="flex items-center justify-between mb-6">
            <button onClick={() => setMobileSidebar(true)} className="lg:hidden p-2 -ml-2"><LayoutDashboard className="w-5 h-5 text-[#2c3e50]" /></button>
            <h1 className="text-xl font-bold text-[#2c3e50] hidden sm:block">{sidebarItems.find(s => s.id === activeTab)?.label}</h1>
            <div className="flex items-center gap-3">
              <button className="relative p-2 rounded-xl hover:bg-white"><Bell className="w-5 h-5 text-[#7f8c8d]" /><span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#c84b31] rounded-full" /></button>
              <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-[#1a5f7a]"><img src={agent?.avatar} alt="" className="w-full h-full object-cover" /></div>
            </div>
          </div>
          {renderContent()}
        </main>
      </div>

      {/* Boost Modal */}
      {showBoostModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-white rounded-2xl max-w-md w-full p-6">
            <div className="flex items-center justify-between mb-6"><h3 className="text-lg font-bold text-[#2c3e50]">{(d.boostTitle as string) || 'Booster votre annonce'}</h3><button onClick={() => setShowBoostModal(false)}><X className="w-5 h-5" /></button></div>
            <div className="space-y-3 mb-6">
              {[
                { name: (d.boostTop as string) || 'A la Une', price: '5,000 FCFA', desc: (d.boostTopDesc as string) || 'Top 3 resultats pendant 7 jours', color: 'border-[#f9d423]', icon: Star },
                { name: (d.boostUrgent as string) || 'Urgent', price: '3,000 FCFA', desc: (d.boostUrgentDesc as string) || 'Badge rouge visible pendant 7 jours', color: 'border-[#c84b31]', icon: AlertCircle },
              ].map((opt, i) => (
                <button key={i} onClick={() => confirmBoost(opt.name)} className={`w-full p-4 rounded-xl border-2 ${opt.color} text-left hover:shadow-md transition-shadow`}>
                  <div className="flex items-center justify-between"><span className="font-semibold text-[#2c3e50] flex items-center gap-2"><opt.icon className="w-5 h-5" />{opt.name}</span><span className="font-bold text-[#1a5f7a]">{opt.price}</span></div>
                  <p className="text-sm text-[#7f8c8d] mt-1">{opt.desc}</p>
                </button>
              ))}
            </div>
          </motion.div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-white rounded-2xl max-w-sm w-full p-6 text-center">
            <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4"><Trash2 className="w-6 h-6 text-[#e74c3c]" /></div>
            <h3 className="text-lg font-bold text-[#2c3e50] mb-2">{(d.deleteConfirm as string) || 'Supprimer l\'annonce ?'}</h3>
            <p className="text-sm text-[#7f8c8d] mb-6">{(d.deleteWarning as string) || 'Cette action est irreversible.'}</p>
            <div className="flex gap-3">
              <Button variant="outline" className="flex-1 rounded-xl" onClick={() => setShowDeleteConfirm(null)}>{a.cancel || 'Annuler'}</Button>
              <Button className="flex-1 bg-[#e74c3c] hover:bg-[#c0392b] rounded-xl" onClick={() => handleDelete(showDeleteConfirm)}>{a.delete || 'Supprimer'}</Button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
