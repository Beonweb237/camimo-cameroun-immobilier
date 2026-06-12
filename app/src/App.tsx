import { Routes, Route } from 'react-router-dom';
import { AuthProvider } from '@/context/AuthContext';
import { I18nProvider } from '@/context/I18nContext';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import HomePage from '@/pages/HomePage';
import SearchPage from '@/pages/SearchPage';
import ListingDetailPage from '@/pages/ListingDetailPage';
import LoginPage from '@/pages/LoginPage';
import RegisterPage from '@/pages/RegisterPage';
import DashboardPage from '@/pages/DashboardPage';
import AdminPage from '@/pages/AdminPage';
import PricingPage from '@/pages/PricingPage';
import PublishPage from '@/pages/PublishPage';
import FavoritesPage from '@/pages/FavoritesPage';
import MessagesPage from '@/pages/MessagesPage';
import ProfilePage from '@/pages/ProfilePage';
import CitiesPage from '@/pages/CitiesPage';
import AboutPage from '@/pages/AboutPage';
import DiasporaPage from '@/pages/DiasporaPage';
import HowItWorksPage from '@/pages/HowItWorksPage';
import AgentsPage from '@/pages/AgentsPage';
import AgentProfilePage from '@/pages/AgentProfilePage';

function AppLayout({ children, showFooter = true }: { children: React.ReactNode; showFooter?: boolean }) {
  return (
    <>
      <Navbar />
      <main>{children}</main>
      {showFooter && <Footer />}
    </>
  );
}

function App() {
  return (
    <AuthProvider>
    <I18nProvider>
      <Routes>
        <Route path="/" element={<AppLayout showFooter={true}><HomePage /></AppLayout>} />
        <Route path="/search" element={<AppLayout showFooter={false}><SearchPage /></AppLayout>} />
        <Route path="/listing/:id" element={<AppLayout showFooter={true}><ListingDetailPage /></AppLayout>} />
        <Route path="/pricing" element={<AppLayout showFooter={true}><PricingPage /></AppLayout>} />
        <Route path="/publish" element={<AppLayout showFooter={false}><PublishPage /></AppLayout>} />
        <Route path="/favorites" element={<AppLayout showFooter={true}><FavoritesPage /></AppLayout>} />
        <Route path="/messages" element={<AppLayout showFooter={false}><MessagesPage /></AppLayout>} />
        <Route path="/profile" element={<AppLayout showFooter={true}><ProfilePage /></AppLayout>} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/admin" element={<AdminPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/cities" element={<AppLayout showFooter={true}><CitiesPage /></AppLayout>} />
        <Route path="/about" element={<AppLayout showFooter={true}><AboutPage /></AppLayout>} />
        <Route path="/diaspora" element={<AppLayout showFooter={true}><DiasporaPage /></AppLayout>} />
        <Route path="/how-it-works" element={<AppLayout showFooter={true}><HowItWorksPage /></AppLayout>} />
        <Route path="/agents" element={<AppLayout showFooter={true}><AgentsPage /></AppLayout>} />
        <Route path="/agent/:id" element={<AppLayout showFooter={true}><AgentProfilePage /></AppLayout>} />
      </Routes>
    </I18nProvider>
    </AuthProvider>
  );
}

export default App;
