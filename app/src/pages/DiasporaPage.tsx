import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Globe, Shield, Video, FileText, CreditCard, Headphones, Check, ArrowRight, Star, Clock, MapPin, Home, MessageCircle, Camera, BadgeCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useI18n } from '@/context/I18nContext';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.5 } }),
};

export default function DiasporaPage() {
  const { lang } = useI18n();
  const [annual, setAnnual] = useState(false);

  const monthlyPrice = 25000;
  const yearlyPrice = 200000;
  const price = annual ? yearlyPrice : monthlyPrice;
  const period = annual ? '/an' : '/mois';

  const features = [
    { icon: Video, title: lang === 'en' ? 'Remote visits' : 'Visites a distance', desc: lang === 'en' ? 'Live video visits with our agents on the ground' : 'Visites video en direct avec nos agents sur le terrain' },
    { icon: FileText, title: lang === 'en' ? 'Document management' : 'Gestion documentaire', desc: lang === 'en' ? 'Electronic signature and secure file management' : 'Signature electronique et gestion securisee de dossiers' },
    { icon: Headphones, title: lang === 'en' ? 'Dedicated advisor' : 'Conseiller dedie', desc: lang === 'en' ? 'A personal advisor who speaks French and English' : 'Un conseiller personnel qui parle francais et anglais' },
    { icon: Shield, title: lang === 'en' ? 'Legal security' : 'Securite juridique', desc: lang === 'en' ? 'Contract verification by our legal team' : 'Verification des contrats par notre equipe juridique' },
    { icon: Camera, title: lang === 'en' ? 'HD photos/videos' : 'Photos/videos HD', desc: lang === 'en' ? 'Professional-quality photos and videos of each property' : 'Photos et videos de qualite professionnelle de chaque bien' },
    { icon: CreditCard, title: lang === 'en' ? 'International payment' : 'Paiement international', desc: lang === 'en' ? 'Pay by credit card, PayPal, or bank transfer' : 'Paiement par carte, PayPal ou virement bancaire' },
    { icon: Clock, title: lang === 'en' ? '24/7 availability' : 'Disponibilite 24/7', desc: lang === 'en' ? 'Reach us at any time, regardless of time zone' : 'Contactez-nous a tout moment, quel que soit votre fuseau horaire' },
    { icon: BadgeCheck, title: lang === 'en' ? 'Verified properties' : 'Biens verifies', desc: lang === 'en' ? 'Every property is physically visited before validation' : 'Chaque bien est visite physiquement avant validation' },
  ];

  const steps = [
    { icon: MessageCircle, title: lang === 'en' ? 'Contact us' : 'Nous contacter', desc: lang === 'en' ? 'Tell us about your project by chat, WhatsApp or email' : 'Decrivez-nous votre projet par chat, WhatsApp ou email' },
    { icon: Home, title: lang === 'en' ? 'Selection' : 'Selection', desc: lang === 'en' ? 'We select properties that match your criteria' : 'Nous selectionnons les biens correspondant a vos criteres' },
    { icon: Video, title: lang === 'en' ? 'Remote visits' : 'Visites a distance', desc: lang === 'en' ? 'Live video tours at your preferred time' : 'Visites video en direct a l\'horaire qui vous convient' },
    { icon: FileText, title: lang === 'en' ? 'Validation' : 'Validation', desc: lang === 'en' ? 'Electronic signing and secure payment' : 'Signature electronique et paiement securise' },
    { icon: Home, title: lang === 'en' ? 'Installation' : 'Installation', desc: lang === 'en' ? 'We prepare everything for your arrival' : 'Nous preparons tout pour votre arrivee' },
  ];

  const testimonials = [
    { name: 'Patrick N.', location: 'Paris, France', text: lang === 'en' ? 'I found my apartment in Yaounde without leaving Paris. The video visits are top-notch!' : 'J\'ai trouve mon appartement a Yaounde sans quitter Paris. Les visites video sont au top !', rating: 5 },
    { name: 'Amina K.', location: 'Bruxelles, Belgique', text: lang === 'en' ? 'The CAMIMO team handled everything, from the visit to the signing. A flawless service.' : 'L\'equipe CAMIMO a tout gere, de la visite a la signature. Un service impeccable.', rating: 5 },
    { name: 'Jean-Marc T.', location: 'Montreal, Canada', text: lang === 'en' ? 'I invested in Douala while being in Montreal. Professional and secure.' : 'J\'ai investi a Douala en etant a Montreal. Professionnel et securise.', rating: 4 },
  ];

  return (
    <div className="min-h-screen bg-[#f5f6fa] pt-[72px]">
      {/* Hero */}
      <div className="relative bg-[#0d3d4d] overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <svg width="100%" height="100%"><pattern id="world" width="60" height="60" patternUnits="userSpaceOnUse"><circle cx="30" cy="30" r="1.5" fill="white"/></pattern><rect width="100%" height="100%" fill="url(#world)"/></svg>
        </div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#c84b31] rounded-full blur-[150px] opacity-20" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#1a5f7a] rounded-full blur-[120px] opacity-30" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-20 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }}>
              <span className="inline-flex items-center gap-1 bg-[#c84b31] text-white text-xs font-medium px-3 py-1 rounded-full mb-4">
                <Globe className="w-3 h-3" /> {lang === 'en' ? 'For the diaspora' : 'Pour la diaspora'}
              </span>
              <h1 className="text-3xl md:text-5xl font-bold text-white mb-4 leading-tight">
                {lang === 'en' ? 'Find your home in Cameroon, from abroad' : 'Trouvez votre logement au Cameroun, depuis l\'etranger'}
              </h1>
              <p className="text-white/70 text-lg mb-8 leading-relaxed">
                {lang === 'en'
                  ? 'A complete service dedicated to Cameroonians abroad: remote visits, document management, dedicated advisor, and secure payment.'
                  : 'Un service complet dedie aux Camerounais de l\'etranger : visites a distance, gestion documentaire, conseiller dedie, et paiement securise.'}
              </p>
              <div className="flex flex-wrap gap-3">
                <Button className="bg-[#c84b31] hover:bg-[#a33d28] rounded-full px-8">
                  <ArrowRight className="w-4 h-4 mr-2" /> {lang === 'en' ? 'Get started' : 'Commencer'}
                </Button>
                <Button variant="outline" className="border-white/30 text-white hover:bg-white/10 rounded-full px-8">
                  <MessageCircle className="w-4 h-4 mr-2" /> WhatsApp
                </Button>
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} className="hidden lg:block">
              <div className="relative">
                <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 bg-[#c84b31] rounded-xl flex items-center justify-center"><Video className="w-6 h-6 text-white" /></div>
                    <div><p className="text-white font-medium">{lang === 'en' ? 'Live video visit' : 'Visite video en direct'}</p><p className="text-white/50 text-xs">Yaounde - Bastos</p></div>
                  </div>
                  <div className="bg-black/30 rounded-xl h-40 flex items-center justify-center mb-3">
                    <Home className="w-12 h-12 text-white/30" />
                  </div>
                  <div className="flex gap-2">
                    <div className="flex-1 h-2 bg-[#2ecc71] rounded-full" /><div className="w-8 h-2 bg-white/20 rounded-full" />
                  </div>
                </div>
                <div className="absolute -bottom-4 -right-4 bg-white rounded-xl shadow-lg p-4 border border-[#e0e0e0]">
                  <div className="flex items-center gap-2">
                    <div className="w-10 h-10 bg-[#2ecc71] rounded-full flex items-center justify-center"><Shield className="w-5 h-5 text-white" /></div>
                    <div><p className="text-sm font-bold text-[#2c3e50]">{lang === 'en' ? 'Secure' : 'Securise'}</p><p className="text-xs text-[#7f8c8d]">{lang === 'en' ? 'Verified by CAMIMO' : 'Verifie par CAMIMO'}</p></div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Features */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-[#2c3e50] mb-2">
            {lang === 'en' ? 'A complete service' : 'Un service complet'}
          </h2>
          <p className="text-[#7f8c8d]">{lang === 'en' ? 'Everything you need, from a distance' : 'Tout ce dont vous avez besoin, a distance'}</p>
        </motion.div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {features.map((f, i) => (
            <motion.div key={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={i}
              className="bg-white rounded-xl p-5 shadow-sm border border-[#e0e0e0] hover:shadow-md transition-shadow">
              <div className="w-10 h-10 bg-[#0d3d4d] rounded-lg flex items-center justify-center mb-3">
                <f.icon className="w-5 h-5 text-[#f9d423]" />
              </div>
              <h3 className="font-semibold text-[#2c3e50] text-sm mb-1">{f.title}</h3>
              <p className="text-xs text-[#7f8c8d] leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Steps */}
      <div className="bg-white py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-[#2c3e50] mb-2">
              {lang === 'en' ? 'How does it work?' : 'Comment ca marche ?'}
            </h2>
            <p className="text-[#7f8c8d]">{lang === 'en' ? '5 simple steps to your new home' : '5 etapes simples vers votre nouveau logement'}</p>
          </motion.div>
          <div className="relative">
            <div className="hidden md:block absolute top-8 left-[10%] right-[10%] h-0.5 bg-[#e0e0e0]" />
            <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
              {steps.map((s, i) => (
                <motion.div key={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={i} className="text-center relative">
                  <div className="w-16 h-16 bg-[#1a5f7a] rounded-full flex items-center justify-center mx-auto mb-4 relative z-10">
                    <s.icon className="w-7 h-7 text-white" />
                  </div>
                  <div className="hidden md:block absolute -top-2 left-1/2 -translate-x-1/2 w-8 h-8 bg-[#1a5f7a] rounded-full text-white text-xs flex items-center justify-center font-bold z-20">{i + 1}</div>
                  <h3 className="font-semibold text-[#2c3e50] text-sm mb-1">{s.title}</h3>
                  <p className="text-xs text-[#7f8c8d]">{s.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Pricing card */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="max-w-md mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="bg-white rounded-2xl shadow-lg border-2 border-[#c84b31] overflow-hidden">
            <div className="bg-[#c84b31] text-white text-center py-2 text-xs font-medium">
              {lang === 'en' ? 'MOST POPULAR' : 'LE PLUS POPULAIRE'}
            </div>
            <div className="p-8">
              <div className="flex items-center justify-center gap-2 mb-4">
                <Globe className="w-6 h-6 text-[#c84b31]" />
                <h3 className="text-xl font-bold text-[#2c3e50]">{lang === 'en' ? 'Diaspora Pack' : 'Pack Diaspora'}</h3>
              </div>

              {/* Toggle */}
              <div className="flex justify-center mb-6">
                <div className="inline-flex bg-[#f5f6fa] rounded-full p-1">
                  <button onClick={() => setAnnual(false)} className={`px-4 py-1.5 rounded-full text-sm transition-all ${!annual ? 'bg-white shadow-sm text-[#2c3e50] font-medium' : 'text-[#7f8c8d]'}`}>
                    {lang === 'en' ? 'Monthly' : 'Mensuel'}
                  </button>
                  <button onClick={() => setAnnual(true)} className={`px-4 py-1.5 rounded-full text-sm transition-all ${annual ? 'bg-white shadow-sm text-[#2c3e50] font-medium' : 'text-[#7f8c8d]'}`}>
                    {lang === 'en' ? 'Yearly' : 'Annuel'} <span className="text-[#c84b31] text-xs">-33%</span>
                  </button>
                </div>
              </div>

              <div className="text-center mb-6">
                <span className="text-4xl font-bold text-[#2c3e50]">{price.toLocaleString()} FCFA</span>
                <span className="text-[#7f8c8d] text-sm">{period}</span>
              </div>

              <ul className="space-y-2 mb-6">
                {[
                  lang === 'en' ? 'Unlimited remote visits' : 'Visites a distance illimitees',
                  lang === 'en' ? 'Dedicated advisor' : 'Conseiller dedie',
                  lang === 'en' ? 'Document management' : 'Gestion documentaire',
                  lang === 'en' ? 'Legal security' : 'Securite juridique',
                  lang === 'en' ? 'HD photos & videos' : 'Photos & videos HD',
                  lang === 'en' ? 'Priority support 24/7' : 'Support prioritaire 24/7',
                ].map((f, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-[#2c3e50]">
                    <Check className="w-4 h-4 text-[#2ecc71] shrink-0" />{f}
                  </li>
                ))}
              </ul>

              <Button className="w-full bg-[#c84b31] hover:bg-[#a33d28] rounded-xl py-3">
                <CreditCard className="w-4 h-4 mr-2" /> {lang === 'en' ? 'Subscribe' : 'S\'abonner'}
              </Button>
              <p className="text-center text-xs text-[#7f8c8d] mt-3">
                {lang === 'en' ? 'Cancel anytime. No commitment.' : 'Annulation a tout moment. Sans engagement.'}
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Testimonials */}
      <div className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-[#2c3e50] mb-2">
              {lang === 'en' ? 'They trusted us' : 'Ils nous ont fait confiance'}
            </h2>
            <p className="text-[#7f8c8d]">{lang === 'en' ? 'Testimonials from the diaspora' : 'Temoignages de la diaspora'}</p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((test, i) => (
              <motion.div key={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={i}
                className="bg-[#f5f6fa] rounded-xl p-6">
                <div className="flex gap-1 mb-3">
                  {[...Array(5)].map((_, si) => (
                    <Star key={si} className={`w-4 h-4 ${si < test.rating ? 'text-[#f9d423] fill-[#f9d423]' : 'text-gray-300'}`} />
                  ))}
                </div>
                <p className="text-sm text-[#2c3e50] mb-4 italic">"{test.text}"</p>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-[#1a5f7a] rounded-full flex items-center justify-center text-white text-xs font-bold">{test.name[0]}</div>
                  <div>
                    <p className="text-sm font-medium text-[#2c3e50]">{test.name}</p>
                    <p className="text-xs text-[#7f8c8d] flex items-center gap-1"><MapPin className="w-3 h-3" />{test.location}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="bg-[#0d3d4d] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
              {lang === 'en' ? 'Invest in Cameroon with confidence' : 'Investissez au Cameroun en toute confiance'}
            </h2>
            <p className="text-white/70 mb-8 max-w-xl mx-auto">
              {lang === 'en' ? 'Our advisors are here to guide you, wherever you are in the world.' : 'Nos conseillers sont la pour vous accompagner, ou que vous soyez dans le monde.'}
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Button className="bg-[#c84b31] hover:bg-[#a33d28] rounded-full px-8">
                <MessageCircle className="w-4 h-4 mr-2" /> WhatsApp
              </Button>
              <Link to="/register"><Button variant="outline" className="border-white/30 text-white hover:bg-white/10 rounded-full px-8">
                {lang === 'en' ? 'Create account' : 'Creer un compte'}
              </Button></Link>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
