import { Outlet, useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import WhatsAppFloat from './WhatsAppFloat';
import ScrollManager from './ScrollManager';
import useSiteAnimations from '../hooks/useSiteAnimations';

export default function Layout() {
  useSiteAnimations();
  const { pathname } = useLocation();

  return (
    <div className="min-h-dvh flex flex-col bg-paper text-ink">
      <ScrollManager />
      <Navbar />
      <main key={pathname} className="flex-1 animate-route-enter">
        <Outlet />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
