import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { useI18n } from '@/context/I18nContext';
import { Button } from '@/components/ui/button';
import {
  Menu, X, Home, Search, MapPin, HelpCircle, CreditCard,
  PlusCircle, User, Users, LogOut, Heart, MessageSquare, LayoutDashboard, Bell, Globe
} from 'lucide-react';
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user, isAuthenticated, logout } = useAuth();
  const { t, lang, toggleLang } = useI18n();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const isHome = location.pathname === '/';
  const navBg = scrolled || !isHome
    ? 'bg-white/95 backdrop-blur-md shadow-md'
    : 'bg-transparent';

  const textColor = scrolled || !isHome ? 'text-[#2c3e50]' : 'text-white';

  const navLinks = [
    { to: '/', label: t('nav.home'), icon: Home },
    { to: '/search?type=rent', label: t('nav.rent'), icon: Search },
    { to: '/search?type=sale', label: t('nav.buy'), icon: CreditCard },
    { to: '/cities', label: t('nav.cities'), icon: MapPin },
    { to: '/agents', label: lang === 'en' ? 'Agents' : 'Agents', icon: Users },
    { to: '/how-it-works', label: t('nav.howItWorks'), icon: HelpCircle },
    { to: '/pricing', label: t('nav.pricing'), icon: CreditCard },
  ];

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${navBg}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-[72px]">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-1 shrink-0">
              <span className={`text-2xl font-bold ${scrolled || !isHome ? 'text-[#1a5f7a]' : 'text-white'}`}>CAMIMO</span>
              <span className={`text-lg font-bold ${scrolled || !isHome ? 'text-[#c84b31]' : 'text-[#f9d423]'}`}>cm</span>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map(link => (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors hover:bg-[#1a5f7a]/10 ${textColor}`}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Desktop Actions */}
            <div className="hidden lg:flex items-center gap-3">
              {/* Language toggle - always visible */}
              <Button
                variant="ghost"
                size="sm"
                onClick={toggleLang}
                className={`${textColor} font-bold text-xs`}
              >
                <Globe className="w-4 h-4 mr-1" />
                {lang === 'fr' ? 'FR' : 'EN'}
              </Button>

              {isAuthenticated ? (
                <>
                  <Button
                    variant="default"
                    size="sm"
                    className="bg-[#1a5f7a] hover:bg-[#0d3d4d] rounded-full text-white"
                    onClick={() => navigate('/dashboard')}
                  >
                    <PlusCircle className="w-4 h-4 mr-1" />
                    {t('nav.publish')}
                  </Button>

                  <Button
                    variant="ghost"
                    size="icon"
                    className={`relative ${textColor}`}
                    onClick={() => navigate('/favorites')}
                  >
                    <Heart className="w-5 h-5" />
                  </Button>

                  <Button
                    variant="ghost"
                    size="icon"
                    className={`relative ${textColor}`}
                  >
                    <Bell className="w-5 h-5" />
                    <span className="absolute top-1 right-1 w-2 h-2 bg-[#c84b31] rounded-full" />
                  </Button>

                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" className="gap-2 p-1 pl-2">
                        <img src={user?.avatar || '/assets/avatar-agent-1.jpg'} alt="" className="w-8 h-8 rounded-full object-cover" />
                        <span className={`text-sm font-medium ${textColor}`}>{user?.name?.split(' ')[0]}</span>
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-56">
                      <div className="px-3 py-2 border-b">
                        <p className="font-medium text-sm">{user?.name}</p>
                        <p className="text-xs text-[#7f8c8d]">{user?.email}</p>
                      </div>
                      <DropdownMenuItem onClick={() => navigate('/dashboard')}>
                        <LayoutDashboard className="w-4 h-4 mr-2" /> {t('nav.dashboard')}
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => navigate('/favorites')}>
                        <Heart className="w-4 h-4 mr-2" /> {t('nav.favorites')}
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => navigate('/messages')}>
                        <MessageSquare className="w-4 h-4 mr-2" /> {t('nav.messages')}
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => navigate('/profile')}>
                        <User className="w-4 h-4 mr-2" /> {t('nav.profile')}
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      {user?.role === 'admin' && (
                        <DropdownMenuItem onClick={() => navigate('/admin')}>
                          <LayoutDashboard className="w-4 h-4 mr-2" /> {t('nav.admin')}
                        </DropdownMenuItem>
                      )}
                      <DropdownMenuSeparator />
                      <DropdownMenuItem onClick={logout} className="text-[#e74c3c]">
                        <LogOut className="w-4 h-4 mr-2" /> {t('nav.logout')}
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </>
              ) : (
                <>
                  <Button
                    variant="default"
                    size="sm"
                    className="bg-[#1a5f7a] hover:bg-[#0d3d4d] rounded-full"
                    onClick={() => navigate('/publish')}
                  >
                    <PlusCircle className="w-4 h-4 mr-1" />
                    {t('nav.publish')}
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className={`${textColor}`}
                    onClick={() => navigate('/login')}
                  >
                    {t('nav.login')}
                  </Button>
                </>
              )}
            </div>

            {/* Mobile Hamburger */}
            <button
              className={`lg:hidden p-2 ${textColor}`}
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[60] lg:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setMobileOpen(false)} />
          <div className="absolute right-0 top-0 bottom-0 w-80 bg-white shadow-xl overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <span className="text-xl font-bold text-[#1a5f7a]">Menu</span>
                <button onClick={() => setMobileOpen(false)} className="p-2">
                  <X className="w-5 h-5" />
                </button>
              </div>

              {isAuthenticated && (
                <div className="flex items-center gap-3 mb-6 p-3 bg-[#f5f6fa] rounded-xl">
                  <img src={user?.avatar || '/assets/avatar-agent-1.jpg'} alt="" className="w-12 h-12 rounded-full object-cover" />
                  <div>
                    <p className="font-medium">{user?.name}</p>
                    <p className="text-xs text-[#7f8c8d]">{user?.email}</p>
                  </div>
                </div>
              )}

              <div className="space-y-1">
                {navLinks.map(link => (
                  <Link
                    key={link.to}
                    to={link.to}
                    className="flex items-center gap-3 px-4 py-3 rounded-lg text-[#2c3e50] hover:bg-[#f5f6fa] transition-colors"
                  >
                    <link.icon className="w-5 h-5 text-[#1a5f7a]" />
                    {link.label}
                  </Link>
                ))}
              </div>

              <div className="mt-6 pt-6 border-t space-y-3">
                {isAuthenticated ? (
                  <>
                    <button onClick={() => { navigate('/dashboard'); setMobileOpen(false); }} className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-[#f5f6fa]">
                      <LayoutDashboard className="w-5 h-5 text-[#1a5f7a]" /> Tableau de bord
                    </button>
                    <button onClick={() => { navigate('/favorites'); setMobileOpen(false); }} className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-[#f5f6fa]">
                      <Heart className="w-5 h-5 text-[#1a5f7a]" /> Mes favoris
                    </button>
                    <button onClick={() => { navigate('/profile'); setMobileOpen(false); }} className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-[#f5f6fa]">
                      <User className="w-5 h-5 text-[#1a5f7a]" /> Mon profil
                    </button>
                    {user?.role === 'admin' && (
                      <button onClick={() => { navigate('/admin'); setMobileOpen(false); }} className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-[#f5f6fa]">
                        <LayoutDashboard className="w-5 h-5 text-[#1a5f7a]" /> {t('nav.admin')}
                      </button>
                    )}
                    <button onClick={() => { logout(); setMobileOpen(false); }} className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-[#e74c3c] hover:bg-red-50">
                      <LogOut className="w-5 h-5" /> {t('nav.logout')}
                    </button>
                  </>
                ) : (
                  <>
                    <Button className="w-full bg-[#1a5f7a] hover:bg-[#0d3d4d] rounded-full" onClick={() => { navigate('/publish'); setMobileOpen(false); }}>
                      <PlusCircle className="w-4 h-4 mr-2" /> {t('nav.publish')}
                    </Button>
                    <Button variant="outline" className="w-full rounded-full" onClick={() => { navigate('/login'); setMobileOpen(false); }}>
                      {t('nav.login')}
                    </Button>
                    <Button variant="ghost" className="w-full rounded-full" onClick={() => { navigate('/register'); setMobileOpen(false); }}>
                      {t('nav.register')}
                    </Button>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
