import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Eye, EyeOff, Mail, Phone, Lock, User, ArrowLeft, Check, UserCircle, Building2, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/context/AuthContext';
import { useI18n } from '@/context/I18nContext';
import type { UserRole } from '@/context/AuthContext';

export default function RegisterPage() {
  const navigate = useNavigate();
  const { register } = useAuth();
  const { t, lang } = useI18n();
  const a = t('auth') as Record<string, unknown>;
  const [step, setStep] = useState(1);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [selectedRole, setSelectedRole] = useState<UserRole>('client');
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', confirmPassword: '' });
  const [otp, setOtp] = useState(['', '', '', '', '', '']);

  const types = a.types as Record<string, string> || {};
  const typeDesc = a.typeDesc as Record<string, string> || {};

  const roles: { id: UserRole; label: string; desc: string; icon: React.ElementType }[] = [
    { id: 'client', label: types.client || 'Particulier', desc: typeDesc.client || 'Je cherche un logement', icon: UserCircle },
    { id: 'agent', label: types.agent || 'Agent', desc: typeDesc.agent || 'Je publie des annonces', icon: Users },
    { id: 'agence', label: types.agence || 'Agence', desc: typeDesc.agence || 'Je gere plusieurs biens', icon: Building2 },
  ];

  const handleOtpChange = (index: number, value: string) => {
    if (value.length > 1) return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    if (value && index < 5) {
      document.getElementById(`otp-${index + 1}`)?.focus();
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 1) {
      setStep(2);
      return;
    }
    if (step === 2) {
      setLoading(true);
      await register({
        name: form.name,
        email: form.email,
        phone: form.phone,
        password: form.password,
        role: selectedRole,
      });
      setLoading(false);
      setStep(3);
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Side */}
      <div className="hidden lg:flex lg:w-1/2 relative">
        <img src="/assets/hero-villa.jpg" alt="" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-[#c84b31]/70" />
        <div className="relative z-10 flex flex-col justify-center px-16 text-white">
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }}>
            <div className="flex items-center gap-1 mb-8">
              <span className="text-3xl font-bold text-white">CAMIMO</span>
              <span className="text-xl font-bold text-[#f9d423]">cm</span>
            </div>
            <h2 className="text-3xl font-bold mb-6">{(a.registerWelcome as string) || 'Rejoignez CAMIMO'}</h2>
            <p className="text-white/80 leading-relaxed">
              {(a.registerDesc as string) || 'Creez votre compte en quelques secondes et accedez a des milliers d\'annonces immobilieres verifiees au Cameroun.'}
            </p>
          </motion.div>
        </div>
      </div>

      {/* Right Side */}
      <div className="flex-1 flex items-center justify-center px-4 sm:px-8 py-12 bg-white">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-md">
          <button onClick={() => navigate('/')} className="flex items-center gap-1 text-[#7f8c8d] hover:text-[#1a5f7a] mb-8">
            <ArrowLeft className="w-4 h-4" /> {(a.back as string) || 'Retour'}
          </button>

          {/* Progress */}
          <div className="flex items-center gap-2 mb-8">
            {[1, 2, 3].map(s => (
              <div key={s} className={`flex-1 h-2 rounded-full ${s <= step ? 'bg-[#1a5f7a]' : 'bg-[#e0e0e0]'}`} />
            ))}
          </div>

          {step === 1 && (
            <>
              <h1 className="text-2xl font-bold text-[#2c3e50] mb-2">{(a.registerTitle as string) || 'Creer un compte'}</h1>
              <p className="text-[#7f8c8d] mb-6">{(a.step as string) || 'Etape'} 1/3 - {(a.accountType as string) || 'Choisissez votre profil'}</p>

              <div className="space-y-3 mb-8">
                {roles.map(role => (
                  <button
                    key={role.id}
                    onClick={() => setSelectedRole(role.id)}
                    className={`w-full flex items-center gap-4 p-4 rounded-xl border-2 transition-all text-left ${selectedRole === role.id ? 'border-[#1a5f7a] bg-[#1a5f7a]/5' : 'border-[#e0e0e0] hover:border-[#1a5f7a]/50'}`}
                  >
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center ${selectedRole === role.id ? 'bg-[#1a5f7a] text-white' : 'bg-[#f5f6fa] text-[#7f8c8d]'}`}>
                      <role.icon className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="font-semibold text-[#2c3e50]">{role.label}</p>
                      <p className="text-sm text-[#7f8c8d]">{role.desc}</p>
                    </div>
                  </button>
                ))}
              </div>

              <Button onClick={() => setStep(2)} className="w-full bg-[#1a5f7a] hover:bg-[#0d3d4d] rounded-xl">
                {(a.continue as string) || 'Continuer'}
              </Button>
            </>
          )}

          {step === 2 && (
            <>
              <h1 className="text-2xl font-bold text-[#2c3e50] mb-2">{(a.yourInfo as string) || 'Vos informations'}</h1>
              <p className="text-[#7f8c8d] mb-6">{(a.step as string) || 'Etape'} 2/3 - {(a.fillDetails as string) || 'Remplissez vos coordonnees'}</p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-[#2c3e50] mb-1 block">{(a.name as string) || 'Nom complet'}</label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#7f8c8d]" />
                    <input type="text" value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} placeholder="Jean Dupont" className="w-full pl-10 pr-4 py-3 rounded-xl border border-[#e0e0e0] focus:outline-none focus:border-[#1a5f7a] focus:ring-2 focus:ring-[#1a5f7a]/20" required />
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-[#2c3e50] mb-1 block">Email</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#7f8c8d]" />
                    <input type="email" value={form.email} onChange={e => setForm(p => ({ ...p, email: e.target.value }))} placeholder="votre@email.com" className="w-full pl-10 pr-4 py-3 rounded-xl border border-[#e0e0e0] focus:outline-none focus:border-[#1a5f7a] focus:ring-2 focus:ring-[#1a5f7a]/20" required />
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-[#2c3e50] mb-1 block">{(a.phone as string) || 'Telephone'}</label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#7f8c8d]" />
                    <input type="tel" value={form.phone} onChange={e => setForm(p => ({ ...p, phone: e.target.value }))} placeholder="+237 6XX XXX XXX" className="w-full pl-10 pr-4 py-3 rounded-xl border border-[#e0e0e0] focus:outline-none focus:border-[#1a5f7a] focus:ring-2 focus:ring-[#1a5f7a]/20" required />
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-[#2c3e50] mb-1 block">{(a.password as string) || 'Mot de passe'}</label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#7f8c8d]" />
                    <input type={showPassword ? 'text' : 'password'} value={form.password} onChange={e => setForm(p => ({ ...p, password: e.target.value }))} placeholder={lang === 'en' ? 'Min 8 characters' : 'Min 8 caracteres'} className="w-full pl-10 pr-12 py-3 rounded-xl border border-[#e0e0e0] focus:outline-none focus:border-[#1a5f7a] focus:ring-2 focus:ring-[#1a5f7a]/20" required minLength={8} />
                    <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#7f8c8d]">{showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}</button>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Button type="button" variant="outline" onClick={() => setStep(1)} className="flex-1 rounded-xl">{(a.back as string) || 'Retour'}</Button>
                  <Button type="submit" disabled={loading} className="flex-1 bg-[#1a5f7a] hover:bg-[#0d3d4d] rounded-xl">{loading ? ((a.creating as string) || 'Creation...') : ((a.continue as string) || 'Continuer')}</Button>
                </div>
              </form>
            </>
          )}

          {step === 3 && (
            <div className="text-center py-8">
              <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="w-20 h-20 bg-[#2ecc71] rounded-full flex items-center justify-center mx-auto mb-6">
                <Check className="w-10 h-10 text-white" />
              </motion.div>
              <h2 className="text-2xl font-bold text-[#2c3e50] mb-2">{(a.otpTitle as string) || 'Compte cree !'}</h2>
              <p className="text-[#7f8c8d] mb-8">{(a.otpDesc as string) || 'Un code de verification a ete envoye a votre email.'}</p>

              <div className="flex justify-center gap-2 mb-8">
                {otp.map((digit, i) => (
                  <input key={i} id={`otp-${i}`} type="text" value={digit} onChange={e => handleOtpChange(i, e.target.value)} className="w-12 h-14 text-center text-2xl font-bold border-2 border-[#e0e0e0] rounded-xl focus:border-[#1a5f7a] focus:outline-none" maxLength={1} />
                ))}
              </div>

              <Button onClick={() => navigate('/')} className="w-full bg-[#1a5f7a] hover:bg-[#0d3d4d] rounded-xl">
                {(a.verify as string) || 'Verifier et continuer'}
              </Button>
              <p className="text-sm text-[#7f8c8d] mt-4">
                {(a.hasAccount as string) || 'Deja un compte ?'} <Link to="/login" className="text-[#1a5f7a] hover:underline">{t('nav.login')}</Link>
              </p>
            </div>
          )}

          {step !== 3 && (
            <p className="text-center text-sm text-[#7f8c8d] mt-6">
              {(a.hasAccount as string) || 'Deja un compte ?'} <Link to="/login" className="text-[#1a5f7a] font-medium hover:underline">{t('nav.login')}</Link>
            </p>
          )}
        </motion.div>
      </div>
    </div>
  );
}
