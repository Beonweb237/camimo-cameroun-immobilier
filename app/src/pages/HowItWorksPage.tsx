import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Search, FileCheck, CreditCard, Key, ShieldCheck, MessageCircle, HelpCircle, Check, Users, BadgeCheck, Home } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useI18n } from '@/context/I18nContext';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.5 } }),
};

export default function HowItWorksPage() {
  const { lang } = useI18n();
  const [activeRole, setActiveRole] = useState<'renter' | 'owner'>('renter');

  const renterSteps = [
    {
      icon: Search, title: lang === 'en' ? 'Search' : 'Rechercher',
      desc: lang === 'en' ? 'Browse thousands of verified listings using our advanced filters: city, neighborhood, budget, number of rooms, amenities...' : 'Parcourez des milliers d\'annonces verifiees grace a nos filtres avances : ville, quartier, budget, nombre de pieces, equipements...',
      tip: lang === 'en' ? 'Save your favorites to compare them later' : 'Sauvegardez vos favoris pour les comparer plus tard',
    },
    {
      icon: MessageCircle, title: lang === 'en' ? 'Contact' : 'Contacter',
      desc: lang === 'en' ? 'Contact the owner or agent directly via WhatsApp, phone, or our messaging system. Ask all your questions before visiting.' : 'Contactez le proprietaire ou l\'agent directement via WhatsApp, telephone, ou notre systeme de messagerie. Posez toutes vos questions avant la visite.',
      tip: lang === 'en' ? 'Response time: less than 2h on average' : 'Temps de reponse : moins de 2h en moyenne',
    },
    {
      icon: ShieldCheck, title: lang === 'en' ? 'Visit' : 'Visiter',
      desc: lang === 'en' ? 'Schedule a physical visit or opt for a video visit. All our listings are verified by our team on the ground.' : 'Planifiez une visite physique ou optez pour une visite video. Toutes nos annonces sont verifiees par notre equipe sur le terrain.',
      tip: lang === 'en' ? 'Video visits available for diaspora' : 'Visites video disponibles pour la diaspora',
    },
    {
      icon: FileCheck, title: lang === 'en' ? 'Reserve' : 'Reserver',
      desc: lang === 'en' ? 'Reserve the property for 48h with a single click. This blocks the listing while you finalize your decision.' : 'Reservez le bien pour 48h en un clic. Cela bloque l\'annonce pendant que vous finalisez votre decision.',
      tip: lang === 'en' ? 'Free cancellation within 48h' : 'Annulation gratuite sous 48h',
    },
    {
      icon: Key, title: lang === 'en' ? 'Move in' : 'Emmenager',
      desc: lang === 'en' ? 'Sign the contract electronically and get your keys. CAMIMO accompanies you until you move in.' : 'Signez le contrat electroniquement et recuperez vos cles. CAMIMO vous accompagne jusqu\'a votre emmenagement.',
      tip: lang === 'en' ? 'Legal support included' : 'Accompagnement juridique inclus',
    },
  ];

  const ownerSteps = [
    {
      icon: Users, title: lang === 'en' ? 'Create account' : 'Creer un compte',
      desc: lang === 'en' ? 'Sign up as an agent, agency, or individual. Complete your profile and verify your identity (KYC) for more visibility.' : 'Inscrivez-vous comme agent, agence ou particulier. Completez votre profil et verifiez votre identite (KYC) pour plus de visibilite.',
      tip: lang === 'en' ? 'Verification takes less than 24h' : 'La verification prend moins de 24h',
    },
    {
      icon: Home, title: lang === 'en' ? 'Publish' : 'Publier',
      desc: lang === 'en' ? 'Create your listing in 5 minutes with our guided wizard: photos, description, price, equipment. Everything is simple and fast.' : 'Creez votre annonce en 5 minutes avec notre assistant guide : photos, description, prix, equipements. Tout est simple et rapide.',
      tip: lang === 'en' ? 'Up to 20 HD photos per listing' : 'Jusqu\'a 20 photos HD par annonce',
    },
    {
      icon: BadgeCheck, title: lang === 'en' ? 'Validation' : 'Validation',
      desc: lang === 'en' ? 'Our team reviews and validates your listing within 4 hours on average. Verified listings get 3x more visibility.' : 'Notre equipe examine et valide votre annonce sous 4h en moyenne. Les annonces verifiees ont 3x plus de visibilite.',
      tip: lang === 'en' ? 'Average delay: 4h' : 'Delai moyen : 4h',
    },
    {
      icon: MessageCircle, title: lang === 'en' ? 'Receive contacts' : 'Recevoir des contacts',
      desc: lang === 'en' ? 'Receive messages and calls from interested clients. Manage everything from your personal dashboard.' : 'Recevez des messages et appels de clients interesses. Gerez tout depuis votre tableau de bord personnel.',
      tip: lang === 'en' ? 'Real-time notifications' : 'Notifications en temps reel',
    },
    {
      icon: CreditCard, title: lang === 'en' ? 'Get paid' : 'Etre paye',
      desc: lang === 'en' ? 'Finalize the transaction securely. Receive your payment via Orange Money, MTN MoMo, or bank transfer.' : 'Finalisez la transaction en toute securite. Recevez votre paiement via Orange Money, MTN MoMo, ou virement bancaire.',
      tip: lang === 'en' ? 'Secure payment guaranteed' : 'Paiement securise garanti',
    },
  ];

  const faq = [
    { q: lang === 'en' ? 'How long does validation take?' : 'Combien de temps dure la validation ?', a: lang === 'en' ? 'On average, validation takes 4 hours. During peak periods, it can take up to 24 hours.' : 'En moyenne, la validation prend 4h. En periode de forte affluence, cela peut prendre jusqu\'a 24h.' },
    { q: lang === 'en' ? 'Is payment secure?' : 'Le paiement est-il securise ?', a: lang === 'en' ? 'Yes, all payments are secured by our encrypted system. We use the same standards as banks.' : 'Oui, tous les paiements sont securises par notre systeme crypte. Nous utilisons les memes standards que les banques.' },
    { q: lang === 'en' ? 'Can I publish for free?' : 'Puis-je publier gratuitement ?', a: lang === 'en' ? 'Yes! The Free plan allows you to publish 1 listing. For more, check out our paid plans.' : 'Oui ! Le plan Gratuit permet de publier 1 annonce. Pour plus, consultez nos plans payants.' },
    { q: lang === 'en' ? 'How do I contact an owner?' : 'Comment contacter un proprietaire ?', a: lang === 'en' ? 'Click "Contact" on the listing and choose WhatsApp, phone, or messaging.' : 'Cliquez sur "Contacter" sur l\'annonce et choisissez WhatsApp, telephone ou messagerie.' },
  ];

  const steps = activeRole === 'renter' ? renterSteps : ownerSteps;

  return (
    <div className="min-h-screen bg-[#f5f6fa] pt-[72px]">
      {/* Hero */}
      <div className="relative bg-[#1a5f7a] overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <svg width="100%" height="100%"><pattern id="dotGrid" width="25" height="25" patternUnits="userSpaceOnUse"><circle cx="12.5" cy="12.5" r="1" fill="white"/></pattern><rect width="100%" height="100%" fill="url(#dotGrid)"/></svg>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-20 relative z-10 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="inline-flex items-center gap-1 bg-white/15 text-white/90 text-xs font-medium px-3 py-1 rounded-full mb-4">
              <HelpCircle className="w-3 h-3" /> {lang === 'en' ? 'Guide' : 'Guide'}
            </span>
            <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">
              {lang === 'en' ? 'How does CAMIMO work?' : 'Comment fonctionne CAMIMO ?'}
            </h1>
            <p className="text-white/80 max-w-2xl mx-auto text-lg">
              {lang === 'en' ? 'Whether you are looking for a home or want to publish a listing, here is everything you need to know.' : 'Que vous cherchiez un logement ou que vous vouliez publier une annonce, voici tout ce que vous devez savoir.'}
            </p>
          </motion.div>
        </div>
      </div>

      {/* Role toggle */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 -mt-6 relative z-10">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="bg-white rounded-xl shadow-lg p-1 flex">
          <button onClick={() => setActiveRole('renter')}
            className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg text-sm font-medium transition-all ${activeRole === 'renter' ? 'bg-[#1a5f7a] text-white' : 'text-[#7f8c8d] hover:bg-[#f5f6fa]'}`}>
            <Search className="w-4 h-4" /> {lang === 'en' ? 'I am looking' : 'Je cherche'}
          </button>
          <button onClick={() => setActiveRole('owner')}
            className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg text-sm font-medium transition-all ${activeRole === 'owner' ? 'bg-[#1a5f7a] text-white' : 'text-[#7f8c8d] hover:bg-[#f5f6fa]'}`}>
            <Home className="w-4 h-4" /> {lang === 'en' ? 'I publish' : 'Je publie'}
          </button>
        </motion.div>
      </div>

      {/* Steps */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-16">
        <AnimatePresence mode="wait">
          <motion.div key={activeRole} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
            <div className="relative">
              {/* Vertical line */}
              <div className="hidden md:block absolute left-8 top-8 bottom-8 w-0.5 bg-[#e0e0e0]" />

              <div className="space-y-8">
                {steps.map((step, i) => (
                  <motion.div key={`${activeRole}-${i}`} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={i}
                    className="relative flex gap-6 items-start">
                    {/* Number circle */}
                    <div className="hidden md:flex w-16 h-16 shrink-0 rounded-full bg-[#1a5f7a] items-center justify-center z-10">
                      <step.icon className="w-7 h-7 text-white" />
                    </div>
                    <div className="md:hidden w-12 h-12 shrink-0 rounded-full bg-[#1a5f7a] flex items-center justify-center">
                      <step.icon className="w-5 h-5 text-white" />
                    </div>

                    {/* Card */}
                    <div className="flex-1 bg-white rounded-xl p-5 shadow-sm border border-[#e0e0e0] hover:shadow-md transition-shadow">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-xs font-bold text-[#1a5f7a] bg-[#1a5f7a]/10 px-2 py-0.5 rounded-full">{lang === 'en' ? 'Step' : 'Etape'} {i + 1}</span>
                      </div>
                      <h3 className="font-semibold text-[#2c3e50] mb-1">{step.title}</h3>
                      <p className="text-sm text-[#7f8c8d] mb-3">{step.desc}</p>
                      <div className="flex items-center gap-1 text-xs text-[#2ecc71] bg-[#2ecc71]/5 px-3 py-1.5 rounded-lg inline-flex">
                        <Check className="w-3 h-3" /> {step.tip}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* FAQ */}
      <div className="bg-white py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-10">
            <h2 className="text-2xl font-bold text-[#2c3e50] mb-2">
              {lang === 'en' ? 'Frequently asked questions' : 'Questions frequemment posees'}
            </h2>
            <p className="text-[#7f8c8d]">{lang === 'en' ? 'Everything you need to know' : 'Tout ce que vous devez savoir'}</p>
          </motion.div>
          <div className="space-y-3">
            {faq.map((item, i) => (
              <motion.div key={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={i}
                className="bg-[#f5f6fa] rounded-xl p-5">
                <h3 className="font-medium text-[#2c3e50] text-sm mb-2 flex items-center gap-2">
                  <HelpCircle className="w-4 h-4 text-[#1a5f7a] shrink-0" />{item.q}
                </h3>
                <p className="text-sm text-[#7f8c8d] ml-6">{item.a}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="bg-[#1a5f7a] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
              {lang === 'en' ? 'Ready to get started?' : 'Pret a commencer ?'}
            </h2>
            <p className="text-white/80 mb-8 max-w-xl mx-auto">
              {lang === 'en' ? 'Join the largest real estate community in Cameroon today.' : 'Rejoignez la plus grande communaute immobiliere du Cameroun des aujourd\'hui.'}
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link to="/search"><Button className="bg-white text-[#1a5f7a] hover:bg-white/90 rounded-full px-8">
                <Search className="w-4 h-4 mr-2" /> {lang === 'en' ? 'Find a home' : 'Trouver un logement'}
              </Button></Link>
              <Link to="/publish"><Button variant="outline" className="border-white text-white hover:bg-white/10 rounded-full px-8">
                <Home className="w-4 h-4 mr-2" /> {lang === 'en' ? 'Publish a listing' : 'Publier une annonce'}
              </Button></Link>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
