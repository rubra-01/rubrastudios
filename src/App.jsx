import { useCallback, useEffect, useState } from 'react';
import { Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import LeadModal from './components/LeadModal.jsx';
import CareerModal from './components/CareerModal.jsx';
import WhatsAppFloat from './components/WhatsAppFloat.jsx';
import SwarmCursor from './components/SwarmCursor.jsx';
import './components/SwarmCursor.css';
import Home from './pages/Home.jsx';
import Services from './pages/Services.jsx';
import Work from './pages/Work.jsx';
import WorkWithUs from './pages/WorkWithUs.jsx';
import WorkLink from './pages/WorkLink.jsx';
import About from './pages/About.jsx';
import Contact from './pages/Contact.jsx';
import Admin from './pages/Admin.jsx';
import { track } from './lib/track.js';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

function PageTracker() {
  const { pathname } = useLocation();
  useEffect(() => {
    if (!pathname.startsWith('/admin')) track.page(pathname);
  }, [pathname]);
  return null;
}

export default function App() {
  const [modal, setModal] = useState({ open: false, context: 'project', preset: null });
  const [career, setCareer] = useState({ open: false, job: null });
  const openProject = useCallback(() => setModal({ open: true, context: 'project', preset: null }), []);
  const openCareer = useCallback((job) => setCareer({ open: true, job: job || null }), []);
  const closeCareer = useCallback(() => setCareer(c => ({ ...c, open: false })), []);
  const closeModal = useCallback(() => setModal(m => ({ ...m, open: false })), []);
  const location = useLocation();
  const navigate = useNavigate();
  const isAdmin = location.pathname.startsWith('/admin');

  /* worklink.rubrastudios.site serves the WorkLink page */
  useEffect(() => {
    if (location.hostname.startsWith('worklink.') && location.pathname === '/') {
      navigate('/worklink', { replace: true });
    }
  }, [location.hostname, location.pathname, navigate]);

  useEffect(() => {
    const root = document.documentElement;
    const t0 = Date.now();
    root.style.setProperty('--intro-delay', '2.6s');
    if (window.location.pathname === '/') document.body.classList.add('boot');
    const reveal = () => {
      const elapsed = Date.now() - t0;
      const wait = Math.max(0, 3000 - elapsed) + 1200;
      setTimeout(() => {
        root.style.removeProperty('--intro-delay');
        document.body.classList.remove('boot');
      }, wait);
    };
    if (document.readyState === 'complete') reveal();
    else window.addEventListener('load', reveal, { once: true });
    return () => window.removeEventListener('load', reveal);
  }, []);

  // the "what do you want us to build" survey only opens when a CTA is clicked

  return (
    <SwarmCursor
      count={200}
      size={2}
      spread={80}
      swirl={0.4}
      clickEffect="burst"
      color="#ffffff"
      accentColor="#ff1f1f"
      enabled={!isAdmin}
      hideCursor={false}
    >
      <ScrollToTop />
      <PageTracker />
      {!isAdmin && <Navbar onStartProject={openProject} />}
      <main style={isAdmin ? { minHeight: '100vh' } : undefined}>
        <Routes>
          <Route path="/" element={<Home onStartProject={openProject} />} />
          <Route path="/services" element={<Services onStartProject={openProject} />} />
          <Route path="/work" element={<Work />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact onStartProject={openProject} />} />
          <Route path="/work-with-us" element={<WorkWithUs onApplyCareer={openCareer} />} />
          <Route path="/worklink" element={<WorkLink />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="*" element={<Home onStartProject={openProject} />} />
        </Routes>
      </main>
      {!isAdmin && <Footer />}
      {!isAdmin && <WhatsAppFloat />}
      <LeadModal open={modal.open} onClose={closeModal} context={modal.context} preset={modal.preset} />
      <CareerModal open={career.open} job={career.job} onClose={closeCareer} />
    </SwarmCursor>
  );
}
