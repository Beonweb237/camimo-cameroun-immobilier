import { Link } from 'react-router-dom';
import { useI18n } from '@/context/I18nContext';
import { Facebook, MessageCircle, Instagram, Linkedin, MapPin, Phone, Mail } from 'lucide-react';

export default function Footer() {
  const { t } = useI18n();
  const f = t('footer') as Record<string, string>;

  return (
    <footer className="bg-[#2c3e50] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-1 mb-4">
              <span className="text-2xl font-bold text-white">CAMIMO</span>
              <span className="text-lg font-bold text-[#c84b31]">cm</span>
            </div>
            <p className="text-gray-400 text-sm mb-6 leading-relaxed">
              {f.tagline || 'La plateforme immobiliere de reference au Cameroun. Trouvez, louez et achetez en toute confiance.'}
            </p>
            <div className="flex items-center gap-4 mb-6">
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#1a5f7a] transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-green-600 transition-colors">
                <MessageCircle className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-pink-600 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-blue-700 transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
            <div className="space-y-2 text-sm text-gray-400">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#1a5f7a]" />
                <span>Yaounde, Cameroun</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#1a5f7a]" />
                <span>+237 6 55 00 11 22</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#1a5f7a]" />
                <span>contact@camimo.cm</span>
              </div>
            </div>
          </div>

          {/* Rent */}
          <div>
            <h3 className="font-semibold text-lg mb-4">{f.rent || 'Louer'}</h3>
            <ul className="space-y-3 text-sm text-gray-400">
              <li><Link to="/search?type=rent&property=chambre" className="hover:text-white transition-colors">{f.room || 'Chambre'}</Link></li>
              <li><Link to="/search?type=rent&property=studio" className="hover:text-white transition-colors">Studio</Link></li>
              <li><Link to="/search?type=rent&property=2_chambres" className="hover:text-white transition-colors">{f.apt2 || 'Appartement 2 chambres'}</Link></li>
              <li><Link to="/search?type=rent&property=3_chambres" className="hover:text-white transition-colors">{f.apt3 || 'Appartement 3 chambres'}</Link></li>
              <li><Link to="/search?type=rent&property=villa" className="hover:text-white transition-colors">Villa</Link></li>
              <li><Link to="/search?type=rent&property=duplex" className="hover:text-white transition-colors">Duplex</Link></li>
              <li><Link to="/search?type=rent&property=boutique_bureau" className="hover:text-white transition-colors">{f.shopOffice || 'Boutique/Bureau'}</Link></li>
            </ul>
          </div>

          {/* Buy */}
          <div>
            <h3 className="font-semibold text-lg mb-4">{f.buy || 'Acheter'}</h3>
            <ul className="space-y-3 text-sm text-gray-400">
              <li><Link to="/search?type=sale&property=terrain_habitation" className="hover:text-white transition-colors">{f.landRes || 'Terrain habitation'}</Link></li>
              <li><Link to="/search?type=sale&property=terrain_commercial" className="hover:text-white transition-colors">{f.landCom || 'Terrain commercial'}</Link></li>
              <li><Link to="/search?type=sale&property=villa" className="hover:text-white transition-colors">Villa</Link></li>
              <li><Link to="/search?type=sale&property=duplex" className="hover:text-white transition-colors">Duplex</Link></li>
              <li><Link to="/search?type=sale&property=immeuble" className="hover:text-white transition-colors">{f.building || 'Immeuble'}</Link></li>
              <li><Link to="/search?type=sale&property=concession" className="hover:text-white transition-colors">{f.concession || 'Concession'}</Link></li>
              <li><Link to="/search?type=sale" className="hover:text-white transition-colors">{f.allProperties || 'Tous les biens'}</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-semibold text-lg mb-4">{f.company || 'Entreprise'}</h3>
            <ul className="space-y-3 text-sm text-gray-400">
              <li><Link to="/about" className="hover:text-white transition-colors">{f.about || 'A propos'}</Link></li>
              <li><Link to="/pricing" className="hover:text-white transition-colors">{f.pricing || 'Tarifs et abonnements'}</Link></li>
              <li><Link to="/diaspora" className="hover:text-white transition-colors">{f.diaspora || 'Espace Diaspora'}</Link></li>
              <li><a href="#" className="hover:text-white transition-colors">{f.careers || 'Carrieres'}</a></li>
              <li><a href="#" className="hover:text-white transition-colors">{f.press || 'Presse'}</a></li>
              <li><a href="#" className="hover:text-white transition-colors">{f.blog || 'Blog'}</a></li>
              <li><a href="#" className="hover:text-white transition-colors">{f.contact || 'Contact'}</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-500">
          <p> 2026 CAMIMO - Cameroun Immobilier. {f.copyright || 'Tous droits reserves.'}</p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-white transition-colors">{f.terms || 'CGU'}</a>
            <a href="#" className="hover:text-white transition-colors">{f.privacy || 'Politique de confidentialite'}</a>
            <a href="#" className="hover:text-white transition-colors">{f.cookies || 'Cookies'}</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
