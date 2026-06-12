import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, ShieldCheck, MapPin, Clock, MessageSquare, Phone, Calendar, Home, Eye, Users, Award, TrendingUp, ArrowLeft, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useI18n } from '@/context/I18nContext';
import { agents, listings } from '@/data/mockData';
import ListingCard from '@/components/ListingCard';

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.08, duration: 0.5 } }),
};

const mockReviews = [
  { id: 1, author: 'Kouamou A.', rating: 5, date: '2026-05-15', text: 'Service impeccable. Agent tres reactif et professionnel. Il a su trouver exactement ce que je cherchais.' },
  { id: 2, author: 'Mireille T.', rating: 5, date: '2026-04-28', text: 'Visite video tres claire. Le bien etait conforme aux photos. Je recommande vivement cet agent.' },
  { id: 3, author: 'Bernard K.', rating: 4, date: '2026-04-10', text: 'Bon accompagnement, reponses rapides. Le contrat a ete bien explique.' },
  { id: 4, author: 'Aline F.', rating: 5, date: '2026-03-22', text: 'Agent tres professionnel. Il connait parfaitement le marche. J\'ai trouve mon appartement en 3 jours seulement.' },
  { id: 5, author: 'Patrick N.', rating: 5, date: '2026-03-05', text: 'Depuis Paris, j\'ai pu acheter un terrain grace au service diaspora. Tout a ete coordonne a la perfection.' },
];

export default function AgentProfilePage() {
  const { id } = useParams<{ id: string }>();
  const { lang } = useI18n();
  const [activeTab, setActiveTab] = useState<'listings' | 'reviews' | 'about'>('listings');

  const agent = agents.find(a => a.id === id);

  if (!agent) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#f5f6fa] pt-[72px]">
        <div className="text-center">
          <Users className="w-16 h-16 text-[#e0e0e0] mx-auto mb-4" />
          <h2 className="text-xl font-bold text-[#2c3e50] mb-2">{lang === 'en' ? 'Agent not found' : 'Agent non trouve'}</h2>
          <Link to="/agents"><Button className="bg-[#1a5f7a] rounded-xl">{lang === 'en' ? 'See all agents' : 'Voir tous les agents'}</Button></Link>
        </div>
      </div>
    );
  }

  const agentListings = listings.filter(l => l.agentId === agent.id);
  const fullStars = Math.floor(agent.rating);
  const hasHalfStar = agent.rating % 1 >= 0.5;

  const tabs = [
    { id: 'listings' as const, label: lang === 'en' ? 'Listings' : 'Annonces', count: agent.listings, icon: Home },
    { id: 'reviews' as const, label: lang === 'en' ? 'Reviews' : 'Avis', count: agent.reviewCount, icon: Star },
    { id: 'about' as const, label: lang === 'en' ? 'About' : 'A propos', count: null, icon: Award },
  ];

  return (
    <div className="min-h-screen bg-[#f5f6fa] pt-[72px]">
      {/* Hero Banner */}
      <div className="relative bg-[#1a5f7a] overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(white 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 relative z-10">
          <Link to="/agents" className="inline-flex items-center gap-1 text-white/70 text-sm mb-4 hover:text-white transition-colors">
            <ArrowLeft className="w-4 h-4" /> {lang === 'en' ? 'Back to agents' : 'Retour aux agents'}
          </Link>

          <div className="flex flex-col md:flex-row gap-6 items-start">
            <div className="relative shrink-0">
              <img src={agent.avatar} alt={agent.name} className="w-28 h-28 rounded-2xl object-cover border-4 border-white shadow-xl" />
              {agent.verified && (
                <div className="absolute -bottom-2 -right-2 bg-[#2ecc71] rounded-full p-1.5 border-2 border-white" title={lang === 'en' ? 'KYC Verified' : 'KYC Verifie'}>
                  <ShieldCheck className="w-4 h-4 text-white" />
                </div>
              )}
            </div>

            <div className="flex-1 text-white">
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <h1 className="text-2xl md:text-3xl font-bold">{agent.name}</h1>
                <span className={`text-xs font-medium px-2.5 py-0.5 rounded-full ${agent.type === 'agence' ? 'bg-[#f9d423] text-[#2c3e50]' : 'bg-white/20 text-white'}`}>
                  {agent.type === 'agence' ? (lang === 'en' ? 'Agency' : 'Agence') : agent.type === 'agent' ? (lang === 'en' ? 'Agent' : 'Agent') : (lang === 'en' ? 'Owner' : 'Particulier')}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-4 text-white/80 text-sm mb-3">
                <span className="flex items-center gap-1"><MapPin className="w-4 h-4 text-[#f9d423]" /> {agent.cityName}</span>
                <span className="flex items-center gap-1"><Calendar className="w-4 h-4 text-[#f9d423]" /> {lang === 'en' ? 'Member since' : 'Membre depuis'} {agent.memberSince}</span>
                <span className="flex items-center gap-1"><Clock className="w-4 h-4 text-[#f9d423]" /> {agent.responseTime}</span>
                <span className="flex items-center gap-1"><Globe className="w-4 h-4 text-[#f9d423]" /> {agent.languages.join(', ')}</span>
              </div>

              <div className="flex items-center gap-2 mb-4">
                <div className="flex items-center gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`w-4 h-4 ${i < fullStars ? 'text-[#f9d423] fill-[#f9d423]' : i === fullStars && hasHalfStar ? 'text-[#f9d423] fill-[#f9d423]/50' : 'text-white/30'}`} />
                  ))}
                </div>
                <span className="text-white font-bold">{agent.rating}</span>
                <span className="text-white/60 text-sm">({agent.reviewCount} {lang === 'en' ? 'reviews' : 'avis'})</span>
              </div>

              <div className="flex flex-wrap gap-2">
                <a href={`https://wa.me/${agent.whatsapp}`} target="_blank" rel="noopener noreferrer">
                  <Button size="sm" className="bg-green-600 hover:bg-green-700 rounded-lg"><MessageSquare className="w-4 h-4 mr-1" /> WhatsApp</Button>
                </a>
                <a href={`tel:${agent.phone}`}>
                  <Button size="sm" variant="outline" className="border-white/30 text-white hover:bg-white/10 rounded-lg"><Phone className="w-4 h-4 mr-1" /> {lang === 'en' ? 'Call' : 'Appeler'}</Button>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats bar */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 -mt-6 relative z-10">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-xl shadow-md border border-[#e0e0e0] p-4 grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { icon: Home, value: agent.listings.toString(), label: lang === 'en' ? 'Listings' : 'Annonces', color: 'text-[#1a5f7a]' },
            { icon: Eye, value: agent.totalViews >= 1000 ? `${(agent.totalViews / 1000).toFixed(1)}K` : agent.totalViews.toString(), label: lang === 'en' ? 'Views' : 'Vues', color: 'text-[#2ecc71]' },
            { icon: Users, value: agent.totalClients.toString(), label: lang === 'en' ? 'Clients' : 'Clients', color: 'text-[#f39c12]' },
            { icon: Star, value: agent.rating.toString(), label: lang === 'en' ? 'Rating' : 'Note', color: 'text-[#c84b31]' },
          ].map((s, i) => (
            <div key={i} className="text-center flex flex-col items-center">
              <s.icon className={`w-5 h-5 ${s.color} mb-1`} />
              <p className="text-lg font-bold text-[#2c3e50]">{s.value}</p>
              <p className="text-[10px] text-[#7f8c8d]">{s.label}</p>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Tabs */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 mt-8 pb-16">
        <div className="flex gap-1 bg-white rounded-xl p-1 shadow-sm border border-[#e0e0e0] mb-6">
          {tabs.map(tab => (
            <button key={tab.id} onClick={() => setActiveTab(tab.id)}
              className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg text-sm font-medium transition-all ${activeTab === tab.id ? 'bg-[#1a5f7a] text-white' : 'text-[#7f8c8d] hover:bg-[#f5f6fa]'}`}>
              <tab.icon className="w-4 h-4" />
              {tab.label}
              {tab.count !== null && <span className={`text-xs px-1.5 py-0.5 rounded-full ${activeTab === tab.id ? 'bg-white/20' : 'bg-[#f5f6fa]'}`}>{tab.count}</span>}
            </button>
          ))}
        </div>

        {/* Tab: Listings */}
        {activeTab === 'listings' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            {agentListings.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {agentListings.map((listing, i) => (
                  <motion.div key={listing.id} variants={fadeUp} initial="hidden" animate="visible" custom={i}>
                    <ListingCard listing={listing} />
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="text-center py-16 bg-white rounded-xl"><Home className="w-12 h-12 text-[#e0e0e0] mx-auto mb-3" /><p className="text-[#7f8c8d]">{lang === 'en' ? 'No active listings' : 'Aucune annonce active'}</p></div>
            )}
          </motion.div>
        )}

        {/* Tab: Reviews */}
        {activeTab === 'reviews' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
            <div className="bg-white rounded-xl p-6 shadow-sm border border-[#e0e0e0]">
              <div className="flex items-center gap-8">
                <div className="text-center">
                  <p className="text-4xl font-bold text-[#2c3e50]">{agent.rating}</p>
                  <div className="flex gap-0.5 my-1 justify-center">
                    {[...Array(5)].map((_, i) => <Star key={i} className={`w-4 h-4 ${i < fullStars ? 'text-[#f9d423] fill-[#f9d423]' : 'text-gray-300'}`} />)}
                  </div>
                  <p className="text-xs text-[#7f8c8d]">{agent.reviewCount} {lang === 'en' ? 'reviews' : 'avis'}</p>
                </div>
                <div className="flex-1 space-y-1.5">
                  {[5, 4, 3, 2, 1].map(star => {
                    const count = mockReviews.filter(r => r.rating === star).length;
                    const pct = (count / mockReviews.length) * 100;
                    return (
                      <div key={star} className="flex items-center gap-2">
                        <span className="text-xs text-[#7f8c8d] w-3">{star}</span>
                        <Star className="w-3 h-3 text-[#f9d423] fill-[#f9d423]" />
                        <div className="flex-1 h-2 bg-[#f5f6fa] rounded-full overflow-hidden"><div className="h-full bg-[#f9d423] rounded-full" style={{ width: `${pct}%` }} /></div>
                        <span className="text-xs text-[#7f8c8d] w-4">{count}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {mockReviews.map((review, i) => (
              <motion.div key={review.id} variants={fadeUp} initial="hidden" animate="visible" custom={i}
                className="bg-white rounded-xl p-5 shadow-sm border border-[#e0e0e0]">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-[#1a5f7a] rounded-full flex items-center justify-center text-white text-sm font-bold">{review.author[0]}</div>
                    <div><p className="font-medium text-[#2c3e50] text-sm">{review.author}</p><p className="text-xs text-[#7f8c8d]">{review.date}</p></div>
                  </div>
                  <div className="flex gap-0.5">
                    {[...Array(5)].map((_, si) => <Star key={si} className={`w-3.5 h-3.5 ${si < review.rating ? 'text-[#f9d423] fill-[#f9d423]' : 'text-gray-300'}`} />)}
                  </div>
                </div>
                <p className="text-sm text-[#7f8c8d] leading-relaxed">{review.text}</p>
              </motion.div>
            ))}
          </motion.div>
        )}

        {/* Tab: About */}
        {activeTab === 'about' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
            <div className="bg-white rounded-xl p-6 shadow-sm border border-[#e0e0e0]">
              <h3 className="font-semibold text-[#2c3e50] mb-3">{lang === 'en' ? 'Biography' : 'Biographie'}</h3>
              <p className="text-sm text-[#7f8c8d] leading-relaxed">{agent.bio}</p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm border border-[#e0e0e0]">
              <h3 className="font-semibold text-[#2c3e50] mb-3">{lang === 'en' ? 'Specialties' : 'Specialites'}</h3>
              <div className="flex flex-wrap gap-2">
                {agent.specialties.map(s => <span key={s} className="text-sm bg-[#1a5f7a]/5 text-[#1a5f7a] px-3 py-1.5 rounded-lg font-medium">{s}</span>)}
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm border border-[#e0e0e0]">
              <h3 className="font-semibold text-[#2c3e50] mb-3">{lang === 'en' ? 'Information' : 'Informations'}</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { icon: MapPin, label: lang === 'en' ? 'City' : 'Ville', value: agent.cityName },
                  { icon: Globe, label: lang === 'en' ? 'Languages' : 'Langues', value: agent.languages.join(', ') },
                  { icon: Calendar, label: lang === 'en' ? 'Member since' : 'Membre depuis', value: agent.memberSince },
                  { icon: Clock, label: lang === 'en' ? 'Response time' : 'Temps de reponse', value: agent.responseTime },
                  { icon: Phone, label: lang === 'en' ? 'Phone' : 'Telephone', value: agent.phone },
                  { icon: MessageSquare, label: 'WhatsApp', value: agent.whatsapp },
                  { icon: ShieldCheck, label: 'KYC', value: agent.verified ? (lang === 'en' ? 'Verified' : 'Verifie') : (lang === 'en' ? 'Pending' : 'En attente') },
                  { icon: TrendingUp, label: lang === 'en' ? 'Experience' : 'Experience', value: `${2026 - parseInt(agent.memberSince)} ${lang === 'en' ? 'years' : 'ans'}` },
                ].map((info, i) => (
                  <div key={i} className="flex items-center gap-3 p-3 bg-[#f5f6fa] rounded-lg">
                    <info.icon className="w-4 h-4 text-[#1a5f7a]" />
                    <div><p className="text-xs text-[#7f8c8d]">{info.label}</p><p className="text-sm font-medium text-[#2c3e50]">{info.value}</p></div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
