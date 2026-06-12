import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapPin, Building2, Search, ArrowRight, Home, Users, Star, Filter } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useI18n } from '@/context/I18nContext';
import { cities } from '@/data/mockData';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.08, duration: 0.5 } }),
};

const regionColors: Record<string, string> = {
  'Centre': 'bg-emerald-500',
  'Littoral': 'bg-blue-500',
  'Nord': 'bg-amber-500',
  'Ouest': 'bg-orange-500',
  'Adamaoua': 'bg-rose-500',
  'Extreme-Nord': 'bg-red-500',
  'Est': 'bg-teal-500',
  'Sud': 'bg-green-500',
  'Sud-Ouest': 'bg-indigo-500',
  'Nord-Ouest': 'bg-violet-500',
};

const cityImages: Record<string, string> = {
  yaounde: '/assets/city-yaounde.jpg',
  douala: '/assets/city-douala.jpg',
  bafoussam: '/assets/city-bafoussam.jpg',
  bamenda: '/assets/city-bamenda.jpg',
  buea: '/assets/city-buea.jpg',
  garoua: '/assets/city-bamenda.jpg',
  ngaoundere: '/assets/city-bafoussam.jpg',
  maroua: '/assets/city-bamenda.jpg',
  bertoua: '/assets/city-buea.jpg',
  ebolowa: '/assets/city-buea.jpg',
  limbe: '/assets/city-buea.jpg',
  kribi: '/assets/city-douala.jpg',
  edea: '/assets/city-douala.jpg',
  kumba: '/assets/city-bamenda.jpg',
};

export default function CitiesPage() {
  const { lang } = useI18n();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRegion, setSelectedRegion] = useState('all');

  const regions = ['all', ...Array.from(new Set(cities.map(c => c.region)))];

  const filtered = cities.filter(c => {
    const matchSearch = c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.neighborhoods.some(n => n.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchRegion = selectedRegion === 'all' || c.region === selectedRegion;
    return matchSearch && matchRegion;
  });

  const totalListings = cities.reduce((s, c) => s + c.listingCount, 0);
  const totalNeighborhoods = cities.reduce((s, c) => s + c.neighborhoods.length, 0);

  return (
    <div className="min-h-screen bg-[#f5f6fa] pt-[72px]">
      {/* Hero */}
      <div className="relative bg-[#1a5f7a] overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <svg width="100%" height="100%">
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <circle cx="20" cy="20" r="1" fill="white" />
            </pattern>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-8">
            <span className="inline-flex items-center gap-1 bg-white/15 text-white/90 text-xs font-medium px-3 py-1 rounded-full mb-4">
              <MapPin className="w-3 h-3" /> {cities.length} {lang === 'en' ? 'cities' : 'villes'}
            </span>
            <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">
              {lang === 'en' ? 'Explore Cameroon\'s Cities' : 'Explorer les villes du Cameroun'}
            </h1>
            <p className="text-white/80 max-w-2xl mx-auto text-lg">
              {lang === 'en'
                ? `Discover ${totalListings.toLocaleString()} listings across ${cities.length} cities and ${totalNeighborhoods} neighborhoods. Find your ideal home in the city that suits you.`
                : `Decouvrez ${totalListings.toLocaleString()} annonces reparties dans ${cities.length} villes et ${totalNeighborhoods} quartiers. Trouvez votre logement ideal dans la ville qui vous convient.`}
            </p>
          </motion.div>

          {/* Stats bar */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="flex flex-wrap justify-center gap-4 mb-8">
            {[
              { icon: Building2, value: cities.length.toString(), label: lang === 'en' ? 'Cities' : 'Villes' },
              { icon: Home, value: totalListings.toLocaleString(), label: lang === 'en' ? 'Listings' : 'Annonces' },
              { icon: MapPin, value: totalNeighborhoods.toString(), label: lang === 'en' ? 'Neighborhoods' : 'Quartiers' },
              { icon: Users, value: '15K+', label: lang === 'en' ? 'Clients' : 'Clients' },
            ].map((stat, i) => (
              <div key={i} className="bg-white/15 backdrop-blur-sm rounded-xl px-5 py-3 flex items-center gap-3">
                <stat.icon className="w-5 h-5 text-[#f9d423]" />
                <div>
                  <p className="text-xl font-bold text-white">{stat.value}</p>
                  <p className="text-xs text-white/70">{stat.label}</p>
                </div>
              </div>
            ))}
          </motion.div>

          {/* Search bar */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
            className="max-w-xl mx-auto relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#7f8c8d]" />
            <input
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder={lang === 'en' ? 'Search city or neighborhood...' : 'Rechercher une ville ou un quartier...'}
              className="w-full pl-12 pr-4 py-4 rounded-2xl border-0 shadow-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#f9d423]"
            />
          </motion.div>
        </div>
      </div>

      {/* Region filter */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        <div className="flex items-center gap-2 overflow-x-auto pb-2">
          <Filter className="w-4 h-4 text-[#7f8c8d] shrink-0" />
          {regions.map(r => (
            <button
              key={r}
              onClick={() => setSelectedRegion(r)}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                selectedRegion === r ? 'bg-[#1a5f7a] text-white' : 'bg-white text-[#7f8c8d] hover:bg-[#e0e0e0]'
              }`}
            >
              {r === 'all' ? (lang === 'en' ? 'All regions' : 'Toutes les regions') : r}
            </button>
          ))}
        </div>
      </div>

      {/* City Cards */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((city, i) => (
            <motion.div
              key={city.id}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={i}
            >
              <Link to={`/search?city=${city.id}`} className="group block">
                <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-[#e0e0e0] group-hover:-translate-y-1">
                  {/* Image */}
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={cityImages[city.id] || '/assets/city-yaounde.jpg'}
                      alt={city.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-black/30" />
                    <div className="absolute top-3 left-3">
                      <span className={`${regionColors[city.region] || 'bg-gray-500'} text-white text-xs font-medium px-2.5 py-1 rounded-full`}>
                        {city.region}
                      </span>
                    </div>
                    <div className="absolute bottom-3 left-3 right-3">
                      <h3 className="text-2xl font-bold text-white">{city.name}</h3>
                      <div className="flex items-center gap-3 mt-1">
                        <span className="flex items-center gap-1 text-white/90 text-sm">
                          <Home className="w-4 h-4" /> {city.listingCount.toLocaleString()} {lang === 'en' ? 'listings' : 'annonces'}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Neighborhoods */}
                  <div className="p-4">
                    <p className="text-xs font-medium text-[#7f8c8d] uppercase mb-2">
                      {lang === 'en' ? 'Popular neighborhoods' : 'Quartiers populaires'}
                    </p>
                    <div className="flex flex-wrap gap-1.5 mb-3">
                      {city.neighborhoods.slice(0, 8).map(n => (
                        <span key={n} className="text-xs bg-[#f5f6fa] text-[#2c3e50] px-2 py-1 rounded-lg hover:bg-[#1a5f7a]/10 hover:text-[#1a5f7a] transition-colors cursor-pointer"
                          onClick={e => { e.preventDefault(); window.location.href = `/#/search?city=${city.id}&neighborhood=${encodeURIComponent(n)}`; }}>
                          {n}
                        </span>
                      ))}
                      {city.neighborhoods.length > 8 && (
                        <span className="text-xs text-[#7f8c8d] px-2 py-1">+{city.neighborhoods.length - 8}</span>
                      )}
                    </div>
                    <div className="flex items-center justify-between pt-3 border-t border-[#e0e0e0]">
                      <div className="flex items-center gap-1 text-sm text-[#7f8c8d]">
                        <MapPin className="w-3.5 h-3.5" /> {city.neighborhoods.length} {lang === 'en' ? 'neighborhoods' : 'quartiers'}
                      </div>
                      <span className="flex items-center gap-1 text-sm text-[#1a5f7a] font-medium group-hover:gap-2 transition-all">
                        {lang === 'en' ? 'Explore' : 'Explorer'} <ArrowRight className="w-4 h-4" />
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-20">
            <Search className="w-16 h-16 text-[#e0e0e0] mx-auto mb-4" />
            <p className="text-[#7f8c8d]">{lang === 'en' ? 'No city found' : 'Aucune ville trouvee'}</p>
          </div>
        )}
      </div>

      {/* Top neighborhoods CTA */}
      <div className="bg-[#1a5f7a] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
              {lang === 'en' ? 'Not sure which city to choose?' : 'Vous ne savez pas quelle ville choisir ?'}
            </h2>
            <p className="text-white/80 mb-8 max-w-xl mx-auto">
              {lang === 'en'
                ? 'Our advisors can help you find the ideal city based on your needs and budget.'
                : 'Nos conseillers peuvent vous aider a trouver la ville ideale selon vos besoins et votre budget.'}
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link to="/search">
                <Button className="bg-white text-[#1a5f7a] hover:bg-white/90 rounded-full px-8">
                  <Search className="w-4 h-4 mr-2" /> {lang === 'en' ? 'Browse all listings' : 'Voir toutes les annonces'}
                </Button>
              </Link>
              <Link to="/pricing">
                <Button variant="outline" className="border-white text-white hover:bg-white/10 rounded-full px-8">
                  <Star className="w-4 h-4 mr-2" /> {lang === 'en' ? 'Premium support' : 'Support premium'}
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
