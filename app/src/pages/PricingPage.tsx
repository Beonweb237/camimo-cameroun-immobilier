import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Star, Zap, Shield, Globe, ArrowRight, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useI18n } from '@/context/I18nContext';
import { subscriptionPlans } from '@/data/mockData';

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.5 } }),
};

export default function PricingPage() {
  const { t, lang } = useI18n();
  const p = t('pricing') as Record<string, unknown>;
  const boosts = p.boosts as Record<string, string> || {};

  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');
  const [showPayment, setShowPayment] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);

  const handleSubscribe = (planId: string) => {
    setSelectedPlan(planId);
    setShowPayment(true);
  };

  return (
    <div className="min-h-screen bg-[#f5f6fa] pt-[72px]">
      {/* Header */}
      <div className="bg-[#1a5f7a] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-3xl md:text-4xl font-bold text-white mb-4">
            {(p.title as string) || 'Choisissez votre forfait'}
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-white/80 max-w-xl mx-auto">
            {(p.subtitle as string) || 'Des solutions adaptees a chaque besoin.'}
          </motion.p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        {/* Billing Toggle */}
        <div className="flex justify-center mb-10">
          <div className="inline-flex bg-white rounded-full p-1 shadow-sm border border-[#e0e0e0]">
            <button onClick={() => setBillingCycle('monthly')} className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${billingCycle === 'monthly' ? 'bg-[#1a5f7a] text-white' : 'text-[#7f8c8d]'}`}>
              {(p.monthly as string) || 'Mensuel'}
            </button>
            <button onClick={() => setBillingCycle('yearly')} className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${billingCycle === 'yearly' ? 'bg-[#1a5f7a] text-white' : 'text-[#7f8c8d]'}`}>
              {(p.yearly as string) || 'Annuel'} <span className="text-xs bg-[#f9d423] text-[#2c3e50] px-1.5 py-0.5 rounded-full ml-1">{(p.yearlyDiscount as string) || '-20%'}</span>
            </button>
          </div>
        </div>

        {/* Plans */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {subscriptionPlans.map((plan, i) => {
            const price = billingCycle === 'yearly' ? Math.floor(plan.price * 0.8 * 12) : plan.price;
            return (
              <motion.div
                key={plan.id}
                initial="hidden" whileInView="visible" viewport={{ once: true }}
                variants={fadeInUp} custom={i}
                className={`relative bg-white rounded-2xl p-6 shadow-sm border-2 transition-all hover:shadow-lg ${plan.popular ? 'border-[#1a5f7a] lg:scale-105 lg:-my-2' : 'border-[#e0e0e0]'}`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#1a5f7a] text-white text-xs font-medium px-3 py-1 rounded-full flex items-center gap-1">
                    <Star className="w-3 h-3" /> {(p.popular as string) || 'Populaire'}
                  </div>
                )}
                <div className="text-center mb-6">
                  <h3 className="font-bold text-lg text-[#2c3e50]">{plan.name}</h3>
                  <div className="mt-3">
                    <span className="text-3xl font-bold text-[#1a5f7a]">{price === 0 ? ((p.free as string) || 'Gratuit') : `${price.toLocaleString()} F`}</span>
                    {price > 0 && <span className="text-sm text-[#7f8c8d]">/{billingCycle === 'yearly' ? ((p.perYear as string) || 'an') : ((p.perMonth as string) || 'mois')}</span>}
                  </div>
                </div>
                <ul className="space-y-3 mb-6">
                  {plan.features.map((f, fi) => (
                    <li key={fi} className="flex items-start gap-2 text-sm">
                      <Check className="w-4 h-4 text-[#2ecc71] shrink-0 mt-0.5" />
                      <span className="text-[#2c3e50]">{f}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  onClick={() => handleSubscribe(plan.id)}
                  className={`w-full rounded-xl ${plan.popular ? 'bg-[#1a5f7a] hover:bg-[#0d3d4d] text-white' : 'bg-[#f5f6fa] text-[#2c3e50] hover:bg-[#e0e0e0]'}`}
                >
                  {(p.choose as string) || 'Choisir'}
                </Button>
              </motion.div>
            );
          })}
        </div>

        {/* Boosts Section */}
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} custom={0} className="mt-16">
          <h2 className="text-2xl font-bold text-[#2c3e50] text-center mb-8">{boosts.title || 'Options de boost'}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
            {[
              { name: boosts.top || 'A la Une', price: '5,000 FCFA', desc: lang === 'en' ? 'Top 3 search results for 7 days' : 'Top 3 des resultats de recherche pendant 7 jours', icon: Zap, color: 'bg-[#f9d423]' },
              { name: boosts.urgent || 'Urgent', price: '3,000 FCFA', desc: lang === 'en' ? 'Red badge visible for 7 days' : 'Badge rouge visible pendant 7 jours', icon: Shield, color: 'bg-[#c84b31]' },
            ].map((boost, i) => (
              <motion.div key={i} variants={fadeInUp} custom={i} className="bg-white rounded-2xl p-6 shadow-sm border border-[#e0e0e0] flex items-start gap-4">
                <div className={`w-12 h-12 ${boost.color} rounded-xl flex items-center justify-center shrink-0`}>
                  <boost.icon className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="font-bold text-[#2c3e50]">{boost.name}</h3>
                    <span className="font-bold text-[#1a5f7a]">{boost.price}</span>
                  </div>
                  <p className="text-sm text-[#7f8c8d] mb-3">{boost.desc}</p>
                  <Button size="sm" variant="outline" className="rounded-lg">{(p.buy as string) || 'Acheter'}</Button>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Diaspora CTA */}
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} custom={0} className="mt-16 bg-[#1a5f7a] rounded-2xl p-8 md:p-12 text-center text-white">
          <Globe className="w-12 h-12 mx-auto mb-4 text-[#f9d423]" />
          <h2 className="text-2xl md:text-3xl font-bold mb-4">{(p.diasporaCta as string) || 'Vous etes de la diaspora ?'}</h2>
          <p className="text-white/80 max-w-xl mx-auto mb-6">
            {(p.diasporaDesc as string) || 'Notre forfait Diaspora vous offre un accompagnement complet pour investir au Cameroun depuis l\'etranger.'}
          </p>
          <Button className="bg-white text-[#1a5f7a] hover:bg-white/90 rounded-full px-8">
            {(p.discover as string) || 'Decouvrir le forfait Diaspora'} <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </motion.div>
      </div>

      {/* Payment Modal */}
      {showPayment && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-white rounded-2xl max-w-md w-full p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold text-[#2c3e50]">{(p.payment as string) || 'Paiement'}</h3>
              <button onClick={() => setShowPayment(false)}><X className="w-5 h-5" /></button>
            </div>
            <div className="bg-[#f5f6fa] rounded-xl p-4 mb-6">
              <p className="text-sm text-[#7f8c8d]">{(p.selectedPlan as string) || 'Forfait selectionne'}</p>
              <p className="font-bold text-[#2c3e50]">{subscriptionPlans.find(p => p.id === selectedPlan)?.name}</p>
              <p className="text-[#1a5f7a] font-bold">
                {(() => {
                  const plan = subscriptionPlans.find(pl => pl.id === selectedPlan);
                  if (!plan) return '';
                  const price = billingCycle === 'yearly' ? Math.floor(plan.price * 0.8 * 12) : plan.price;
                  return `${price.toLocaleString()} FCFA/${billingCycle === 'yearly' ? ((p.perYear as string) || 'an') : ((p.perMonth as string) || 'mois')}`;
                })()}
              </p>
            </div>
            <div className="space-y-3 mb-6">
              <p className="text-sm font-medium text-[#2c3e50]">{(p.paymentMethod as string) || 'Mode de paiement'}</p>
              <button className="w-full flex items-center gap-3 p-3 border-2 border-[#f39c12] rounded-xl hover:bg-[#f39c12]/5 transition-colors">
                <div className="w-10 h-10 bg-[#f39c12] rounded-lg flex items-center justify-center text-white font-bold text-sm">OM</div>
                <div className="text-left"><p className="font-medium text-sm">{(p.om as string) || 'Orange Money'}</p><p className="text-xs text-[#7f8c8d]">{(p.mobilePay as string) || 'Paiement mobile'}</p></div>
              </button>
              <button className="w-full flex items-center gap-3 p-3 border border-[#e0e0e0] rounded-xl hover:bg-[#f5f6fa] transition-colors">
                <div className="w-10 h-10 bg-[#1a5f7a] rounded-lg flex items-center justify-center text-white font-bold text-sm">Mo</div>
                <div className="text-left"><p className="font-medium text-sm">{(p.momo as string) || 'MTN MoMo'}</p><p className="text-xs text-[#7f8c8d]">{(p.mobilePay as string) || 'Paiement mobile'}</p></div>
              </button>
              <button className="w-full flex items-center gap-3 p-3 border border-[#e0e0e0] rounded-xl hover:bg-[#f5f6fa] transition-colors">
                <div className="w-10 h-10 bg-[#2c3e50] rounded-lg flex items-center justify-center text-white font-bold text-sm">CB</div>
                <div className="text-left"><p className="font-medium text-sm">{(p.card as string) || 'Carte bancaire'}</p><p className="text-xs text-[#7f8c8d]">{(p.visaMaster as string) || 'Visa, Mastercard'}</p></div>
              </button>
            </div>
            <Button className="w-full bg-[#1a5f7a] hover:bg-[#0d3d4d] rounded-xl" onClick={() => setShowPayment(false)}>
              {(p.confirmPayment as string) || 'Confirmer le paiement'}
            </Button>
          </motion.div>
        </div>
      )}
    </div>
  );
}
