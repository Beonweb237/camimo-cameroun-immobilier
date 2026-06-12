import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Shield, BadgeCheck, Clock, Globe, Users, TrendingUp, Award, Heart, MapPin, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useI18n } from '@/context/I18nContext';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.5 } }),
};

export default function AboutPage() {
  const { lang } = useI18n();

  const values = [
    { icon: Shield, title: lang === 'en' ? 'Trust' : 'Confiance', desc: lang === 'en' ? 'Every listing is verified by our team before publication.' : 'Chaque annonce est verifiee par notre equipe avant publication.' },
    { icon: BadgeCheck, title: lang === 'en' ? 'Transparency' : 'Transparence', desc: lang === 'en' ? 'No hidden fees, clear prices, verified photos.' : 'Pas de frais caches, prix clairs, photos verifiees.' },
    { icon: Clock, title: lang === 'en' ? 'Responsiveness' : 'Reactivite', desc: lang === 'en' ? 'Our team answers in less than 2 hours on average.' : 'Notre equipe repond en moins de 2h en moyenne.' },
    { icon: Globe, title: lang === 'en' ? 'Accessibility' : 'Accessibilite', desc: lang === 'en' ? 'Present in 14 cities across Cameroon.' : 'Present dans 14 villes du Cameroun.' },
  ];

  const stats = [
    { icon: TrendingUp, value: '15,000+', label: lang === 'en' ? 'Active listings' : 'Annonces actives' },
    { icon: Users, value: '50,000+', label: lang === 'en' ? 'Registered users' : 'Utilisateurs inscrits' },
    { icon: MapPin, value: '14', label: lang === 'en' ? 'Cities covered' : 'Villes couvertes' },
    { icon: Award, value: '4.8/5', label: lang === 'en' ? 'Average rating' : 'Note moyenne' },
  ];

  const team = [
    { name: 'Jean Kombou', role: lang === 'en' ? 'Founder & CEO' : 'Fondateur & PDG', avatar: '/assets/avatar-agent-1.jpg' },
    { name: 'Marie Tchinda', role: lang === 'en' ? 'Head of Operations' : 'Directrice des Operations', avatar: '/assets/avatar-agent-2.jpg' },
    { name: 'Paul Essomba', role: lang === 'en' ? 'Lead Developer' : 'Lead Developpeur', avatar: '/assets/avatar-agent-1.jpg' },
    { name: 'Sophie Mbarga', role: lang === 'en' ? 'Customer Success' : 'Relation Client', avatar: '/assets/avatar-agent-2.jpg' },
  ];

  return (
    <div className="min-h-screen bg-[#f5f6fa] pt-[72px]">
      {/* Hero */}
      <div className="relative bg-[#1a5f7a] overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <svg width="100%" height="100%"><pattern id="dots" width="30" height="30" patternUnits="userSpaceOnUse"><circle cx="15" cy="15" r="1" fill="white"/></pattern><rect width="100%" height="100%" fill="url(#dots)"/></svg>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-20 relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center">
            <span className="inline-flex items-center gap-1 bg-white/15 text-white/90 text-xs font-medium px-3 py-1 rounded-full mb-4">
              <Heart className="w-3 h-3" /> {lang === 'en' ? 'Our story' : 'Notre histoire'}
            </span>
            <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">
              CAMIMO<span className="text-[#f9d423]">.cm</span>
            </h1>
            <p className="text-white/80 max-w-2xl mx-auto text-lg leading-relaxed">
              {lang === 'en'
                ? 'The first complete real estate platform in Cameroon. We connect property owners and seekers with trust and transparency.'
                : 'La premiere plateforme immobiliere complete du Cameroun. Nous connectons proprietaires et chercheurs de logement avec confiance et transparence.'}
            </p>
          </motion.div>
        </div>
      </div>

      {/* Stats */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 -mt-10 relative z-10">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="bg-white rounded-2xl shadow-lg border border-[#e0e0e0] p-6 grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((s, i) => (
            <div key={i} className="text-center">
              <s.icon className="w-6 h-6 text-[#1a5f7a] mx-auto mb-2" />
              <p className="text-2xl font-bold text-[#2c3e50]">{s.value}</p>
              <p className="text-xs text-[#7f8c8d]">{s.label}</p>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Mission */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <h2 className="text-2xl md:text-3xl font-bold text-[#2c3e50] mb-4">
              {lang === 'en' ? 'Our mission' : 'Notre mission'}
            </h2>
            <p className="text-[#7f8c8d] leading-relaxed mb-4">
              {lang === 'en'
                ? 'Born in 2024 in Yaounde, CAMIMO was created to solve a simple but crucial problem: finding a home in Cameroon is complicated, risky, and often discouraging. Between fake listings, unreachable agents, and unclear prices, the real estate search is a real obstacle course.'
                : 'Ne en 2024 a Yaounde, CAMIMO a ete cree pour resoudre un probleme simple mais crucial : trouver un logement au Cameroun est complique, risque, et souvent decourageant. Entre les annonces frauduleuses, les agents injoignables et les prix peu clairs, la recherche immobiliere est un veritable parcours du combattant.'}
            </p>
            <p className="text-[#7f8c8d] leading-relaxed mb-4">
              {lang === 'en'
                ? 'We have built a platform where every listing is verified, every agent is identified, and every price is displayed transparently. No more unpleasant surprises.'
                : 'Nous avons construit une plateforme ou chaque annonce est verifiee, chaque agent est identifie, et chaque prix est affiche de maniere transparente. Fini les mauvaises surprises.'}
            </p>
            <p className="text-[#7f8c8d] leading-relaxed">
              {lang === 'en'
                ? 'Whether you are a student looking for a room, a family looking for a house, or a member of the diaspora wanting to invest, CAMIMO is your trusted partner.'
                : 'Que vous soyez etudiant a la recherche d\'une chambre, famille cherchant une maison, ou membre de la diaspora voulant investir, CAMIMO est votre partenaire de confiance.'}
            </p>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative">
            <div className="rounded-2xl overflow-hidden shadow-xl">
              <img src="/assets/hero-villa.jpg" alt="CAMIMO" className="w-full h-80 object-cover" />
            </div>
            <div className="absolute -bottom-4 -left-4 bg-white rounded-xl shadow-lg p-4 border border-[#e0e0e0]">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-[#2ecc71] rounded-full flex items-center justify-center"><BadgeCheck className="w-5 h-5 text-white" /></div>
                <div><p className="text-sm font-bold text-[#2c3e50]">100%</p><p className="text-xs text-[#7f8c8d]">{lang === 'en' ? 'Verified' : 'Verifie'}</p></div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Values */}
      <div className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-[#2c3e50] mb-2">
              {lang === 'en' ? 'Our values' : 'Nos valeurs'}
            </h2>
            <p className="text-[#7f8c8d]">{lang === 'en' ? 'What drives us every day' : 'Ce qui nous anime au quotidien'}</p>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => (
              <motion.div key={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={i}
                className="bg-[#f5f6fa] rounded-2xl p-6 text-center hover:shadow-md transition-shadow">
                <div className="w-14 h-14 bg-[#1a5f7a] rounded-xl flex items-center justify-center mx-auto mb-4">
                  <v.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="font-semibold text-[#2c3e50] mb-2">{v.title}</h3>
                <p className="text-sm text-[#7f8c8d]">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Team */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-[#2c3e50] mb-2">
            {lang === 'en' ? 'Our team' : 'Notre equipe'}
          </h2>
          <p className="text-[#7f8c8d]">{lang === 'en' ? 'The passionate people behind CAMIMO' : 'Les passionnes derriere CAMIMO'}</p>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {team.map((m, i) => (
            <motion.div key={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={i} className="text-center">
              <img src={m.avatar} alt={m.name} className="w-24 h-24 rounded-full object-cover mx-auto mb-3 border-2 border-[#1a5f7a]/20" />
              <p className="font-semibold text-[#2c3e50]">{m.name}</p>
              <p className="text-xs text-[#7f8c8d]">{m.role}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="bg-[#1a5f7a] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
              {lang === 'en' ? 'Ready to find your home?' : 'Pret a trouver votre logement ?'}
            </h2>
            <p className="text-white/80 mb-8 max-w-xl mx-auto">
              {lang === 'en' ? 'Join thousands of Cameroonians who trust CAMIMO for their real estate search.' : 'Rejoignez des milliers de Camerounais qui font confiance a CAMIMO pour leur recherche immobiliere.'}
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link to="/search"><Button className="bg-white text-[#1a5f7a] hover:bg-white/90 rounded-full px-8">
                <ArrowRight className="w-4 h-4 mr-2" /> {lang === 'en' ? 'Browse listings' : 'Voir les annonces'}
              </Button></Link>
              <Link to="/register"><Button variant="outline" className="border-white text-white hover:bg-white/10 rounded-full px-8">
                {lang === 'en' ? 'Create account' : 'Creer un compte'}
              </Button></Link>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
