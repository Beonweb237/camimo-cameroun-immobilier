import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapPin, Star, ShieldCheck, Users, Search, SlidersHorizontal, Phone, MessageSquare, TrendingUp, Award, Clock, Building2, Home, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useI18n } from '@/context/I18nContext';
import { agents, cities } from '@/data/mockData';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.07, duration: 0.5 } }),
};

export default function AgentsPage() {
  const { lang } = useI18n();
  const [searchQuery, setSearchQuery] = useState('');
  const [cityFilter, setCityFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');
  const [sortBy, setSortBy] = useState('rating');

  const typeLabels: Record<string, string> = {
    all: lang === 'en' ? 'All types' : 'Tous types',
    agent: lang === 'en' ? 'Agents' : 'Agents',
    agence: lang === 'en' ? 'Agencies' : 'Agences',
    particulier: lang === 'en' ? 'Owners' : 'Particuliers',
  };

  const typeIcons: Record<string, React.ElementType> = {
    all: Users,
    agent: ShieldCheck,
    agence: Building2,
    particulier: Home,
  };

  const filteredAgents = useMemo(() => {
    let result = [...agents];

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(a =>
        a.name.toLowerCase().includes(q) ||
        a.cityName.toLowerCase().includes(q) ||
        a.specialties.some(s => s.toLowerCase().includes(q))
      );
    }

    if (cityFilter !== 'all') {
      result = result.filter(a => a.city === cityFilter);
    }

    if (typeFilter !== 'all') {
      result = result.filter(a => a.type === typeFilter);
    }

    switch (sortBy) {
      case 'rating': result.sort((a, b) => b.rating - a.rating); break;
      case 'listings': result.sort((a, b) => b.listings - a.listings); break;
      case 'views': result.sort((a, b) => b.totalViews - a.totalViews); break;
      case 'recent': result.sort((a, b) => b.memberSince.localeCompare(a.memberSince)); break;
    }

    return result;
  }, [searchQuery, cityFilter, typeFilter, sortBy]);

  const totalViews = agents.reduce((s, a) => s + a.totalViews, 0);
  const avgRating = (agents.reduce((s, a) => s + a.rating, 0) / agents.length).toFixed(1);
  const totalClients = agents.reduce((s, a) => s + a.totalClients, 0);
  const agencyCount = agents.filter(a => a.type === 'agence').length;

  return (
    <div className="min-h-screen bg-[#f5f6fa] pt-[72px]">
      {/* Hero */}
      <div className="relative bg-[#1a5f7a] overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <svg width="100%" height="100%"><pattern id="ag" width="30" height="30" patternUnits="userSpaceOnUse"><circle cx="15" cy="15" r="1" fill="white"/></pattern><rect width="100%" height="100%" fill="url(#ag)"/></svg>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-10">
            <span className="inline-flex items-center gap-1 bg-white/15 text-white/90 text-xs font-medium px-3 py-1 rounded-full mb-4">
              <ShieldCheck className="w-3 h-3" /> {lang === 'en' ? 'Verified agents' : 'Agents verifies'}
            </span>
            <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">
              {lang === 'en' ? 'Our Real Estate Agents' : 'Nos Agents Immobiliers'}
            </h1>
            <p className="text-white/80 max-w-2xl mx-auto text-lg">
              {lang === 'en'
                ? `${agents.length} verified professionals ready to help you find your home.`
                : `${agents.length} professionnels verifies pour vous accompagner dans votre recherche.`}
            </p>
          </motion.div>

          {/* Stats */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="flex flex-wrap justify-center gap-4">
            {[
              { icon: Users, value: agents.length.toString(), label: lang === 'en' ? 'Agents' : 'Agents' },
              { icon: Star, value: avgRating, label: lang === 'en' ? 'Avg. rating' : 'Note moy.' },
              { icon: TrendingUp, value: totalViews.toLocaleString(), label: lang === 'en' ? 'Views' : 'Vues' },
              { icon: Award, value: totalClients.toString(), label: lang === 'en' ? 'Clients' : 'Clients' },
              { icon: Building2, value: agencyCount.toString(), label: lang === 'en' ? 'Agencies' : 'Agences' },
            ].map((s, i) => (
              <div key={i} className="bg-white/15 backdrop-blur-sm rounded-xl px-5 py-3 flex items-center gap-3">
                <s.icon className="w-5 h-5 text-[#f9d423]" />
                <div>
                  <p className="text-xl font-bold text-white">{s.value}</p>
                  <p className="text-xs text-white/70">{s.label}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Search + Filters */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        <div className="bg-white rounded-xl shadow-sm border border-[#e0e0e0] p-4 space-y-4">
          {/* Search */}
          <div className="relative max-w-xl">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#7f8c8d]" />
            <input
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder={lang === 'en' ? 'Search by name, city, specialty...' : 'Rechercher par nom, ville, specialite...'}
              className="w-full pl-12 pr-4 py-3 rounded-xl border border-[#e0e0e0] text-sm focus:outline-none focus:border-[#1a5f7a] focus:ring-2 focus:ring-[#1a5f7a]/20"
            />
          </div>

          {/* Filters row */}
          <div className="flex flex-wrap items-center gap-3">
            {/* City */}
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#7f8c8d]" />
              <select value={cityFilter} onChange={e => setCityFilter(e.target.value)}
                className="text-sm border border-[#e0e0e0] rounded-lg px-3 py-2 bg-white focus:outline-none focus:border-[#1a5f7a]">
                <option value="all">{lang === 'en' ? 'All cities' : 'Toutes les villes'}</option>
                {cities.map(c => <option key={c.id} value={c.id}>{lang === 'en' ? c.nameEn : c.name}</option>)}
              </select>
            </div>

            {/* Type */}
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-[#7f8c8d]" />
              <div className="flex gap-1">
                {(['all', 'agent', 'agence', 'particulier'] as const).map(t => {
                  const Icon = typeIcons[t];
                  return (
                    <button key={t} onClick={() => setTypeFilter(t)}
                      className={`flex items-center gap-1 px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                        typeFilter === t ? 'bg-[#1a5f7a] text-white' : 'bg-[#f5f6fa] text-[#7f8c8d] hover:bg-[#e0e0e0]'
                      }`}>
                      <Icon className="w-3.5 h-3.5" /> {typeLabels[t]}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Sort */}
            <div className="ml-auto flex items-center gap-2">
              <span className="text-xs text-[#7f8c8d]">{lang === 'en' ? 'Sort by' : 'Trier par'}</span>
              <select value={sortBy} onChange={e => setSortBy(e.target.value)}
                className="text-sm border border-[#e0e0e0] rounded-lg px-3 py-2 bg-white focus:outline-none focus:border-[#1a5f7a]">
                <option value="rating">{lang === 'en' ? 'Rating' : 'Note'}</option>
                <option value="listings">{lang === 'en' ? 'Listings' : 'Annonces'}</option>
                <option value="views">{lang === 'en' ? 'Views' : 'Vues'}</option>
                <option value="recent">{lang === 'en' ? 'Seniority' : 'Anciennete'}</option>
              </select>
            </div>
          </div>

          <p className="text-xs text-[#7f8c8d]">{filteredAgents.length} {lang === 'en' ? 'agent(s) found' : 'agent(s) trouve(s)'}</p>
        </div>
      </div>

      {/* Agent Cards Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredAgents.map((agent, i) => (
            <motion.div
              key={agent.id}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={i}
            >
              <div className="bg-white rounded-2xl shadow-sm border border-[#e0e0e0] overflow-hidden hover:shadow-lg transition-all duration-300 group">
                {/* Header banner */}
                <div className="relative h-24 bg-[#1a5f7a]">
                  <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(white 1px, transparent 1px)', backgroundSize: '15px 15px' }} />
                  <div className="absolute -bottom-10 left-5">
                    <div className="relative">
                      <img src={agent.avatar} alt={agent.name} className="w-20 h-20 rounded-2xl object-cover border-4 border-white shadow-md" />
                      {agent.verified && (
                        <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-[#2ecc71] rounded-full flex items-center justify-center border-2 border-white">
                          <ShieldCheck className="w-3.5 h-3.5 text-white" />
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="absolute top-3 right-3">
                    <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${
                      agent.type === 'agence' ? 'bg-[#f9d423] text-[#2c3e50]' :
                      agent.type === 'agent' ? 'bg-white/20 text-white' :
                      'bg-white/20 text-white'
                    }`}>
                      {agent.type === 'agence' ? (lang === 'en' ? 'Agency' : 'Agence') :
                       agent.type === 'agent' ? (lang === 'en' ? 'Agent' : 'Agent') :
                       (lang === 'en' ? 'Owner' : 'Particulier')}
                    </span>
                  </div>
                </div>

                {/* Body */}
                <div className="pt-12 px-5 pb-5">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="font-bold text-[#2c3e50] text-lg group-hover:text-[#1a5f7a] transition-colors">{agent.name}</h3>
                      <div className="flex items-center gap-1 text-sm text-[#7f8c8d]">
                        <MapPin className="w-3.5 h-3.5 text-[#1a5f7a]" /> {agent.cityName}
                      </div>
                    </div>
                    <div className="flex items-center gap-1 bg-[#f9d423]/20 px-2 py-1 rounded-lg">
                      <Star className="w-4 h-4 text-[#f9d423] fill-[#f9d423]" />
                      <span className="text-sm font-bold text-[#2c3e50]">{agent.rating}</span>
                    </div>
                  </div>

                  {/* Stats row */}
                  <div className="flex gap-4 my-3 py-3 border-y border-[#e0e0e0]/50">
                    <div className="text-center flex-1">
                      <p className="text-sm font-bold text-[#2c3e50]">{agent.listings}</p>
                      <p className="text-[10px] text-[#7f8c8d]">{lang === 'en' ? 'Listings' : 'Annonces'}</p>
                    </div>
                    <div className="text-center flex-1 border-x border-[#e0e0e0]/50">
                      <p className="text-sm font-bold text-[#2c3e50]">{agent.totalClients}</p>
                      <p className="text-[10px] text-[#7f8c8d]">{lang === 'en' ? 'Clients' : 'Clients'}</p>
                    </div>
                    <div className="text-center flex-1">
                      <p className="text-sm font-bold text-[#2c3e50]">{agent.totalViews >= 1000 ? `${(agent.totalViews / 1000).toFixed(1)}K` : agent.totalViews}</p>
                      <p className="text-[10px] text-[#7f8c8d]">{lang === 'en' ? 'Views' : 'Vues'}</p>
                    </div>
                  </div>

                  {/* Bio */}
                  <p className="text-xs text-[#7f8c8d] leading-relaxed mb-3 line-clamp-2">{agent.bio}</p>

                  {/* Specialties */}
                  <div className="flex flex-wrap gap-1 mb-4">
                    {agent.specialties.slice(0, 3).map(s => (
                      <span key={s} className="text-[10px] bg-[#f5f6fa] text-[#1a5f7a] px-2 py-0.5 rounded-full font-medium">{s}</span>
                    ))}
                  </div>

                  {/* Footer */}
                  <div className="flex items-center justify-between pt-3 border-t border-[#e0e0e0]/50">
                    <div className="flex items-center gap-1 text-xs text-[#7f8c8d]">
                      <Clock className="w-3 h-3" /> {agent.responseTime}
                    </div>
                    <div className="flex gap-1.5">
                      <a href={`https://wa.me/${agent.whatsapp}`} target="_blank" rel="noopener noreferrer"
                        className="p-2 rounded-lg bg-green-50 text-green-600 hover:bg-green-100 transition-colors"
                        onClick={e => e.stopPropagation()}>
                        <MessageSquare className="w-4 h-4" />
                      </a>
                      <a href={`tel:${agent.phone}`}
                        className="p-2 rounded-lg bg-[#1a5f7a]/5 text-[#1a5f7a] hover:bg-[#1a5f7a]/10 transition-colors"
                        onClick={e => e.stopPropagation()}>
                        <Phone className="w-4 h-4" />
                      </a>
                      <Link to={`/agent/${agent.id}`}
                        className="flex items-center gap-1 px-3 py-2 rounded-lg bg-[#1a5f7a] text-white text-xs font-medium hover:bg-[#0d3d4d] transition-colors">
                        {lang === 'en' ? 'Profile' : 'Profil'} <ArrowRight className="w-3 h-3" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {filteredAgents.length === 0 && (
          <div className="text-center py-20">
            <Search className="w-16 h-16 text-[#e0e0e0] mx-auto mb-4" />
            <p className="text-[#7f8c8d] text-lg mb-2">{lang === 'en' ? 'No agent found' : 'Aucun agent trouve'}</p>
            <p className="text-sm text-[#7f8c8d]">{lang === 'en' ? 'Try changing your filters' : 'Essayez de modifier vos filtres'}</p>
          </div>
        )}
      </div>

      {/* CTA Become Agent */}
      <div className="bg-[#0d3d4d] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
            <ShieldCheck className="w-12 h-12 text-[#f9d423] mx-auto mb-4" />
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
              {lang === 'en' ? 'Are you a real estate agent?' : 'Vous etes agent immobilier ?'}
            </h2>
            <p className="text-white/70 mb-8 max-w-xl mx-auto">
              {lang === 'en'
                ? 'Join our network of verified professionals and boost your visibility. KYC verification included.'
                : 'Rejoignez notre reseau de professionnels verifies et boostez votre visibilite. Verification KYC incluse.'}
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link to="/register">
                <Button className="bg-[#c84b31] hover:bg-[#a33d28] rounded-full px-8">
                  <ShieldCheck className="w-4 h-4 mr-2" /> {lang === 'en' ? 'Join as agent' : 'Devenir agent'}
                </Button>
              </Link>
              <Link to="/pricing">
                <Button variant="outline" className="border-white/30 text-white hover:bg-white/10 rounded-full px-8">
                  {lang === 'en' ? 'See benefits' : 'Voir les avantages'}
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
