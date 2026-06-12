import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  User, Shield, Camera, Edit3, Check, MapPin, Calendar,
  Star, Home, Heart, Eye, CreditCard, Lock, FileText, Save, X, MessageCircle
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/context/AuthContext';
import { useI18n } from '@/context/I18nContext';
import { useNavigate } from 'react-router-dom';

interface KYCStep {
  label: string;
  completed: boolean;
  desc: string;
}

export default function ProfilePage() {
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  const { t, lang } = useI18n();
  const p = t('profile') as Record<string, string>;

  const personalFields = [
    { label: p.fullName || 'Nom complet', key: 'name', type: 'text' },
    { label: 'Email', key: 'email', type: 'email' },
    { label: p.phone || 'Telephone', key: 'phone', type: 'tel' },
    { label: 'WhatsApp', key: 'whatsapp', type: 'tel' },
    { label: p.city || 'Ville', key: 'city', type: 'text' },
    { label: p.neighborhood || 'Quartier', key: 'neighborhood', type: 'text' },
  ];

  const [editing, setEditing] = useState(false);
  const [saved, setSaved] = useState(false);
  const [showKYC, setShowKYC] = useState(false);
  const [form, setForm] = useState({
    name: user?.name || 'Jean-Pierre Kombou',
    email: user?.email || 'jean.kombou@email.cm',
    phone: user?.phone || '+237 6 95 42 18 37',
    city: 'Yaounde',
    neighborhood: 'Bastos',
    bio: lang === 'en'
      ? 'Professional real estate agent with more than 5 years of experience in the real estate sector in Cameroon. Specialized in high-end properties in Yaounde and Douala.'
      : 'Agent immobilier professionnel avec plus de 5 ans d\'experience dans le secteur immobilier au Cameroun. Specialise dans les biens haut standing de Yaounde et Douala.',
    whatsapp: '+237 6 95 42 18 37',
  });

  const kycSteps: KYCStep[] = [
    { label: p.emailVerified || 'Email verifie', completed: true, desc: 'jean.kombou@email.cm' },
    { label: p.phoneVerified || 'Telephone verifie', completed: true, desc: '+237 6 95 42 18 37' },
    { label: p.idCard || 'Piece d\'identite', completed: true, desc: lang === 'en' ? 'ID validated on 03/15/2024' : 'CNI validee le 15/03/2024' },
    { label: p.selfie || 'Selfie de verification', completed: true, desc: lang === 'en' ? 'Verified on 03/15/2024' : 'Verifie le 15/03/2024' },
  ];

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#f5f6fa] pt-[72px]">
        <div className="text-center">
          <User className="w-16 h-16 text-[#e0e0e0] mx-auto mb-4" />
          <h2 className="text-xl font-bold text-[#2c3e50] mb-2">{p.loginRequired || 'Connectez-vous'}</h2>
          <p className="text-[#7f8c8d] mb-6">{p.loginDesc || 'Connectez-vous pour voir votre profil'}</p>
          <Button onClick={() => navigate('/login')} className="bg-[#1a5f7a] hover:bg-[#0d3d4d] rounded-xl">{t('nav.login')}</Button>
        </div>
      </div>
    );
  }

  const handleSave = () => {
    setSaved(true);
    setEditing(false);
    setTimeout(() => setSaved(false), 3000);
  };

  const handleCancel = () => {
    setForm({
      name: user?.name || 'Jean-Pierre Kombou',
      email: user?.email || 'jean.kombou@email.cm',
      phone: user?.phone || '+237 6 95 42 18 37',
      city: 'Yaounde', neighborhood: 'Bastos',
      bio: lang === 'en'
        ? 'Professional real estate agent with more than 5 years of experience in the real estate sector in Cameroon. Specialized in high-end properties in Yaounde and Douala.'
        : 'Agent immobilier professionnel avec plus de 5 ans d\'experience dans le secteur immobilier au Cameroun. Specialise dans les biens haut standing de Yaounde et Douala.',
      whatsapp: '+237 6 95 42 18 37',
    });
    setEditing(false);
  };

  return (
    <div className="min-h-screen bg-[#f5f6fa] pt-[72px] pb-12">
      {saved && (
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="fixed top-20 right-4 z-50 bg-[#2ecc71] text-white px-4 py-3 rounded-xl shadow-lg text-sm font-medium flex items-center gap-2">
          <Check className="w-4 h-4" /> {p.saved || 'Profil mis a jour avec succes !'}
        </motion.div>
      )}

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
        {/* Header Card */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-2xl shadow-sm overflow-hidden mb-6">
          <div className="h-40 bg-[#1a5f7a] relative">
            <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(white 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
          </div>
          <div className="px-6 pb-6">
            <div className="relative flex flex-col sm:flex-row sm:items-end justify-between -mt-16 mb-4 gap-4">
              <div className="relative self-start">
                <img src={user?.avatar || '/assets/avatar-agent-1.jpg'} alt="" className="w-32 h-32 rounded-2xl object-cover border-4 border-white shadow-lg" />
                {editing && (
                  <button className="absolute bottom-2 right-2 w-8 h-8 bg-[#1a5f7a] text-white rounded-full flex items-center justify-center shadow-md hover:bg-[#0d3d4d]">
                    <Camera className="w-4 h-4" />
                  </button>
                )}
                <div className="absolute -bottom-2 -right-2 bg-[#2ecc71] text-white text-xs px-2 py-0.5 rounded-full flex items-center gap-1 shadow-sm">
                  <Shield className="w-3 h-3" /> {p.verified || 'Verifie'}
                </div>
              </div>
              <div className="flex gap-2">
                {editing ? (
                  <>
                    <Button variant="outline" size="sm" onClick={handleCancel} className="rounded-xl"><X className="w-4 h-4 mr-1" /> {p.cancel || 'Annuler'}</Button>
                    <Button size="sm" onClick={handleSave} className="bg-[#1a5f7a] hover:bg-[#0d3d4d] rounded-xl"><Save className="w-4 h-4 mr-1" /> {p.save || 'Enregistrer'}</Button>
                  </>
                ) : (
                  <Button variant="outline" size="sm" onClick={() => setEditing(true)} className="rounded-xl"><Edit3 className="w-4 h-4 mr-1" /> {p.edit || 'Modifier'}</Button>
                )}
              </div>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-[#2c3e50]">{form.name}</h1>
              <p className="text-[#7f8c8d] capitalize">{user?.role || 'Agent'} {lang === 'en' ? 'real estate' : 'immobilier'}</p>
              <div className="flex items-center gap-4 mt-2 text-sm text-[#7f8c8d] flex-wrap">
                <span className="flex items-center gap-1"><MapPin className="w-4 h-4 text-[#1a5f7a]" /> {form.city}, {form.neighborhood}</span>
                <span className="flex items-center gap-1"><Calendar className="w-4 h-4 text-[#1a5f7a]" /> {p.memberSince || 'Membre depuis'} 2024</span>
                <span className="flex items-center gap-1"><Star className="w-4 h-4 text-[#f9d423] fill-[#f9d423]" /> 4.8 (32 {p.reviews || 'avis'})</span>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-6">
            {/* Bio */}
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-white rounded-xl p-6 shadow-sm border border-[#e0e0e0]">
              <h2 className="font-semibold text-[#2c3e50] mb-4">{p.about || 'A propos'}</h2>
              {editing ? (
                <textarea value={form.bio} onChange={e => setForm(pr => ({ ...pr, bio: e.target.value }))} rows={4} className="w-full p-3 rounded-xl border border-[#e0e0e0] focus:outline-none focus:border-[#1a5f7a] text-sm resize-none" />
              ) : (
                <p className="text-[#7f8c8d] text-sm leading-relaxed">{form.bio}</p>
              )}
            </motion.div>

            {/* Personal Info */}
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="bg-white rounded-xl p-6 shadow-sm border border-[#e0e0e0]">
              <h2 className="font-semibold text-[#2c3e50] mb-4">{p.personalInfo || 'Informations personnelles'}</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {personalFields.map((field) => (
                  <div key={field.key}>
                    <label className="text-xs text-[#7f8c8d] mb-1 block">{field.label}</label>
                    {editing ? (
                      <input
                        type={field.type}
                        value={(form as Record<string, string>)[field.key]}
                        onChange={e => setForm(pr => ({ ...pr, [field.key]: e.target.value }))}
                        className="w-full p-2.5 rounded-lg border border-[#e0e0e0] focus:outline-none focus:border-[#1a5f7a] text-sm"
                      />
                    ) : (
                      <div className="flex items-center gap-2 text-sm bg-[#f5f6fa] rounded-lg px-3 py-2.5">
                        <span className="text-[#2c3e50]">{(form as Record<string, string>)[field.key]}</span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </motion.div>

            {/* KYC */}
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="bg-white rounded-xl p-6 shadow-sm border border-[#e0e0e0]">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-semibold text-[#2c3e50] flex items-center gap-2"><Shield className="w-5 h-5 text-[#2ecc71]" /> {p.kyc || 'Verification d\'identite (KYC)'}</h2>
                <button onClick={() => setShowKYC(!showKYC)} className="text-xs text-[#1a5f7a] font-medium">{showKYC ? (p.hideDetails || 'Masquer') : (p.showDetails || 'Voir details')}</button>
              </div>
              <div className="flex items-center gap-3 p-3 bg-[#2ecc71]/5 rounded-xl mb-4">
                <div className="w-10 h-10 bg-[#2ecc71] rounded-full flex items-center justify-center"><Check className="w-5 h-5 text-white" /></div>
                <div><p className="text-sm font-semibold text-[#2c3e50]">{p.kycVerified || 'Identite verifiee'}</p><p className="text-xs text-[#7f8c8d]">{p.kycDesc || 'Votre compte est pleinement verifie'}</p></div>
              </div>
              {showKYC && (
                <div className="space-y-3">
                  {kycSteps.map((step, i) => (
                    <div key={i} className="flex items-center gap-3 p-3 rounded-lg bg-[#f5f6fa]">
                      <div className={`w-6 h-6 rounded-full flex items-center justify-center ${step.completed ? 'bg-[#2ecc71]' : 'bg-[#e0e0e0]'}`}>
                        {step.completed ? <Check className="w-3.5 h-3.5 text-white" /> : <span className="text-xs text-[#7f8c8d]">{i + 1}</span>}
                      </div>
                      <div className="flex-1"><p className="text-sm font-medium text-[#2c3e50]">{step.label}</p><p className="text-xs text-[#7f8c8d]">{step.desc}</p></div>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>

            {/* Security */}
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="bg-white rounded-xl p-6 shadow-sm border border-[#e0e0e0]">
              <h2 className="font-semibold text-[#2c3e50] mb-4">{p.security || 'Securite'}</h2>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-[#f5f6fa] rounded-lg">
                  <div className="flex items-center gap-2"><Lock className="w-4 h-4 text-[#1a5f7a]" /><div><p className="text-sm font-medium text-[#2c3e50]">{p.password || 'Mot de passe'}</p><p className="text-xs text-[#7f8c8d]">{p.lastChange || 'Dernier changement il y a 3 mois'}</p></div></div>
                  <Button size="sm" variant="outline" className="rounded-lg text-xs">{p.modify || 'Modifier'}</Button>
                </div>
                <div className="flex items-center justify-between p-3 bg-[#f5f6fa] rounded-lg">
                  <div className="flex items-center gap-2"><FileText className="w-4 h-4 text-[#7f8c8d]" /><div><p className="text-sm font-medium text-[#2c3e50]">{p.exportData || 'Telecharger mes donnees'}</p><p className="text-xs text-[#7f8c8d]">{p.exportDesc || 'Export RGPD de vos donnees'}</p></div></div>
                  <Button size="sm" variant="outline" className="rounded-lg text-xs">{p.export || 'Exporter'}</Button>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            {/* Performance */}
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="bg-white rounded-xl p-6 shadow-sm border border-[#e0e0e0]">
              <h3 className="font-semibold text-[#2c3e50] mb-4">{p.performance || 'Performance'}</h3>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { value: '15', label: p.listings || 'Annonces', icon: Home, color: 'text-[#1a5f7a]' },
                  { value: '2,450', label: p.views || 'Vues', icon: Eye, color: 'text-[#2ecc71]' },
                  { value: '89', label: p.contacts || 'Contacts', icon: MessageCircle, color: 'text-[#f39c12]' },
                  { value: '34', label: p.favorites || 'Favoris', icon: Heart, color: 'text-[#c84b31]' },
                ].map((s, i) => (
                  <div key={i} className="text-center p-3 bg-[#f5f6fa] rounded-xl">
                    <s.icon className={`w-5 h-5 mx-auto mb-1 ${s.color}`} />
                    <p className="text-lg font-bold text-[#2c3e50]">{s.value}</p>
                    <p className="text-[10px] text-[#7f8c8d]">{s.label}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Plan */}
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="bg-[#1a5f7a] rounded-xl p-6 text-white">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs bg-white/20 px-2 py-0.5 rounded-full">{p.plan || 'Forfait actuel'}</span>
                <Star className="w-5 h-5 text-[#f9d423]" />
              </div>
              <p className="text-xl font-bold mb-1">Standard</p>
              <p className="text-white/70 text-sm mb-4">5,000 FCFA / {p.perMonth || 'mois'}</p>
              <div className="space-y-2 mb-4">
                {['50 ' + (p.listings || 'annonces'), '20 ' + (p.photos || 'photos') + ' / ' + (p.listing || 'annonce'), '1 ' + (p.boost || 'boost') + ' / ' + (p.month || 'mois'), p.prioritySupport || 'Support prioritaire'].map((f, i) => (
                  <div key={i} className="flex items-center gap-2 text-sm text-white/90"><Check className="w-4 h-4 text-[#f9d423]" />{f}</div>
                ))}
              </div>
              <div className="pt-3 border-t border-white/20">
                <p className="text-xs text-white/60 mb-1">{p.renewal || 'Renouvellement le'} 15 juin 2026</p>
                <div className="w-full h-1.5 bg-white/20 rounded-full"><div className="w-3/4 h-full bg-[#f9d423] rounded-full" /></div>
              </div>
              <Button className="w-full mt-4 bg-white text-[#1a5f7a] hover:bg-white/90 rounded-xl text-sm"><CreditCard className="w-4 h-4 mr-1" /> {p.changePlan || 'Changer de forfait'}</Button>
            </motion.div>

            {/* Rating */}
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="bg-white rounded-xl p-6 shadow-sm border border-[#e0e0e0]">
              <h3 className="font-semibold text-[#2c3e50] mb-3">{p.reputation || 'Reputation'}</h3>
              <div className="text-center">
                <p className="text-4xl font-bold text-[#2c3e50]">4.8</p>
                <div className="flex justify-center gap-1 my-2">
                  {[1, 2, 3, 4, 5].map(s => (
                    <Star key={s} className={`w-5 h-5 ${s <= 4 ? 'text-[#f9d423] fill-[#f9d423]' : s === 5 ? 'text-[#f9d423] fill-[#f9d423]/50' : 'text-gray-300'}`} />
                  ))}
                </div>
                <p className="text-sm text-[#7f8c8d]">{p.basedOn || 'Base sur 32 avis verifies'}</p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
