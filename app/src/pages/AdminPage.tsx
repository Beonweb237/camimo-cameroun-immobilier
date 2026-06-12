import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  LayoutDashboard, Users, Home, ClipboardCheck, CreditCard, BarChart3, Settings,
  Shield, Search, Bell, CheckCircle, XCircle, Eye, AlertTriangle,
  TrendingUp, X, LogOut, Ban, UserCheck, CalendarDays
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/context/AuthContext';
import { useI18n } from '@/context/I18nContext';
import { adminStats, listings, mockUsers, mockPayments } from '@/data/mockData';
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';

const pieData = [
  { name: 'Gratuit', value: 2340, color: '#e0e0e0' },
  { name: 'Basique', value: 1560, color: '#1a5f7a' },
  { name: 'Standard', value: 1890, color: '#2d8aaf' },
  { name: 'Premium', value: 890, color: '#f9d423' },
  { name: 'Diaspora', value: 120, color: '#c84b31' },
];

const revData = [
  { mois: 'Jan', revenus: 8500000 }, { mois: 'Fev', revenus: 9200000 },
  { mois: 'Mar', revenus: 10100000 }, { mois: 'Avr', revenus: 11200000 },
  { mois: 'Mai', revenus: 12500000 }, { mois: 'Juin', revenus: 0 },
];

const slaColors: Record<string, string> = { green: 'bg-[#2ecc71]', orange: 'bg-[#f39c12]', red: 'bg-[#e74c3c]' };

export default function AdminPage() {
  const { user, logout } = useAuth();
  const { t, lang } = useI18n();
  const ad = t('admin') as Record<string, string>;

  const adminNav = [
    { id: 'dashboard', label: ad.dashboard || 'Dashboard', icon: LayoutDashboard },
    { id: 'users', label: ad.users || 'Utilisateurs', icon: Users },
    { id: 'listings', label: ad.listings || 'Annonces', icon: Home },
    { id: 'validation', label: ad.validation || 'Validations', icon: ClipboardCheck },
    { id: 'payments', label: ad.payments || 'Paiements', icon: CreditCard },
    { id: 'reports', label: ad.reports || 'Rapports', icon: BarChart3 },
    { id: 'settings', label: ad.settings || 'Configuration', icon: Settings },
  ];

  const [activeTab, setActiveTab] = useState('dashboard');
  const [mobileSidebar, setMobileSidebar] = useState(false);
  const [userFilter, setUserFilter] = useState('all');
  const [listingFilter, setListingFilter] = useState('all');
  const [paymentFilter, setPaymentFilter] = useState('all');
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);
  const [confirmAction, setConfirmAction] = useState<{ type: string; id: string; action: string } | null>(null);

  const showToast = (message: string, type: 'success' | 'error' = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleConfirm = () => {
    if (confirmAction) {
      showToast(`${confirmAction.action} ${lang === 'en' ? 'successfully' : 'effectue avec succes'}`);
      setConfirmAction(null);
    }
  };

  const kpiCards = [
    { label: ad.users || 'Utilisateurs', value: adminStats.totalUsers.toLocaleString(), change: '+12%', icon: Users, color: 'bg-[#1a5f7a]' },
    { label: ad.listings || 'Annonces actives', value: adminStats.activeListings.toLocaleString(), change: '+8%', icon: Home, color: 'bg-[#2ecc71]' },
    { label: ad.pending || 'En attente', value: adminStats.pendingValidation.toString(), change: '-3', icon: ClipboardCheck, color: 'bg-[#f39c12]' },
    { label: ad.revenue || 'Revenus/mois', value: `${(adminStats.monthlyRevenue / 1000000).toFixed(1)}M FCFA`, change: '+15%', icon: CreditCard, color: 'bg-[#c84b31]' },
  ];

  const pendingForValidation = listings.filter(l => l.status === 'active').slice(0, 5).map((l, i) => ({
    ...l, sla: i < 1 ? 'green' : i < 3 ? 'orange' : 'red', submittedAt: `${lang === 'en' ? '' : 'Il y a'} ${i + 1}h`,
  }));

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {kpiCards.map((kpi, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
                  className="bg-white rounded-xl p-5 shadow-sm border border-[#e0e0e0]">
                  <div className="flex items-start justify-between mb-3"><div className={`w-10 h-10 ${kpi.color} rounded-lg flex items-center justify-center`}><kpi.icon className="w-5 h-5 text-white" /></div>
                    <span className="text-xs font-medium flex items-center gap-0.5 text-[#2ecc71]"><TrendingUp className="w-3 h-3" />{kpi.change}</span></div>
                  <p className="text-2xl font-bold text-[#2c3e50]">{kpi.value}</p>
                  <p className="text-sm text-[#7f8c8d]">{kpi.label}</p>
                </motion.div>
              ))}
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 bg-white rounded-xl p-6 shadow-sm border border-[#e0e0e0]">
                <h3 className="font-semibold text-[#2c3e50] mb-4">{(ad.revenueTitle as string) || 'Revenus mensuels (FCFA)'}</h3>
                <ResponsiveContainer width="100%" height={240}>
                  <AreaChart data={revData}>
                    <defs><linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#1a5f7a" stopOpacity={0.3}/><stop offset="95%" stopColor="#1a5f7a" stopOpacity={0}/></linearGradient></defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                    <XAxis dataKey="mois" stroke="#7f8c8d" fontSize={11} />
                    <YAxis stroke="#7f8c8d" fontSize={11} tickFormatter={(v) => `${(v / 1000000).toFixed(0)}M`} />
                    <Tooltip formatter={(v: number) => `${v.toLocaleString()} FCFA`} contentStyle={{ borderRadius: '8px', border: 'none' }} />
                    <Area type="monotone" dataKey="revenus" stroke="#1a5f7a" fillOpacity={1} fill="url(#colorRev)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-sm border border-[#e0e0e0]">
                <h3 className="font-semibold text-[#2c3e50] mb-4">{(ad.subscriptions as string) || 'Repartition abonnements'}</h3>
                <ResponsiveContainer width="100%" height={200}>
                  <PieChart><Pie data={pieData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} dataKey="value" paddingAngle={3}>
                    {pieData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                  </Pie><Tooltip /></PieChart>
                </ResponsiveContainer>
                <div className="flex flex-wrap gap-2 mt-2 justify-center">{pieData.map((d, i) => (<div key={i} className="flex items-center gap-1 text-xs"><div className="w-2 h-2 rounded-full" style={{ backgroundColor: d.color }} /><span className="text-[#7f8c8d]">{d.name}</span></div>))}</div>
              </div>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl p-6 shadow-sm border border-[#e0e0e0]">
                <div className="flex items-center justify-between mb-4"><h3 className="font-semibold text-[#2c3e50]">{(ad.queue as string) || "File d'attente validation"}</h3><span className="bg-[#f39c12] text-white text-xs px-2 py-0.5 rounded-full">{adminStats.pendingValidation}</span></div>
                <div className="space-y-3">
                  {pendingForValidation.map(l => (
                    <div key={l.id} className="flex items-center gap-3 p-3 bg-[#f5f6fa] rounded-lg">
                      <img src={l.images[0]} alt="" className="w-12 h-10 rounded-lg object-cover" />
                      <div className="flex-1 min-w-0"><p className="text-sm font-medium text-[#2c3e50] line-clamp-1">{l.title}</p><p className="text-xs text-[#7f8c8d]">{l.submittedAt}</p></div>
                      <div className={`w-3 h-3 rounded-full ${slaColors[l.sla]}`} />
                    </div>
                  ))}
                </div>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-sm border border-[#e0e0e0]">
                <h3 className="font-semibold text-[#2c3e50] mb-4">{(ad.alerts as string) || 'Alertes systeme'}</h3>
                <div className="space-y-3">
                  {[
                    { icon: AlertTriangle, text: lang === 'en' ? 'Validation queue > 20 listings' : "File validation > 20 annonces", color: 'text-[#f39c12]', bg: 'bg-[#f39c12]/10' },
                    { icon: Shield, text: lang === 'en' ? 'Suspicious login attempt (IP 102.244.x)' : 'Tentative connexion suspecte (IP 102.244.x)', color: 'text-[#e74c3c]', bg: 'bg-red-50' },
                    { icon: TrendingUp, text: lang === 'en' ? 'Growth +15% this month' : 'Croissance +15% ce mois', color: 'text-[#2ecc71]', bg: 'bg-green-50' },
                    { icon: Users, text: lang === 'en' ? '5 new signups today' : "5 nouveaux inscrits aujourd'hui", color: 'text-[#1a5f7a]', bg: 'bg-[#1a5f7a]/10' },
                  ].map((alert, i) => (
                    <div key={i} className={`flex items-center gap-3 p-3 rounded-lg ${alert.bg}`}><alert.icon className={`w-5 h-5 ${alert.color}`} /><span className="text-sm text-[#2c3e50]">{alert.text}</span></div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );

      case 'users':
        const filteredUsers = mockUsers.filter(u => userFilter === 'all' || u.role === userFilter);
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between flex-wrap gap-3">
              <h2 className="text-xl font-bold text-[#2c3e50]">{ad.users || 'Utilisateurs'} ({filteredUsers.length})</h2>
              <div className="flex gap-2">
                {['all', 'particulier', 'agent', 'agence'].map(f => (
                  <button key={f} onClick={() => setUserFilter(f)} className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${userFilter === f ? 'bg-[#1a5f7a] text-white' : 'bg-[#f5f6fa] text-[#7f8c8d]'}`}>{f === 'all' ? (ad.allUsers || 'Tous') : f}</button>
                ))}
              </div>
            </div>
            <div className="bg-white rounded-xl shadow-sm border border-[#e0e0e0] overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full"><thead className="bg-[#f5f6fa]"><tr><th className="text-left px-4 py-3 text-xs font-medium text-[#7f8c8d] uppercase">{ad.colUser || 'Utilisateur'}</th><th className="text-left px-4 py-3 text-xs font-medium text-[#7f8c8d] uppercase">{ad.colRole || 'Role'}</th><th className="text-left px-4 py-3 text-xs font-medium text-[#7f8c8d] uppercase">{ad.colStatus || 'Statut'}</th><th className="text-left px-4 py-3 text-xs font-medium text-[#7f8c8d] uppercase">{ad.colListings || 'Annonces'}</th><th className="text-left px-4 py-3 text-xs font-medium text-[#7f8c8d] uppercase">{ad.colJoined || 'Inscrit'}</th><th className="text-left px-4 py-3 text-xs font-medium text-[#7f8c8d] uppercase">{ad.colActions || 'Actions'}</th></tr></thead>
                  <tbody className="divide-y divide-[#e0e0e0]">
                    {filteredUsers.map(u => (
                      <tr key={u.id} className="hover:bg-[#f5f6fa]/50">
                        <td className="px-4 py-3"><div className="flex items-center gap-3"><img src={u.avatar} alt="" className="w-9 h-9 rounded-full object-cover" /><div><p className="text-sm font-medium text-[#2c3e50]">{u.name}</p><p className="text-xs text-[#7f8c8d]">{u.email}</p></div></div></td>
                        <td className="px-4 py-3"><span className="text-xs capitalize bg-[#1a5f7a]/10 text-[#1a5f7a] px-2 py-0.5 rounded-full">{u.role}</span></td>
                        <td className="px-4 py-3"><span className={`text-xs px-2 py-0.5 rounded-full ${u.status === 'active' ? 'bg-green-100 text-[#2ecc71]' : u.status === 'suspended' ? 'bg-red-100 text-[#e74c3c]' : 'bg-yellow-100 text-[#f39c12]'}`}>{u.status}</span></td>
                        <td className="px-4 py-3 text-sm">{u.listingsCount}</td>
                        <td className="px-4 py-3 text-xs text-[#7f8c8d]">{u.memberSince}</td>
                        <td className="px-4 py-3"><div className="flex items-center gap-1">
                          <button className="p-1.5 rounded-lg hover:bg-[#1a5f7a]/10 text-[#1a5f7a]"><Eye className="w-4 h-4" /></button>
                          {u.status === 'active' ? <button onClick={() => setConfirmAction({ type: 'user', id: u.id, action: lang === 'en' ? 'Suspension' : 'Suspension' })} className="p-1.5 rounded-lg hover:bg-yellow-50 text-[#f39c12]"><Ban className="w-4 h-4" /></button> : <button onClick={() => setConfirmAction({ type: 'user', id: u.id, action: lang === 'en' ? 'Reactivation' : 'Reactivation' })} className="p-1.5 rounded-lg hover:bg-green-50 text-[#2ecc71]"><UserCheck className="w-4 h-4" /></button>}
                        </div></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        );

      case 'listings':
        const filteredListings = listings.filter(l => listingFilter === 'all' || l.status === listingFilter);
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between flex-wrap gap-3">
              <h2 className="text-xl font-bold text-[#2c3e50]">{ad.listings || 'Annonces'} ({filteredListings.length})</h2>
              <div className="flex gap-2">
                {['all', 'active', 'pending', 'reserved'].map(f => (
                  <button key={f} onClick={() => setListingFilter(f)} className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${listingFilter === f ? 'bg-[#1a5f7a] text-white' : 'bg-[#f5f6fa] text-[#7f8c8d]'}`}>{f === 'all' ? (ad.allUsers || 'Toutes') : f}</button>
                ))}
              </div>
            </div>
            <div className="bg-white rounded-xl shadow-sm border border-[#e0e0e0] overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full"><thead className="bg-[#f5f6fa]"><tr><th className="text-left px-4 py-3 text-xs font-medium text-[#7f8c8d] uppercase">{ad.colListing || 'Annonce'}</th><th className="text-left px-4 py-3 text-xs font-medium text-[#7f8c8d] uppercase">{ad.colAgent || 'Agent'}</th><th className="text-left px-4 py-3 text-xs font-medium text-[#7f8c8d] uppercase">{ad.colPrice || 'Prix'}</th><th className="text-left px-4 py-3 text-xs font-medium text-[#7f8c8d] uppercase">{ad.colViews || 'Vues'}</th><th className="text-left px-4 py-3 text-xs font-medium text-[#7f8c8d] uppercase">{ad.colStatus || 'Statut'}</th><th className="text-left px-4 py-3 text-xs font-medium text-[#7f8c8d] uppercase">{ad.colActions || 'Actions'}</th></tr></thead>
                  <tbody className="divide-y divide-[#e0e0e0]">
                    {filteredListings.map(l => (
                      <tr key={l.id} className="hover:bg-[#f5f6fa]/50">
                        <td className="px-4 py-3"><div className="flex items-center gap-3"><img src={l.images[0]} alt="" className="w-12 h-10 rounded-lg object-cover" /><div><p className="text-sm font-medium text-[#2c3e50] line-clamp-1">{l.title}</p><p className="text-xs text-[#7f8c8d]">{l.neighborhood}, {l.city}</p></div></div></td>
                        <td className="px-4 py-3 text-sm">{mockUsers.find(u => u.id === l.agentId || u.id === 'u-001')?.name || 'Agent'}</td>
                        <td className="px-4 py-3 text-sm font-medium text-[#1a5f7a]">{l.price.toLocaleString()} F</td>
                        <td className="px-4 py-3 text-sm">{l.views}</td>
                        <td className="px-4 py-3"><span className={`px-2 py-0.5 rounded-full text-xs font-medium ${l.status === 'active' ? 'bg-[#2ecc71] text-white' : l.status === 'pending' ? 'bg-[#f39c12] text-white' : 'bg-[#7f8c8d] text-white'}`}>{l.status}</span></td>
                        <td className="px-4 py-3"><div className="flex items-center gap-1"><button className="p-1.5 rounded-lg hover:bg-[#1a5f7a]/10 text-[#1a5f7a]"><Eye className="w-4 h-4" /></button><button onClick={() => setConfirmAction({ type: 'listing', id: l.id, action: lang === 'en' ? 'Deletion' : 'Suppression' })} className="p-1.5 rounded-lg hover:bg-red-50 text-[#e74c3c]"><X className="w-4 h-4" /></button></div></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        );

      case 'validation':
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between flex-wrap gap-3">
              <h2 className="text-xl font-bold text-[#2c3e50]">{(ad.validationTitle as string) || 'Validation des annonces'}</h2>
              <div className="flex gap-2 text-xs">
                <span className="flex items-center gap-1 bg-[#2ecc71] text-white px-2 py-1 rounded-full"><span className="w-2 h-2 bg-white rounded-full" /> {'<'}1h SLA OK</span>
                <span className="flex items-center gap-1 bg-[#f39c12] text-white px-2 py-1 rounded-full"><span className="w-2 h-2 bg-white rounded-full" /> 1-2h</span>
                <span className="flex items-center gap-1 bg-[#e74c3c] text-white px-2 py-1 rounded-full"><span className="w-2 h-2 bg-white rounded-full" /> {'>'}2h {lang === 'en' ? 'Critical' : 'Critique'}</span>
              </div>
            </div>
            <div className="bg-white rounded-xl shadow-sm border border-[#e0e0e0] overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full"><thead className="bg-[#f5f6fa]"><tr><th className="text-left px-4 py-3 text-xs font-medium text-[#7f8c8d] uppercase">ID</th><th className="text-left px-4 py-3 text-xs font-medium text-[#7f8c8d] uppercase">{ad.colPhoto || 'Photo'}</th><th className="text-left px-4 py-3 text-xs font-medium text-[#7f8c8d] uppercase">{ad.colTitle || 'Titre'}</th><th className="text-left px-4 py-3 text-xs font-medium text-[#7f8c8d] uppercase">{ad.colAgent || 'Agent'}</th><th className="text-left px-4 py-3 text-xs font-medium text-[#7f8c8d] uppercase">{ad.colSubmitted || 'Soumis'}</th><th className="text-left px-4 py-3 text-xs font-medium text-[#7f8c8d] uppercase">SLA</th><th className="text-left px-4 py-3 text-xs font-medium text-[#7f8c8d] uppercase">{ad.colActions || 'Actions'}</th></tr></thead>
                  <tbody className="divide-y divide-[#e0e0e0]">
                    {pendingForValidation.map(l => {
                      const agent = mockUsers.find(u => u.id === 'u-001');
                      return (
                        <tr key={l.id} className="hover:bg-[#f5f6fa]/50">
                          <td className="px-4 py-3 text-sm text-[#7f8c8d]">#{l.id.split('-')[1]}</td>
                          <td className="px-4 py-3"><img src={l.images[0]} alt="" className="w-12 h-10 rounded-lg object-cover" /></td>
                          <td className="px-4 py-3 text-sm font-medium text-[#2c3e50]">{l.title}</td>
                          <td className="px-4 py-3 text-sm">{agent?.name}</td>
                          <td className="px-4 py-3 text-sm text-[#7f8c8d]">{l.submittedAt}</td>
                          <td className="px-4 py-3"><div className={`w-3 h-3 rounded-full ${slaColors[l.sla]}`} /></td>
                          <td className="px-4 py-3"><div className="flex items-center gap-1">
                            <button onClick={() => showToast(lang === 'en' ? 'Listing validated' : 'Annonce validee', 'success')} className="p-1.5 rounded-lg bg-[#2ecc71]/10 text-[#2ecc71] hover:bg-[#2ecc71]/20"><CheckCircle className="w-4 h-4" /></button>
                            <button onClick={() => showToast(lang === 'en' ? 'Listing rejected' : 'Annonce rejetee', 'error')} className="p-1.5 rounded-lg bg-red-50 text-[#e74c3c] hover:bg-red-100"><XCircle className="w-4 h-4" /></button>
                            <button className="p-1.5 rounded-lg bg-[#f5f6fa] text-[#7f8c8d]"><Eye className="w-4 h-4" /></button>
                          </div></td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        );

      case 'payments':
        const filteredPayments = mockPayments.filter(p => paymentFilter === 'all' || p.status === paymentFilter);
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between flex-wrap gap-3">
              <h2 className="text-xl font-bold text-[#2c3e50]">{ad.payments || 'Paiements'} ({filteredPayments.length})</h2>
              <div className="flex gap-2">
                {['all', 'completed', 'pending', 'failed'].map(f => (
                  <button key={f} onClick={() => setPaymentFilter(f)} className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${paymentFilter === f ? 'bg-[#1a5f7a] text-white' : 'bg-[#f5f6fa] text-[#7f8c8d]'}`}>{f === 'all' ? (ad.allUsers || 'Tous') : f === 'completed' ? (ad.completed || 'Reussis') : f === 'pending' ? (ad.pending || 'En attente') : (ad.failed || 'Echoues')}</button>
                ))}
              </div>
            </div>
            <div className="bg-white rounded-xl shadow-sm border border-[#e0e0e0] overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full"><thead className="bg-[#f5f6fa]"><tr><th className="text-left px-4 py-3 text-xs font-medium text-[#7f8c8d] uppercase">ID</th><th className="text-left px-4 py-3 text-xs font-medium text-[#7f8c8d] uppercase">{ad.colUser || 'Utilisateur'}</th><th className="text-left px-4 py-3 text-xs font-medium text-[#7f8c8d] uppercase">{ad.colType || 'Type'}</th><th className="text-left px-4 py-3 text-xs font-medium text-[#7f8c8d] uppercase">{ad.colAmount || 'Montant'}</th><th className="text-left px-4 py-3 text-xs font-medium text-[#7f8c8d] uppercase">{ad.colMethod || 'Methode'}</th><th className="text-left px-4 py-3 text-xs font-medium text-[#7f8c8d] uppercase">{ad.colStatus || 'Statut'}</th><th className="text-left px-4 py-3 text-xs font-medium text-[#7f8c8d] uppercase">{ad.colDate || 'Date'}</th></tr></thead>
                  <tbody className="divide-y divide-[#e0e0e0]">
                    {filteredPayments.map(p => (
                      <tr key={p.id} className="hover:bg-[#f5f6fa]/50">
                        <td className="px-4 py-3 text-sm text-[#7f8c8d]">{p.id}</td>
                        <td className="px-4 py-3 text-sm font-medium text-[#2c3e50]">{p.userName}</td>
                        <td className="px-4 py-3"><span className="text-xs bg-[#1a5f7a]/10 text-[#1a5f7a] px-2 py-0.5 rounded-full">{p.type === 'subscription' ? (ad.subscriptionsLabel || 'Abonnement') : (ad.boostsLabel || 'Boost')}</span></td>
                        <td className="px-4 py-3 text-sm font-medium text-[#1a5f7a]">{p.amount.toLocaleString()} FCFA</td>
                        <td className="px-4 py-3 text-sm">{p.method}</td>
                        <td className="px-4 py-3"><span className={`text-xs px-2 py-0.5 rounded-full ${p.status === 'completed' ? 'bg-green-100 text-[#2ecc71]' : p.status === 'pending' ? 'bg-yellow-100 text-[#f39c12]' : 'bg-red-100 text-[#e74c3c]'}`}>{p.status}</span></td>
                        <td className="px-4 py-3 text-sm text-[#7f8c8d]">{p.date}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        );

      case 'reports':
        return (
          <div className="space-y-6">
            <h2 className="text-xl font-bold text-[#2c3e50]">{ad.reports || 'Rapports'}</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl p-6 shadow-sm border border-[#e0e0e0]">
                <h3 className="font-semibold text-[#2c3e50] mb-4">{(ad.registrations as string) || 'Inscriptions par mois'}</h3>
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={[{ m: 'Jan', u: 320 }, { m: 'Fev', u: 280 }, { m: 'Mar', u: 350 }, { m: 'Avr', u: 410 }, { m: 'Mai', u: 342 }]}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" /><XAxis dataKey="m" fontSize={11} stroke="#7f8c8d" /><YAxis fontSize={11} stroke="#7f8c8d" /><Tooltip /><Bar dataKey="u" name={ad.users || 'Utilisateurs'} fill="#1a5f7a" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-sm border border-[#e0e0e0]">
                <h3 className="font-semibold text-[#2c3e50] mb-4">{(ad.listingsByCity as string) || 'Annonces par ville'}</h3>
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={[{ v: 'Yaounde', a: 3420 }, { v: 'Douala', a: 2850 }, { v: 'Bafoussam', a: 980 }, { v: 'Bamenda', a: 760 }, { v: 'Buea', a: 650 }]}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" /><XAxis dataKey="v" fontSize={10} stroke="#7f8c8d" /><YAxis fontSize={11} stroke="#7f8c8d" /><Tooltip /><Bar dataKey="a" name={ad.listings || 'Annonces'} fill="#c84b31" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                { label: ad.conversionRate || 'Taux de conversion', value: '12.4%', icon: TrendingUp, color: 'text-[#2ecc71]' },
                { label: ad.satisfaction || 'Satisfaction client', value: '4.7/5', icon: Shield, color: 'text-[#f9d423]' },
                { label: ad.avgValidation || 'Delai moyen validation', value: '2.1h', icon: CalendarDays, color: 'text-[#1a5f7a]' },
              ].map((r, i) => (
                <div key={i} className="bg-white rounded-xl p-5 shadow-sm border border-[#e0e0e0] flex items-center gap-4"><r.icon className={`w-10 h-10 ${r.color}`} /><div><p className="text-2xl font-bold text-[#2c3e50]">{r.value}</p><p className="text-sm text-[#7f8c8d]">{r.label}</p></div></div>
              ))}
            </div>
          </div>
        );

      case 'settings':
        return (
          <div className="max-w-2xl space-y-6">
            <div className="bg-white rounded-xl p-6 shadow-sm border border-[#e0e0e0]">
              <h3 className="font-semibold text-[#2c3e50] mb-4">{(ad.config as string) || 'Configuration generale'}</h3>
              <div className="space-y-4">
                {[
                  { label: (ad.autoValidation as string) || 'Validation automatique', desc: (ad.autoValidationDesc as string) || 'Valider les annonces des agents verifies', checked: false },
                  { label: (ad.emailNotif as string) || 'Notifications email', desc: (ad.emailNotifDesc as string) || 'Envoyer des emails de rapport hebdomadaire', checked: true },
                  { label: (ad.maintenance as string) || 'Mode maintenance', desc: (ad.maintenanceDesc as string) || 'Mettre le site en maintenance', checked: false },
                  { label: (ad.openReg as string) || 'Inscriptions ouvertes', desc: (ad.openRegDesc as string) || 'Accepter de nouveaux utilisateurs', checked: true },
                ].map((cfg, i) => (
                  <label key={i} className="flex items-center justify-between p-3 bg-[#f5f6fa] rounded-lg cursor-pointer hover:bg-[#e0e0e0]/50 transition-colors">
                    <div><p className="text-sm font-medium text-[#2c3e50]">{cfg.label}</p><p className="text-xs text-[#7f8c8d]">{cfg.desc}</p></div>
                    <div className={`w-12 h-6 rounded-full relative transition-colors ${cfg.checked ? 'bg-[#2ecc71]' : 'bg-[#e0e0e0]'}`}><div className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow transition-transform ${cfg.checked ? 'left-7' : 'left-1'}`} /></div>
                  </label>
                ))}
              </div>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-sm border border-[#e0e0e0]">
              <h3 className="font-semibold text-[#2c3e50] mb-4">{(ad.pricing as string) || 'Tarification'}</h3>
              <div className="space-y-3">
                {[
                  { name: (ad.planFree as string) || 'Gratuit', price: '0 FCFA' },
                  { name: (ad.planBasic as string) || 'Basique', price: '2,000 FCFA/mois' },
                  { name: (ad.planStd as string) || 'Standard', price: '5,000 FCFA/mois' },
                  { name: (ad.planPrem as string) || 'Premium', price: '10,000 FCFA/mois' },
                  { name: (ad.planDia as string) || 'Diaspora', price: '25,000 FCFA/mois' },
                ].map((plan, i) => (
                  <div key={i} className="flex items-center justify-between p-3 bg-[#f5f6fa] rounded-lg"><span className="text-sm font-medium">{plan.name}</span><span className="text-sm text-[#1a5f7a] font-medium">{plan.price}</span></div>
                ))}
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-[#f5f6fa] pt-[72px]">
      {toast && (
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}
          className={`fixed top-20 right-4 z-[70] px-4 py-3 rounded-xl shadow-lg text-white text-sm font-medium ${toast.type === 'success' ? 'bg-[#2ecc71]' : 'bg-[#e74c3c]'}`}>
          {toast.message}
        </motion.div>
      )}

      {confirmAction && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} className="bg-white rounded-2xl max-w-sm w-full p-6 text-center">
            <h3 className="text-lg font-bold text-[#2c3e50] mb-2">{confirmAction.action} ?</h3>
            <p className="text-sm text-[#7f8c8d] mb-6">{(ad.confirmAction as string) || 'Confirmez cette action.'}</p>
            <div className="flex gap-3"><Button variant="outline" className="flex-1 rounded-xl" onClick={() => setConfirmAction(null)}>{lang === 'en' ? 'Cancel' : 'Annuler'}</Button><Button className="flex-1 bg-[#1a5f7a] rounded-xl" onClick={handleConfirm}>{lang === 'en' ? 'Confirm' : 'Confirmer'}</Button></div>
          </motion.div>
        </div>
      )}

      <div className="flex">
        {mobileSidebar && <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setMobileSidebar(false)} />}
        <aside className={`fixed lg:static inset-y-0 left-0 z-50 w-64 bg-[#2c3e50] text-white transform transition-transform lg:transform-none ${mobileSidebar ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 flex flex-col h-screen lg:h-[calc(100vh-72px)] overflow-y-auto`}>
          <div className="p-6 border-b border-white/10"><div className="flex items-center gap-2"><Shield className="w-5 h-5 text-[#f9d423]" /><span className="text-lg font-bold">Admin Panel</span></div></div>
          <div className="flex-1 py-4 px-3 space-y-1">
            {adminNav.map(item => (
              <button key={item.id} onClick={() => { setActiveTab(item.id); setMobileSidebar(false); }} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-all ${activeTab === item.id ? 'bg-white text-[#2c3e50] font-medium' : 'text-white/70 hover:bg-white/10 hover:text-white'}`}><item.icon className="w-5 h-5" />{item.label}</button>
            ))}
          </div>
          <div className="p-4 border-t border-white/10">
            <div className="flex items-center gap-3 mb-3"><img src={user?.avatar} alt="" className="w-10 h-10 rounded-full" /><div><p className="text-sm font-medium">{user?.name}</p><p className="text-xs text-white/50">{(ad.superAdmin as string) || 'Super Admin'}</p></div></div>
            <button onClick={() => { logout(); }} className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-white/70 hover:bg-white/10 hover:text-white text-sm transition-colors"><LogOut className="w-4 h-4" /> {(ad.logout as string) || 'Deconnexion'}</button>
          </div>
        </aside>
        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-x-hidden">
          <div className="flex items-center justify-between mb-6">
            <button onClick={() => setMobileSidebar(true)} className="lg:hidden p-2 -ml-2"><LayoutDashboard className="w-5 h-5 text-[#2c3e50]" /></button>
            <h1 className="text-xl font-bold text-[#2c3e50] hidden sm:block">{adminNav.find(s => s.id === activeTab)?.label}</h1>
            <div className="flex items-center gap-3"><div className="relative hidden sm:block"><Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#7f8c8d]" /><input placeholder={(ad.search as string) || 'Rechercher...'} className="pl-9 pr-4 py-2 rounded-xl border border-[#e0e0e0] text-sm focus:outline-none focus:border-[#1a5f7a]" /></div><button className="relative p-2 rounded-xl hover:bg-white"><Bell className="w-5 h-5 text-[#7f8c8d]" /><span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#c84b31] rounded-full" /></button><div className="w-10 h-10 rounded-full overflow-hidden border-2 border-[#f9d423]"><img src={user?.avatar} alt="" className="w-full h-full object-cover" /></div></div>
          </div>
          {renderContent()}
        </main>
      </div>
    </div>
  );
}
