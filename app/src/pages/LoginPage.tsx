import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Eye, EyeOff, Mail, Phone, Lock, ArrowLeft, Shield, BadgeCheck, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/context/AuthContext';
import { useI18n } from '@/context/I18nContext';

export default function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const { t } = useI18n();
  const a = t('auth') as Record<string, unknown>;
  const [mode, setMode] = useState<'email' | 'phone'>('email');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [form, setForm] = useState({ email: '', phone: '', password: '' });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    const identifier = mode === 'email' ? form.email : form.phone;
    const success = await login(identifier, form.password);
    if (success) {
      navigate('/');
    } else {
      setError('Identifiants incorrects');
    }
    setLoading(false);
  };

  const quickLogin = (email: string) => {
    setForm(prev => ({ ...prev, email }));
  };

  const features = [
    { icon: BadgeCheck, text: (a.verifiedAds as string) || 'Annonces verifiees par nos experts' },
    { icon: Shield, text: (a.secureTrans as string) || 'Transactions 100% securisees' },
    { icon: Clock, text: (a.support24 as string) || 'Support client 24h/24' },
  ];

  return (
    <div className="min-h-screen flex">
      {/* Left Side - Visual */}
      <div className="hidden lg:flex lg:w-1/2 relative">
        <img src="/assets/hero-villa.jpg" alt="" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-[#1a5f7a]/80" />
        <div className="relative z-10 flex flex-col justify-center px-16 text-white">
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
            <div className="flex items-center gap-1 mb-8">
              <span className="text-3xl font-bold text-white">CAMIMO</span>
              <span className="text-xl font-bold text-[#f9d423]">cm</span>
            </div>
            <h2 className="text-3xl font-bold mb-6">{(a.welcome as string) || 'Bienvenue sur CAMIMO'}</h2>
            <p className="text-white/80 mb-8 leading-relaxed">
              {(a.welcomeDesc as string) || 'La plateforme immobiliere de reference au Cameroun. Rejoignez des milliers de Camerounais qui trouvent leur logement ideal chaque mois.'}
            </p>
            <div className="space-y-4">
              {features.map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <item.icon className="w-5 h-5 text-[#f9d423]" />
                  <span className="text-white/90">{item.text}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Right Side - Form */}
      <div className="flex-1 flex items-center justify-center px-4 sm:px-8 py-12 bg-white">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="w-full max-w-md">
          <button onClick={() => navigate('/')} className="flex items-center gap-1 text-[#7f8c8d] hover:text-[#1a5f7a] mb-8">
            <ArrowLeft className="w-4 h-4" /> {(a.back as string) || 'Retour'}
          </button>

          <h1 className="text-2xl font-bold text-[#2c3e50] mb-2">{(a.loginTitle as string) || 'Se connecter'}</h1>
          <p className="text-[#7f8c8d] mb-6">{(a.loginSubtitle as string) || 'Accedez a votre compte CAMIMO'}</p>

          {/* Mode Toggle */}
          <div className="flex bg-[#f5f6fa] rounded-full p-1 mb-6">
            <button onClick={() => setMode('email')} className={`flex-1 py-2 rounded-full text-sm font-medium transition-all ${mode === 'email' ? 'bg-white text-[#1a5f7a] shadow-sm' : 'text-[#7f8c8d]'}`}>
              <Mail className="w-4 h-4 inline mr-1" /> Email
            </button>
            <button onClick={() => setMode('phone')} className={`flex-1 py-2 rounded-full text-sm font-medium transition-all ${mode === 'phone' ? 'bg-white text-[#1a5f7a] shadow-sm' : 'text-[#7f8c8d]'}`}>
              <Phone className="w-4 h-4 inline mr-1" /> {(a.phone as string) || 'Telephone'}
            </button>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-600 rounded-lg p-3 mb-4 text-sm">{error}</div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === 'email' ? (
              <div>
                <label className="text-sm font-medium text-[#2c3e50] mb-1 block">Email</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#7f8c8d]" />
                  <input
                    type="email"
                    value={form.email}
                    onChange={e => setForm(prev => ({ ...prev, email: e.target.value }))}
                    placeholder="votre@email.com"
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-[#e0e0e0] focus:outline-none focus:border-[#1a5f7a] focus:ring-2 focus:ring-[#1a5f7a]/20"
                    required
                  />
                </div>
              </div>
            ) : (
              <div>
                <label className="text-sm font-medium text-[#2c3e50] mb-1 block">{(a.phone as string) || 'Telephone'}</label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#7f8c8d]" />
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={e => setForm(prev => ({ ...prev, phone: e.target.value }))}
                    placeholder="+237 6XX XXX XXX"
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-[#e0e0e0] focus:outline-none focus:border-[#1a5f7a] focus:ring-2 focus:ring-[#1a5f7a]/20"
                    required
                  />
                </div>
              </div>
            )}

            <div>
              <label className="text-sm font-medium text-[#2c3e50] mb-1 block">{(a.password as string) || 'Mot de passe'}</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#7f8c8d]" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={form.password}
                  onChange={e => setForm(prev => ({ ...prev, password: e.target.value }))}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-12 py-3 rounded-xl border border-[#e0e0e0] focus:outline-none focus:border-[#1a5f7a] focus:ring-2 focus:ring-[#1a5f7a]/20"
                  required
                />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#7f8c8d]">
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 text-sm text-[#7f8c8d] cursor-pointer">
                <input type="checkbox" className="accent-[#1a5f7a]" />
                {(a.rememberMe as string) || 'Se souvenir de moi'}
              </label>
              <button type="button" className="text-sm text-[#1a5f7a] hover:underline">{(a.forgotPassword as string) || 'Mot de passe oublie ?'}</button>
            </div>

            <Button type="submit" disabled={loading} className="w-full bg-[#1a5f7a] hover:bg-[#0d3d4d] rounded-xl py-3">
              {loading ? ((a.loading as string) || 'Connexion...') : ((a.loginTitle as string) || 'Se connecter')}
            </Button>
          </form>

          {/* Quick login buttons for demo */}
          <div className="mt-6">
            <p className="text-xs text-[#7f8c8d] text-center mb-3">{(a.quickLogin as string) || 'Demo - Connexion rapide'}</p>
            <div className="grid grid-cols-3 gap-2">
              {[
                { email: 'jean@email.cm', label: (a.client as string) || 'Client', role: 'client' as const },
                { email: 'marie@email.cm', label: (a.agent as string) || 'Agent', role: 'agent' as const },
                { email: 'admin@camimo.cm', label: (a.admin as string) || 'Admin', role: 'admin' as const },
              ].map((u) => (
                <button
                  key={u.email}
                  onClick={() => { quickLogin(u.email); }}
                  className="text-xs bg-[#f5f6fa] hover:bg-[#1a5f7a]/10 text-[#1a5f7a] rounded-lg py-2 transition-colors"
                >
                  {u.label}
                </button>
              ))}
            </div>
          </div>

          <p className="text-center text-sm text-[#7f8c8d] mt-6">
            {(a.noAccount as string) || "Pas encore de compte ?"} <Link to="/register" className="text-[#1a5f7a] font-medium hover:underline">{t('nav.register')}</Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
