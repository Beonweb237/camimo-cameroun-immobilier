import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Heart, Share2, Flag, ChevronLeft, ChevronRight, MapPin, Bed, Bath,
  Maximize, Phone, MessageCircle, Calendar, BadgeCheck, Shield, X,
  Wind, Car, Wifi, Droplet, Sofa, Zap, ChefHat, Square, TreePalm, Clock, Check, ArrowRight
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { useAuth } from '@/context/AuthContext';
import { useI18n } from '@/context/I18nContext';
import { listings, agents, cities } from '@/data/mockData';
import ListingCard from '@/components/ListingCard';

const equipmentIcons: Record<string, React.ReactNode> = {
  ac: <Wind className="w-5 h-5" />, parking: <Car className="w-5 h-5" />,
  gardien: <Shield className="w-5 h-5" />, groupe_electrogene: <Zap className="w-5 h-5" />,
  meubles: <Sofa className="w-5 h-5" />, internet: <Wifi className="w-5 h-5" />,
  eau_chaude: <Droplet className="w-5 h-5" />, cuisine_equipee: <ChefHat className="w-5 h-5" />,
  balcon: <Square className="w-5 h-5" />, jardin: <TreePalm className="w-5 h-5" />,
};

export default function ListingDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { isAuthenticated, toggleFavorite, isFavorite } = useAuth();
  const { t, lang } = useI18n();
  const d = t('detail') as Record<string, string>;
  const eqLabels = t('equipments') as Record<string, string>;
  const advLabels = t('advanceRent') as Record<string, string>;
  const st = t('status') as Record<string, string>;

  const [currentImage, setCurrentImage] = useState(0);
  const [showGallery, setShowGallery] = useState(false);
  const [showShare, setShowShare] = useState(false);
  const [showReserve, setShowReserve] = useState(false);
  const [showSignal, setShowSignal] = useState(false);

  const listing = listings.find(l => l.id === id);
  if (!listing) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-[72px]">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-[#2c3e50] mb-4">{d.notFound || 'Annonce non trouvee'}</h2>
          <Button onClick={() => navigate('/search')} className="bg-[#1a5f7a]">{d.backToListings || 'Retour aux annonces'}</Button>
        </div>
      </div>
    );
  }

  const agent = agents.find(a => a.id === listing.agentId);
  const city = cities.find(c => c.id === listing.city);
  const fav = isFavorite(listing.id);

  const similarListings = listings.filter(l => l.id !== listing.id && (l.city === listing.city || l.type === listing.type)).slice(0, 4);

  const nextImage = () => setCurrentImage(prev => (prev + 1) % listing.images.length);
  const prevImage = () => setCurrentImage(prev => (prev - 1 + listing.images.length) % listing.images.length);

  const whatsappLink = `https://wa.me/${agent?.phone?.replace(/\s/g, '')}?text=Bonjour, je vous contacte depuis CAMIMO a propos de ${listing.title}`;

  const reportReasons = lang === 'en'
    ? ['Suspicious price', 'Fake photos', 'Unreachable agent', 'Money request before visit', 'Other']
    : ['Prix suspect', 'Photos frauduleuses', 'Agent injoignable', 'Demande d\'argent avant visite', 'Autre'];

  return (
    <div className="min-h-screen bg-[#f5f6fa] pt-[72px]">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-[#e0e0e0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3">
          <div className="flex items-center gap-2 text-sm text-[#7f8c8d]">
            <Link to="/" className="hover:text-[#1a5f7a]">{t('nav.home')}</Link>
            <ChevronLeft className="w-3 h-3 rotate-180" />
            <Link to={`/search?type=${listing.transaction}`} className="hover:text-[#1a5f7a]">{listing.transaction === 'rent' ? (d.rent || 'Louer') : (d.buy || 'Acheter')}</Link>
            <ChevronLeft className="w-3 h-3 rotate-180" />
            <Link to={`/search?city=${listing.city}`} className="hover:text-[#1a5f7a]">{city?.name}</Link>
            <ChevronLeft className="w-3 h-3 rotate-180" />
            <span className="text-[#2c3e50]">{listing.title}</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        {/* Title & Actions */}
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-6">
          <div>
            <div className="flex items-center gap-2 mb-2 flex-wrap">
              {listing.badges.map(badge => (
                <span key={badge} className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                  badge === 'nouveau' ? 'bg-[#2ecc71] text-white' :
                  badge === 'verifie' ? 'bg-[#1a5f7a] text-white' :
                  badge === 'urgent' ? 'bg-[#c84b31] text-white' : 'bg-[#f5f6fa] text-[#7f8c8d]'
                }`}>
                  {badge === 'nouveau' ? (d.new || 'Nouveau') : badge === 'verifie' ? (d.verified || 'Verifie') : badge === 'urgent' ? (d.urgent || 'Urgent') : badge}
                </span>
              ))}
            </div>
            <h1 className="text-2xl md:text-3xl font-bold text-[#2c3e50]">{listing.title}</h1>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={() => toggleFavorite(listing.id)} className={`p-2.5 rounded-full border transition-colors ${fav ? 'bg-red-50 border-red-200 text-red-500' : 'border-[#e0e0e0] text-[#7f8c8d] hover:text-red-500'}`}>
              <Heart className={`w-5 h-5 ${fav ? 'fill-current' : ''}`} />
            </button>
            <div className="relative">
              <button onClick={() => setShowShare(!showShare)} className="p-2.5 rounded-full border border-[#e0e0e0] text-[#7f8c8d] hover:text-[#1a5f7a]">
                <Share2 className="w-5 h-5" />
              </button>
              {showShare && (
                <div className="absolute right-0 top-full mt-2 bg-white rounded-xl shadow-lg border p-3 z-20 min-w-[200px]">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium">{d.share || 'Partager'}</span>
                    <button onClick={() => setShowShare(false)}><X className="w-4 h-4" /></button>
                  </div>
                  <div className="space-y-2">
                    <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 p-2 rounded-lg hover:bg-green-50 text-sm">
                      <MessageCircle className="w-4 h-4 text-green-600" /> WhatsApp
                    </a>
                    <button onClick={() => { navigator.clipboard.writeText(window.location.href); setShowShare(false); }} className="w-full flex items-center gap-2 p-2 rounded-lg hover:bg-[#f5f6fa] text-sm">
                      <Share2 className="w-4 h-4" /> {d.copyLink || 'Copier le lien'}
                    </button>
                  </div>
                </div>
              )}
            </div>
            <button onClick={() => setShowSignal(true)} className="p-2.5 rounded-full border border-[#e0e0e0] text-[#7f8c8d] hover:text-[#c84b31]">
              <Flag className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Photo Gallery */}
        <div className="relative rounded-2xl overflow-hidden mb-8 bg-white shadow-sm">
          <div className="relative aspect-[16/9] md:aspect-[21/9] cursor-pointer" onClick={() => setShowGallery(true)}>
            <img src={listing.images[currentImage]} alt={listing.title} className="w-full h-full object-cover" />
            <div className="absolute bottom-4 right-4 bg-black/50 text-white px-3 py-1 rounded-full text-sm">
              {currentImage + 1} / {listing.images.length}
            </div>
            {listing.images.length > 1 && (
              <>
                <button onClick={e => { e.stopPropagation(); prevImage(); }} className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 rounded-full flex items-center justify-center hover:bg-white">
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button onClick={e => { e.stopPropagation(); nextImage(); }} className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 rounded-full flex items-center justify-center hover:bg-white">
                  <ChevronRight className="w-5 h-5" />
                </button>
              </>
            )}
          </div>
          {listing.images.length > 1 && (
            <div className="flex gap-2 p-4 overflow-x-auto">
              {listing.images.map((img, i) => (
                <button key={i} onClick={() => setCurrentImage(i)} className={`shrink-0 w-20 h-16 rounded-lg overflow-hidden border-2 ${i === currentImage ? 'border-[#1a5f7a]' : 'border-transparent'}`}>
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-8">
          {/* Left Column */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            {/* Price */}
            <div className="bg-white rounded-xl p-6 shadow-sm mb-6">
              <div className="flex items-baseline gap-3 mb-4">
                <span className="text-3xl font-bold text-[#1a5f7a]">
                  {listing.priceType === 'month' ? `${listing.price.toLocaleString()} FCFA/${d.perMonth || 'mois'}` : `${listing.price.toLocaleString()} FCFA`}
                </span>
                {listing.negotiable && <span className="bg-[#2ecc71] text-white px-2 py-0.5 rounded-full text-sm font-medium">{d.negotiable || 'Negociable'}</span>}
              </div>

              {/* Key Info Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { icon: Bed, label: d.bedrooms || 'Chambres', value: listing.bedrooms || 'Studio' },
                  { icon: Bath, label: d.bathrooms || 'SDB', value: listing.bathrooms },
                  { icon: Maximize, label: d.area || 'Superficie', value: `${listing.area} m²` },
                  { icon: Calendar, label: d.advance || 'Avance', value: advLabels[listing.advanceRent] || listing.advanceRent },
                ].map((item, i) => (
                  <div key={i} className="bg-[#f5f6fa] rounded-xl p-4 text-center">
                    <item.icon className="w-5 h-5 text-[#1a5f7a] mx-auto mb-2" />
                    <p className="font-semibold text-[#2c3e50]">{item.value}</p>
                    <p className="text-xs text-[#7f8c8d]">{item.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Description */}
            <div className="bg-white rounded-xl p-6 shadow-sm mb-6">
              <h2 className="text-xl font-bold text-[#2c3e50] mb-4">{d.description || 'Description'}</h2>
              <p className="text-[#7f8c8d] leading-relaxed">{listing.description}</p>
            </div>

            {/* Equipments */}
            {listing.equipments.length > 0 && (
              <div className="bg-white rounded-xl p-6 shadow-sm mb-6">
                <h2 className="text-xl font-bold text-[#2c3e50] mb-4">{d.equipments || 'Equipements'}</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {listing.equipments.map(eq => (
                    <div key={eq} className="flex items-center gap-3 p-3 bg-[#f5f6fa] rounded-lg">
                      <span className="text-[#1a5f7a]">{equipmentIcons[eq]}</span>
                      <span className="text-sm text-[#2c3e50]">{eqLabels[eq] || eq}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Location */}
            <div className="bg-white rounded-xl p-6 shadow-sm mb-6">
              <h2 className="text-xl font-bold text-[#2c3e50] mb-4">{d.location || 'Localisation'}</h2>
              <div className="flex items-center gap-2 mb-4 text-[#7f8c8d]">
                <MapPin className="w-5 h-5 text-[#1a5f7a]" />
                <span>{listing.address}, {listing.neighborhood}, {city?.name}</span>
              </div>
              <div className="rounded-xl overflow-hidden bg-[#f5f6fa] h-64 flex items-center justify-center">
                <div className="text-center text-[#7f8c8d]">
                  <MapPin className="w-12 h-12 mx-auto mb-2 text-[#1a5f7a]" />
                  <p className="font-medium">{listing.neighborhood}, {city?.name}</p>
                  <p className="text-sm mt-1">{d.map || 'Carte interactive'}</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column - Sticky */}
          <div className="space-y-6 lg:sticky lg:top-[88px] lg:self-start">
            {/* Agent Card */}
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="bg-white rounded-xl p-6 shadow-sm">
              <Link to={`/agent/${agent?.id}`} className="flex items-center gap-4 mb-6 group cursor-pointer">
                <img src={agent?.avatar} alt="" className="w-16 h-16 rounded-full object-cover group-hover:ring-2 group-hover:ring-[#1a5f7a] transition-all" />
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold text-[#2c3e50] group-hover:text-[#1a5f7a] transition-colors">{agent?.name}</h3>
                    {agent?.verified && <BadgeCheck className="w-4 h-4 text-[#1a5f7a]" />}
                  </div>
                  <p className="text-sm text-[#7f8c8d]">{d.agent || 'Agent'} {agent?.verified ? (st.verified || 'verifie') : ''}</p>
                  <div className="flex items-center gap-1 mt-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className={`w-3.5 h-3.5 ${i < Math.floor(agent?.rating || 0) ? 'text-[#f9d423] fill-[#f9d423]' : 'text-gray-300'}`} />
                    ))}
                    <span className="text-xs text-[#7f8c8d] ml-1">{agent?.rating} ({agent?.reviewCount} {d.reviews || 'avis'})</span>
                  </div>
                </div>
                <ArrowRight className="w-5 h-5 text-[#e0e0e0] group-hover:text-[#1a5f7a] transition-colors" />
              </Link>

              <div className="space-y-2 text-sm text-[#7f8c8d] mb-6">
                <p>{d.memberSince || 'Membre depuis'} {agent?.memberSince}</p>
                <p className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {d.responseTime || 'Repond en moyenne sous'} {agent?.responseTime}</p>
                <p>{agent?.listings} {d.activeListings || 'annonces actives'}</p>
              </div>

              <div className="space-y-3">
                <Button className="w-full bg-[#1a5f7a] hover:bg-[#0d3d4d] rounded-xl" onClick={() => setShowReserve(true)}>
                  <Calendar className="w-4 h-4 mr-2" /> {d.reserve48h || 'Reserver ce bien 48h'}
                </Button>
                <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="block">
                  <Button variant="outline" className="w-full rounded-xl border-green-500 text-green-600 hover:bg-green-50">
                    <MessageCircle className="w-4 h-4 mr-2" /> {d.whatsapp || 'WhatsApp'}
                  </Button>
                </a>
                <Button variant="outline" className="w-full rounded-xl">
                  <Phone className="w-4 h-4 mr-2" /> {d.call || 'Appeler'}
                </Button>
              </div>
            </motion.div>

            {/* Security */}
            <div className="bg-[#1a5f7a]/5 rounded-xl p-4 border border-[#1a5f7a]/20">
              <div className="flex items-start gap-3">
                <Shield className="w-5 h-5 text-[#1a5f7a] shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-[#2c3e50] text-sm">{d.verifiedBy || 'Annonce verifiee par CAMIMO'}</p>
                  <p className="text-xs text-[#7f8c8d] mt-1">{d.verifiedDesc || 'Photos conformes au terrain. Nos validateurs verifient chaque annonce.'}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Similar Listings */}
        {similarListings.length > 0 && (
          <div className="mt-12">
            <h2 className="text-2xl font-bold text-[#2c3e50] mb-6">{d.similar || 'Annonces similaires'}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {similarListings.map(l => <ListingCard key={l.id} listing={l} />)}
            </div>
          </div>
        )}
      </div>

      {/* Full Screen Gallery */}
      <Dialog open={showGallery} onOpenChange={setShowGallery}>
        <DialogContent className="max-w-6xl w-full h-[90vh] p-0 bg-black border-none">
          <div className="relative w-full h-full flex items-center justify-center">
            <img src={listing.images[currentImage]} alt="" className="max-w-full max-h-full object-contain" />
            <button onClick={() => setShowGallery(false)} className="absolute top-4 right-4 w-10 h-10 bg-white/20 rounded-full flex items-center justify-center text-white hover:bg-white/40">
              <X className="w-5 h-5" />
            </button>
            {listing.images.length > 1 && (
              <>
                <button onClick={prevImage} className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/20 rounded-full flex items-center justify-center text-white hover:bg-white/40">
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button onClick={nextImage} className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/20 rounded-full flex items-center justify-center text-white hover:bg-white/40">
                  <ChevronRight className="w-6 h-6" />
                </button>
              </>
            )}
          </div>
        </DialogContent>
      </Dialog>

      {/* Reserve Modal */}
      <Dialog open={showReserve} onOpenChange={setShowReserve}>
        <DialogContent className="max-w-md">
          <h3 className="text-xl font-bold text-[#2c3e50] mb-4">{d.reserve48h || 'Reserver ce bien 48h'}</h3>
          <div className="bg-[#f5f6fa] rounded-xl p-4 mb-4 flex gap-3">
            <img src={listing.images[0]} alt="" className="w-20 h-16 rounded-lg object-cover" />
            <div>
              <p className="font-medium text-sm text-[#2c3e50]">{listing.title}</p>
              <p className="text-[#1a5f7a] font-bold text-sm">{listing.price.toLocaleString()} FCFA/{d.perMonth || 'mois'}</p>
            </div>
          </div>
          <p className="text-sm text-[#7f8c8d] mb-4">
            {d.reserveDesc || 'Le bien sera bloque pendant 48h. Vous aurez ce delai pour visiter et prendre votre decision.'}
          </p>
          <ul className="space-y-2 mb-6 text-sm">
            {[
              d.noEngagement || 'Sans engagement',
              d.freeCancel || 'Annulation gratuite',
              d.accompanied || 'Visite accompagnee'
            ].map((item, i) => (
              <li key={i} className="flex items-center gap-2"><Check className="w-4 h-4 text-[#2ecc71]" />{item}</li>
            ))}
          </ul>
          <div className="flex gap-3">
            <Button variant="outline" className="flex-1 rounded-xl" onClick={() => setShowReserve(false)}>{d.cancel || 'Annuler'}</Button>
            <Button className="flex-1 bg-[#c84b31] hover:bg-[#a33d28] rounded-xl" onClick={() => {
              setShowReserve(false);
              if (!isAuthenticated) navigate('/login');
            }}>
              {isAuthenticated ? (d.confirmReserve || 'Confirmer reservation') : (d.loginToReserve || 'Se connecter pour reserver')}
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Signal Modal */}
      <Dialog open={showSignal} onOpenChange={setShowSignal}>
        <DialogContent className="max-w-md">
          <h3 className="text-xl font-bold text-[#2c3e50] mb-4">{d.reportTitle || 'Signaler cette annonce'}</h3>
          <div className="space-y-3 mb-6">
            {reportReasons.map((reason, i) => (
              <label key={i} className="flex items-center gap-3 p-3 rounded-lg border border-[#e0e0e0] cursor-pointer hover:bg-[#f5f6fa]">
                <input type="radio" name="signal" className="accent-[#c84b31]" />
                <span className="text-sm text-[#2c3e50]">{reason}</span>
              </label>
            ))}
          </div>
          <div className="flex gap-3">
            <Button variant="outline" className="flex-1 rounded-xl" onClick={() => setShowSignal(false)}>{d.cancel || 'Annuler'}</Button>
            <Button className="flex-1 bg-[#c84b31] hover:bg-[#a33d28] rounded-xl" onClick={() => setShowSignal(false)}>{d.sendReport || 'Envoyer signalement'}</Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

// Star component
function Star({ className }: { className?: string }) {
  return <svg className={className} viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" /></svg>;
}
