import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import SideRays from './SideRays.jsx';

const links = [
  { to: '/', label: 'Home' },
  { to: '/services', label: 'Services' },
  { to: '/work', label: 'Work' },
  { to: '/about', label: 'About' },
  { to: '/work-with-us', label: 'Careers' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar({ onStartProject }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 24);
    fn();
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  useEffect(() => { setOpen(false); }, [pathname]);

  return (
    <>
      <header className={`nav ${scrolled ? 'scrolled' : ''}`}>
        <div className="container nav-inner">
          <Link to="/" className="brand" aria-label="Rubra home">
            <img className="brand-icon" src="/assets/rubra-logo-white.png" alt="Rubra" />
          </Link>
          <nav className="nav-links">
            {links.map(l => (
              <NavLink key={l.to} to={l.to} end={l.to === '/'}>{l.label}</NavLink>
            ))}
          </nav>
          <div className="nav-cta">
            <button className="btn btn-primary" style={{ padding: '11px 22px', fontSize: 13 }} onClick={onStartProject}>
              Start a project
            </button>
            <button className="burger" aria-label="Menu" onClick={() => setOpen(o => !o)}>
              <span style={{ transform: open ? 'translateY(7px) rotate(45deg)' : '' }} />
              <span style={{ opacity: open ? 0 : 1 }} />
              <span style={{ transform: open ? 'translateY(-7px) rotate(-45deg)' : '' }} />
            </button>
          </div>
        </div>
      </header>
      {open && (
        <div className="mobile-menu">
          <div className="mobile-menu-rays" aria-hidden="true">
            <SideRays
              rayColor1="#ff2222"
              rayColor2="#ff8a8a"
              origin="top-right"
              speed={window.innerWidth < 768 ? 0.8 : 2.5}
              intensity={2}
              spread={2.6}
              density={window.innerWidth < 768 ? 7 : 12}
              followMouse={window.innerWidth >= 768}
              sharpness={0.8}
              dust={0.5}
              intro={window.innerWidth >= 768}
              ignoreReducedMotion
              maxDevicePixelRatio={window.innerWidth < 768 ? 1 : 2}
            />
          </div>
          {links.map(l => (
            <NavLink key={l.to} to={l.to} end={l.to === '/'} style={{ color: 'var(--ink)' }}>{l.label}</NavLink>
          ))}
          <button className="btn btn-red mt-6" onClick={() => { setOpen(false); onStartProject(); }}>Start a project</button>
        </div>
      )}
    </>
  );
}
