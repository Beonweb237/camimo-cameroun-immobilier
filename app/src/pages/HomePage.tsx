import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, MapPin, Home, Key, Shield, Clock, Star, BadgeCheck, Check, ArrowRight, Building2, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import ListingCard from '@/components/ListingCard';
import SearchableSelect from '@/components/SearchableSelect';
import { cities, listings, testimonials, platformStats, getNeighborhoodsForCity } from '@/data/mockData';
import { useI18n } from '@/context/I18nContext';

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.6, ease: 'easeOut' as const } }),
};

export default function HomePage() {
  const navigate = useNavigate();
  const { t, lang } = useI18n();
  const [transaction, setTransaction] = useState<'rent' | 'sale'>('rent');
  const [selectedCity, setSelectedCity] = useState('');
  const [selectedNeighborhood, setSelectedNeighborhood] = useState('');
  const [selectedType, setSelectedType] = useState('');
  const [budgetRange, setBudgetRange] = useState([500000]);
  const [activeFilter, setActiveFilter] = useState('all');
  const heroRef = useRef<HTMLDivElement>(null);
  const [parallaxOffset, setParallaxOffset] = useState({ x: 0, y: 0 });

  const availableNeighborhoods = getNeighborhoodsForCity(selectedCity);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!heroRef.current) return;
      const rect = heroRef.current.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width - 0.5) * 20;
      const y = ((e.clientY - rect.top) / rect.height - 0.5) * 20;
      setParallaxOffset({ x, y });
    };
    const el = heroRef.current;
    if (el) el.addEventListener('mousemove', handleMouseMove);
    return () => { if (el) el.removeEventListener('mousemove', handleMouseMove); };
  }, []);

  const handleSearch = () => {
    const params = new URLSearchParams();
    params.set('type', transaction);
    if (selectedCity) params.set('city', selectedCity);
    if (selectedNeighborhood) params.set('neighborhood', selectedNeighborhood);
    if (selectedType) params.set('property', selectedType);
    params.set('max_price', budgetRange[0].toString());
    navigate(`/search?${params.toString()}`);
  };

  const handleCityChange = (cityId: string) => {
    setSelectedCity(cityId);
    setSelectedNeighborhood('');
  };

  const filteredListings = activeFilter === 'all'
    ? listings.slice(0, 4)
    : listings.filter(l => {
        if (activeFilter === 'rent') return l.transaction === 'rent';
        if (activeFilter === 'sale') return l.transaction === 'sale';
        if (activeFilter === 'furnished') return l.type.includes('meuble');
        return true;
      }).slice(0, 4);

  const filterTabs = [
    { id: 'all', label: t('listings.all') },
    { id: 'rent', label: t('hero.transaction.rent') },
    { id: 'sale', label: t('hero.transaction.sale') },
    { id: 'furnished', label: t('listings.furnished') },
  ];

  const propertyTypeOptions = [
    { id: '', label: t('hero.propertyType') },
    { id: 'chambre', label: lang === 'fr' ? 'Chambre' : 'Room' },
    { id: 'studio', label: 'Studio' },
    { id: '2_chambres', label: lang === 'fr' ? '2 Chambres' : '2 Bedrooms' },
    { id: '3_chambres', label: lang === 'fr' ? '3 Chambres' : '3 Bedrooms' },
    { id: 'villa', label: 'Villa' },
    { id: 'duplex', label: 'Duplex' },
    { id: 'terrain_habitation', label: lang === 'fr' ? 'Terrain' : 'Land' },
  ];

  const steps = [
    { icon: Search, title: t('how.step1.title'), desc: t('how.step1.desc'), color: 'bg-[#1a5f7a]' },
    { icon: Home, title: t('how.step2.title'), desc: t('how.step2.desc'), color: 'bg-[#c84b31]' },
    { icon: Key, title: t('how.step3.title'), desc: t('how.step3.desc'), color: 'bg-[#1a5f7a]' },
  ];

  const featuredCities = cities.slice(0, 6);

  return (
    <div>
      {/* Hero Section */}
      <section ref={heroRef} className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img src="/assets/hero-villa.jpg" alt="Hero" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-[#c84b31]/30" />
          <div className="absolute inset-0 bg-[#1a5f7a]/40" />
        </div>

        {/* Floating Parallax Spheres */}
        <div className="absolute top-20 right-[15%] w-40 h-40 rounded-full overflow-hidden opacity-60 hidden lg:block"
          style={{ transform: `translate(${parallaxOffset.x * 0.5}px, ${parallaxOffset.y * 0.5}px)` }}>
          <img src="/assets/listing-studio-1.jpg" alt="" className="w-full h-full object-cover" /></div>
        <div className="absolute bottom-32 left-[10%] w-32 h-32 rounded-full overflow-hidden opacity-50 hidden lg:block"
          style={{ transform: `translate(${parallaxOffset.x * -0.3}px, ${parallaxOffset.y * -0.3}px)` }}>
          <img src="/assets/listing-3chambres-1.jpg" alt="" className="w-full h-full object-cover" /></div>
        <div className="absolute top-40 left-[20%] w-24 h-24 rounded-full overflow-hidden opacity-40 hidden lg:block"
          style={{ transform: `translate(${parallaxOffset.x * -0.5}px, ${parallaxOffset.y * 0.4}px)` }}>
          <img src="/assets/listing-villa-1.jpg" alt="" className="w-full h-full object-cover" /></div>

        {/* Content */}
        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center pt-20">
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}
            className="text-4xl md:text-5xl lg:text-[48px] font-bold text-white mb-4 leading-tight">
            {t('hero.title')}
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
            {t('hero.subtitle')}
          </motion.p>

          {/* Glassmorphism Search Card */}
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.4 }}
            className="bg-white/85 backdrop-blur-xl rounded-2xl p-6 shadow-2xl border border-white/30">
            {/* Transaction Toggle */}
            <div className="flex justify-center mb-6">
              <div className="inline-flex bg-[#f5f6fa] rounded-full p-1">
                <button onClick={() => setTransaction('rent')}
                  className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${transaction === 'rent' ? 'bg-[#1a5f7a] text-white shadow-md' : 'text-[#7f8c8d]'}`}>
                  {t('hero.transaction.rent')}
                </button>
                <button onClick={() => setTransaction('sale')}
                  className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${transaction === 'sale' ? 'bg-[#1a5f7a] text-white shadow-md' : 'text-[#7f8c8d]'}`}>
                  {t('hero.transaction.sale')}
                </button>
              </div>
            </div>

            {/* Search Fields - 5 columns with neighborhood */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              {/* City */}
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#7f8c8d] pointer-events-none z-10" />
                <SearchableSelect
                  options={[{ value: '', label: t('hero.allCities') as string }, ...cities.map(c => ({ value: c.id, label: lang === 'en' ? c.nameEn : c.name }))]}
                  value={selectedCity}
                  onChange={(val) => handleCityChange(val)}
                  placeholder={t('hero.allCities') as string}
                  searchPlaceholder={lang === 'en' ? 'Search city...' : 'Rechercher une ville...'}
                  emptyMessage={lang === 'en' ? 'No city found' : 'Aucune ville trouvee'}
                  className="pl-8"
                />
              </div>

              {/* Neighborhood - dynamic */}
              <div className="relative">
                <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#7f8c8d] pointer-events-none z-10" />
                <SearchableSelect
                  options={[
                    { value: '', label: selectedCity ? (t('hero.allNeighborhoods') as string) : (t('hero.chooseCityFirst') as string) },
                    ...availableNeighborhoods.map(n => ({ value: n, label: n })),
                  ]}
                  value={selectedNeighborhood}
                  onChange={(val) => setSelectedNeighborhood(val)}
                  placeholder={selectedCity ? (t('hero.allNeighborhoods') as string) : (t('hero.chooseCityFirst') as string)}
                  searchPlaceholder={lang === 'en' ? 'Search neighborhood...' : 'Rechercher un quartier...'}
                  emptyMessage={lang === 'en' ? 'No neighborhood found' : 'Aucun quartier trouve'}
                  disabled={!selectedCity || availableNeighborhoods.length === 0}
                  className="pl-8"
                />
              </div>

              {/* Property Type */}
              <div className="relative">
                <Home className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#7f8c8d] pointer-events-none" />
                <select value={selectedType} onChange={e => setSelectedType(e.target.value)}
                  className="w-full pl-9 pr-3 py-3 rounded-xl border border-[#e0e0e0] bg-white text-[#2c3e50] text-sm focus:outline-none focus:border-[#1a5f7a] focus:ring-2 focus:ring-[#1a5f7a]/20 appearance-none cursor-pointer">
                  {propertyTypeOptions.map(opt => <option key={opt.id} value={opt.id}>{opt.label}</option>)}
                </select>
              </div>

              {/* Budget */}
              <div className="relative">
                <span className="absolute left-3 top-3 text-xs font-medium text-[#7f8c8d]">{t('hero.maxBudget')}</span>
                <div className="pl-14 pr-3 py-1.5 rounded-xl border border-[#e0e0e0] bg-white">
                  <Slider value={budgetRange} onValueChange={setBudgetRange} max={2000000} step={50000} className="w-full" />
                  <div className="text-center text-xs text-[#1a5f7a] font-medium mt-0.5">{budgetRange[0].toLocaleString()} FCFA</div>
                </div>
              </div>

              {/* Search Button */}
              <Button onClick={handleSearch} className="bg-[#1a5f7a] hover:bg-[#0d3d4d] text-white rounded-xl h-full min-h-[46px] text-sm font-semibold">
                <Search className="w-4 h-4 mr-1" />{t('hero.search')}
              </Button>
            </div>
          </motion.div>

          {/* Stats Row */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}
            className="flex flex-wrap justify-center gap-4 mt-8">
            {[
              { value: platformStats.totalListings.toLocaleString(), label: t('hero.stats.listings') },
              { value: `${(platformStats.satisfiedClients / 1000).toFixed(1)}K+`, label: t('hero.stats.clients') },
              { value: `${platformStats.verifiedReviews}%`, label: t('hero.stats.reviews') },
            ].map((stat, i) => (
              <div key={i} className="bg-white/20 backdrop-blur-md rounded-full px-6 py-2 border border-white/30">
                <span className="text-white font-bold">{stat.value}</span>
                <span className="text-white/80 ml-1">{stat.label}</span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"><ChevronDown className="w-8 h-8 text-white/80" /></motion.div>
      </section>

      {/* Villes Populaires */}
      <section id="villes" className="py-20 bg-[#f5f6fa]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between mb-10">
            <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} custom={0}
              className="text-2xl md:text-3xl font-bold text-[#2c3e50]">{t('cities.title')}</motion.h2>
            <motion.button initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} custom={1}
              onClick={() => navigate('/search')} className="text-[#1a5f7a] font-medium flex items-center gap-1 hover:underline">
              {t('cities.seeAll')} <ArrowRight className="w-4 h-4" /></motion.button>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {featuredCities.map((city, i) => (
              <motion.div key={city.id} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} custom={i}
                onClick={() => { setSelectedCity(city.id); navigate(`/search?city=${city.id}`); }}
                className="group relative rounded-xl overflow-hidden cursor-pointer aspect-[3/4] hover:shadow-xl hover:scale-[1.03] transition-all duration-300">
                <img src={city.image} alt={city.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <h3 className="text-white font-bold text-base">{lang === 'en' ? city.nameEn : city.name}</h3>
                  <p className="text-white/70 text-xs">{city.region}</p>
                  <span className="text-white/60 text-[10px]">{city.listingCount.toLocaleString()} {t('cities.listings')}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Annonces Recentes */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-4">
            <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} custom={0}
              className="text-2xl md:text-3xl font-bold text-[#2c3e50]">{t('listings.title')}</motion.h2>
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} custom={1} className="flex gap-2">
              {filterTabs.map(tab => (
                <button key={tab.id} onClick={() => setActiveFilter(tab.id)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${activeFilter === tab.id ? 'bg-[#1a5f7a] text-white' : 'bg-[#f5f6fa] text-[#7f8c8d] hover:bg-[#e0e0e0]'}`}>
                  {tab.label}
                </button>
              ))}
            </motion.div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredListings.map((listing, i) => (
              <motion.div key={listing.id} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} custom={i}>
                <ListingCard listing={listing} />
              </motion.div>
            ))}
          </div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} custom={4} className="text-center mt-10">
            <Button onClick={() => navigate('/search')} variant="outline"
              className="rounded-full px-8 border-[#1a5f7a] text-[#1a5f7a] hover:bg-[#1a5f7a] hover:text-white">
              {t('listings.seeAll')} <ArrowRight className="w-4 h-4 ml-2" /></Button>
          </motion.div>
        </div>
      </section>

      {/* Comment ca marche */}
      <section id="comment" className="py-20 bg-[#f5f6fa] relative overflow-hidden">
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(#1a5f7a 1px, transparent 1px)', backgroundSize: '32px 32px' }} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative">
          <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} custom={0}
            className="text-2xl md:text-3xl font-bold text-[#2c3e50] text-center mb-2">{t('how.title')}</motion.h2>
          <motion.p initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} custom={1}
            className="text-[#7f8c8d] text-center mb-12 max-w-xl mx-auto">{t('how.subtitle')}</motion.p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {steps.map((step, i) => (
              <motion.div key={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} custom={i}
                className="bg-white rounded-2xl p-8 text-center shadow-md hover:shadow-lg transition-shadow">
                <div className={`w-16 h-16 ${step.color} rounded-full flex items-center justify-center mx-auto mb-6`}>
                  <step.icon className="w-8 h-8 text-white" /></div>
                <div className="text-sm font-medium text-[#1a5f7a] mb-2">{t('auth.step')} {i + 1}</div>
                <h3 className="text-xl font-bold text-[#2c3e50] mb-3">{step.title}</h3>
                <p className="text-[#7f8c8d] text-sm leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Temoignages */}
      <section className="py-20 bg-[#1a5f7a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} custom={0}
            className="text-2xl md:text-3xl font-bold text-white text-center mb-12">{t('testimonials.title')}</motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((treview, i) => (
              <motion.div key={treview.id} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} custom={i}
                className="bg-white rounded-2xl p-6 shadow-lg">
                <div className="text-4xl text-[#1a5f7a]/20 font-serif mb-4">&ldquo;</div>
                <p className="text-[#2c3e50] mb-6 leading-relaxed">{treview.text}</p>
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, si) => (
                    <Star key={si} className={`w-4 h-4 ${si < treview.rating ? 'text-[#f9d423] fill-[#f9d423]' : 'text-gray-300'}`} />
                  ))}
                </div>
                <div className="flex items-center gap-3 pt-4 border-t border-[#e0e0e0]">
                  <img src={treview.avatar} alt={treview.name} className="w-12 h-12 rounded-full object-cover" />
                  <div><p className="font-medium text-[#2c3e50]">{treview.name}</p><p className="text-sm text-[#7f8c8d]">{treview.role}</p></div>
                </div>
              </motion.div>
            ))}
          </div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} custom={3}
            className="flex flex-wrap justify-center gap-8 mt-12">
            {[
              { icon: BadgeCheck, label: t('testimonials.verified') },
              { icon: Shield, label: t('testimonials.secure') },
              { icon: Clock, label: t('testimonials.support') },
            ].map((badge, i) => (
              <div key={i} className="flex items-center gap-2 text-white/90"><badge.icon className="w-5 h-5" /><span className="font-medium">{badge.label}</span></div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Espace Diaspora */}
      <section className="py-20 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} custom={0} className="relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img src="/assets/hero-villa.jpg" alt="Diaspora" className="w-full h-[400px] object-cover" />
                <div className="absolute inset-0 bg-[#1a5f7a]/20" /></div>
              <div className="absolute -bottom-6 -right-6 bg-white rounded-xl p-4 shadow-lg border border-[#e0e0e0]">
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 bg-[#2ecc71] rounded-full flex items-center justify-center"><Shield className="w-5 h-5 text-white" /></div>
                  <div><p className="font-semibold text-sm">100% {lang === 'fr' ? 'Securise' : 'Secure'}</p><p className="text-xs text-[#7f8c8d]">{lang === 'fr' ? 'Transactions protegees' : 'Protected transactions'}</p></div>
                </div>
              </div>
            </motion.div>
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} custom={1}>
              <span className="text-xs font-medium text-[#c84b31] uppercase tracking-wider">{t('diaspora.overline')}</span>
              <h2 className="text-3xl font-bold text-[#2c3e50] mt-2 mb-4">{t('diaspora.title')}</h2>
              <p className="text-[#7f8c8d] mb-6 leading-relaxed">{t('diaspora.desc')}</p>
              <ul className="space-y-3 mb-8">
                {t('diaspora.features') && Array.isArray(t('diaspora.features')) ? (t('diaspora.features') as unknown as string[]).map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-[#2c3e50]">
                    <div className="w-5 h-5 bg-[#2ecc71] rounded-full flex items-center justify-center shrink-0"><Check className="w-3 h-3 text-white" /></div>{item}</li>
                )) : null}
              </ul>
              <Button onClick={() => navigate('/pricing')} className="bg-[#1a5f7a] hover:bg-[#0d3d4d] rounded-full px-8">
                {t('diaspora.cta')} <ArrowRight className="w-4 h-4 ml-2" /></Button>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
