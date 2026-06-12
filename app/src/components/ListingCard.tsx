import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { Heart, Share2, MessageCircle, MapPin, Bed, Bath, Maximize, ChevronLeft, ChevronRight, BadgeCheck, Clock, Flame } from 'lucide-react';
import type { Listing } from '@/data/mockData';
import { agents } from '@/data/mockData';

interface ListingCardProps {
  listing: Listing;
  layout?: 'grid' | 'list';
}

export default function ListingCard({ listing, layout = 'grid' }: ListingCardProps) {
  const { toggleFavorite, isFavorite } = useAuth();
  const [currentImage, setCurrentImage] = useState(0);
  const [showShare, setShowShare] = useState(false);

  const agent = agents.find(a => a.id === listing.agentId);
  const fav = isFavorite(listing.id);

  const formatPrice = (price: number, type: 'month' | 'sale') => {
    if (type === 'month') return `${price.toLocaleString()} FCFA/mois`;
    return `${price.toLocaleString()} FCFA`;
  };

  const badgeConfig: Record<string, { label: string; className: string; icon?: React.ReactNode }> = {
    nouveau: { label: 'Nouveau', className: 'bg-[#2ecc71] text-white', icon: <Clock className="w-3 h-3" /> },
    verifie: { label: 'Verifie', className: 'bg-[#1a5f7a] text-white', icon: <BadgeCheck className="w-3 h-3" /> },
    urgent: { label: 'Urgent', className: 'bg-[#c84b31] text-white', icon: <Flame className="w-3 h-3" /> },
  };

  const nextImage = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentImage(prev => (prev + 1) % listing.images.length);
  };

  const prevImage = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentImage(prev => (prev - 1 + listing.images.length) % listing.images.length);
  };

  const handleShare = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setShowShare(!showShare);
  };

  const handleFavorite = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleFavorite(listing.id);
  };

  if (layout === 'list') {
    return (
      <Link
        to={`/listing/${listing.id}`}
        className="group flex flex-col sm:flex-row bg-white rounded-xl border border-[#e0e0e0] overflow-hidden hover:border-[#1a5f7a] hover:shadow-lg transition-all duration-300"
      >
        {/* Image */}
        <div className="relative sm:w-72 lg:w-80 shrink-0 aspect-[4/3] sm:aspect-auto overflow-hidden">
          <img
            src={listing.images[currentImage]}
            alt={listing.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          {/* Badges */}
          <div className="absolute top-3 left-3 flex gap-1 flex-wrap">
            {listing.badges.map(badge => (
              badgeConfig[badge] && (
                <span key={badge} className={`flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${badgeConfig[badge].className}`}>
                  {badgeConfig[badge].icon}
                  {badgeConfig[badge].label}
                </span>
              )
            ))}
          </div>
          {/* Image Navigation */}
          {listing.images.length > 1 && (
            <>
              <button onClick={prevImage} className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-white/80 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button onClick={nextImage} className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-white/80 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <ChevronRight className="w-4 h-4" />
              </button>
              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1">
                {listing.images.map((_, i) => (
                  <div key={i} className={`w-1.5 h-1.5 rounded-full ${i === currentImage ? 'bg-white' : 'bg-white/50'}`} />
                ))}
              </div>
            </>
          )}
        </div>

        {/* Content */}
        <div className="flex-1 p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-start justify-between gap-2 mb-2">
              <h3 className="font-semibold text-[#2c3e50] group-hover:text-[#1a5f7a] transition-colors line-clamp-1">{listing.title}</h3>
              <span className="text-[#1a5f7a] font-bold whitespace-nowrap">{formatPrice(listing.price, listing.priceType)}</span>
            </div>
            {listing.negotiable && <span className="text-xs text-[#2ecc71] font-medium">Negociable</span>}
            <div className="flex items-center gap-4 mt-2 text-sm text-[#7f8c8d]">
              {listing.bedrooms > 0 && <span className="flex items-center gap-1"><Bed className="w-4 h-4" /> {listing.bedrooms} ch.</span>}
              {listing.bathrooms > 0 && <span className="flex items-center gap-1"><Bath className="w-4 h-4" /> {listing.bathrooms} SDB</span>}
              <span className="flex items-center gap-1"><Maximize className="w-4 h-4" /> {listing.area}m²</span>
            </div>
            <div className="flex items-center gap-1 mt-2 text-sm text-[#7f8c8d]">
              <MapPin className="w-4 h-4" />
              {listing.neighborhood}, {listing.city.charAt(0).toUpperCase() + listing.city.slice(1)}
            </div>
          </div>

          <div className="flex items-center justify-between mt-4 pt-4 border-t border-[#e0e0e0]">
            <div className="flex items-center gap-2">
              <img src={agent?.avatar} alt="" className="w-8 h-8 rounded-full object-cover" />
              <div className="text-sm">
                <p className="font-medium text-[#2c3e50]">{agent?.name}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={handleFavorite} className={`p-2 rounded-full transition-colors ${fav ? 'bg-red-50 text-red-500' : 'bg-[#f5f6fa] text-[#7f8c8d] hover:text-red-500'}`}>
                <Heart className={`w-4 h-4 ${fav ? 'fill-current' : ''}`} />
              </button>
              <button onClick={handleShare} className="p-2 rounded-full bg-[#f5f6fa] text-[#7f8c8d] hover:text-[#1a5f7a] transition-colors relative">
                <Share2 className="w-4 h-4" />
                {showShare && (
                  <div className="absolute bottom-full right-0 mb-2 bg-white rounded-lg shadow-lg border p-2 flex gap-2 z-10">
                    <button className="p-2 rounded-full bg-green-500 text-white hover:bg-green-600"><MessageCircle className="w-4 h-4" /></button>
                    <button className="p-2 rounded-full bg-blue-600 text-white hover:bg-blue-700"><span className="text-xs font-bold">f</span></button>
                  </div>
                )}
              </button>
            </div>
          </div>
        </div>
      </Link>
    );
  }

  // Grid Layout
  return (
    <Link
      to={`/listing/${listing.id}`}
      className="group bg-white rounded-xl border border-[#e0e0e0] overflow-hidden hover:border-[#1a5f7a] hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
    >
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={listing.images[currentImage]}
          alt={listing.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {/* Badges */}
        <div className="absolute top-3 left-3 flex gap-1 flex-wrap">
          {listing.badges.map(badge => (
            badgeConfig[badge] && (
              <span key={badge} className={`flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${badgeConfig[badge].className}`}>
                {badgeConfig[badge].icon}
                {badgeConfig[badge].label}
              </span>
            )
          ))}
        </div>
        {/* Favorite */}
        <button
          onClick={handleFavorite}
          className={`absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center transition-all ${fav ? 'bg-red-500 text-white' : 'bg-white/80 text-[#7f8c8d] hover:text-red-500'}`}
        >
          <Heart className={`w-4 h-4 ${fav ? 'fill-current' : ''}`} />
        </button>
        {/* Image Nav */}
        {listing.images.length > 1 && (
          <>
            <button onClick={prevImage} className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-white/80 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button onClick={nextImage} className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-white/80 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              <ChevronRight className="w-4 h-4" />
            </button>
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1">
              {listing.images.map((_, i) => (
                <div key={i} className={`w-1.5 h-1.5 rounded-full ${i === currentImage ? 'bg-white' : 'bg-white/50'}`} />
              ))}
            </div>
          </>
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="flex items-start justify-between gap-2 mb-1">
          <p className="text-[#1a5f7a] font-bold">{formatPrice(listing.price, listing.priceType)}</p>
          {listing.negotiable && <span className="text-xs text-[#2ecc71] font-medium">Negociable</span>}
        </div>
        <h3 className="font-semibold text-[#2c3e50] mb-2 line-clamp-1 group-hover:text-[#1a5f7a] transition-colors">{listing.title}</h3>
        <div className="flex items-center gap-3 mb-2 text-sm text-[#7f8c8d]">
          {listing.bedrooms > 0 && <span className="flex items-center gap-1"><Bed className="w-3.5 h-3.5" /> {listing.bedrooms}</span>}
          {listing.bathrooms > 0 && <span className="flex items-center gap-1"><Bath className="w-3.5 h-3.5" /> {listing.bathrooms}</span>}
          <span className="flex items-center gap-1"><Maximize className="w-3.5 h-3.5" /> {listing.area}m²</span>
        </div>
        <div className="flex items-center gap-1 mb-3 text-sm text-[#7f8c8d]">
          <MapPin className="w-3.5 h-3.5" />
          <span className="line-clamp-1">{listing.neighborhood}, {listing.city.charAt(0).toUpperCase() + listing.city.slice(1)}</span>
        </div>
        <div className="flex items-center justify-between pt-3 border-t border-[#e0e0e0]">
          <div className="flex items-center gap-2">
            <img src={agent?.avatar} alt="" className="w-7 h-7 rounded-full object-cover" />
            <span className="text-xs text-[#2c3e50] font-medium">{agent?.name?.split(' ')[0]}</span>
          </div>
          <div className="flex items-center gap-1 text-xs text-[#7f8c8d]">
            <Share2 className="w-3.5 h-3.5" />
          </div>
        </div>
      </div>
    </Link>
  );
}
