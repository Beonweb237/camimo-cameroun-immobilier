import { useAuth } from '@/context/AuthContext';
import { useI18n } from '@/context/I18nContext';
import { listings } from '@/data/mockData';
import ListingCard from '@/components/ListingCard';
import { Heart, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function FavoritesPage() {
  const { user, isAuthenticated } = useAuth();
  const { t } = useI18n();
  const navigate = useNavigate();

  const fav = t('favorites') as Record<string, string>;

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#f5f6fa] pt-[72px]">
        <div className="text-center">
          <Heart className="w-16 h-16 text-[#e0e0e0] mx-auto mb-4" />
          <h2 className="text-xl font-bold text-[#2c3e50] mb-2">{fav.loginRequired || 'Connectez-vous'}</h2>
          <p className="text-[#7f8c8d] mb-6">{fav.loginDesc || 'Connectez-vous pour voir vos favoris'}</p>
          <Button onClick={() => navigate('/login')} className="bg-[#1a5f7a] hover:bg-[#0d3d4d] rounded-xl">
            {t('nav.login')}
          </Button>
        </div>
      </div>
    );
  }

  const favListings = listings.filter(l => user?.favorites.includes(l.id));

  return (
    <div className="min-h-screen bg-[#f5f6fa] pt-[72px]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <h1 className="text-2xl font-bold text-[#2c3e50] mb-2">{fav.title || 'Mes favoris'}</h1>
        <p className="text-[#7f8c8d] mb-8">{favListings.length} {favListings.length !== 1 ? (fav.savedPlural || 'annonces sauvegardees') : (fav.saved || 'annonce sauvegardee')}</p>

        {favListings.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl">
            <Heart className="w-16 h-16 text-[#e0e0e0] mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-[#2c3e50] mb-2">{fav.empty || 'Aucun favori'}</h3>
            <p className="text-[#7f8c8d] mb-6">{fav.emptyDesc || 'Parcourez les annonces et ajoutez-les a vos favoris'}</p>
            <Button onClick={() => navigate('/search')} className="bg-[#1a5f7a] hover:bg-[#0d3d4d] rounded-xl">
              {fav.explore || 'Explorer les annonces'} <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {favListings.map((listing, i) => (
              <motion.div key={listing.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
                <ListingCard listing={listing} />
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
