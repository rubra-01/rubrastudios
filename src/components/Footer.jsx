import { Link, useLocation } from 'react-router-dom';
import GradientASCII from './GradientASCII.jsx';
import './GradientASCII.css';
import { SERVICES } from '../lib/data.js';

export default function Footer() {
  const { pathname } = useLocation();
  return (
    <footer className="footer">
      {pathname !== '/worklink' && (
      <div style={{ height: 340, position: 'relative' }}>
        <GradientASCII
          colors={['#7f1d1d', '#dc2626', '#f87171', '#fecaca']}
          shape="rise"
          characters=" =+xX0S8#@"
          cellSize={22}
          density={0.8}
          lightMode={false}
        />
      </div>
      )}
      <div className="container footer-top">
        <div>
          <div className="brand" style={{ marginBottom: 16 }}>
            <img src="/assets/rubra-logo-white.png" alt="Rubra Studios" style={{ height: 42 }} />
          </div>
          <p style={{ color: 'rgba(255,255,255,.6)', fontSize: 14, maxWidth: '34ch' }}>
            A creative studio building brands, websites and films people remember.
          </p>
        </div>
        <div>
          <h5>Studio</h5>
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/work">Work</Link>
          <Link to="/work-with-us">Careers</Link>
          <Link to="/contact">Contact</Link>
        </div>
        <div>
          <h5>Services</h5>
          {SERVICES.slice(0, 5).map(s => (
            <Link key={s.id} to={`/services#${s.id}`}>{s.title}</Link>
          ))}
        </div>
        <div>
          <h5>Elsewhere</h5>
          <a href="https://redflix.rubrastudios.site" target="_blank" rel="noreferrer">Redflix</a>
          <Link to="/worklink">WorkLink</Link>
          <a href="https://areebaltaf.online" target="_blank" rel="noreferrer">Areeb Altaf Dar</a>
          <a href="mailto:contact@rubrastudios.site">contact@rubrastudios.site</a>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} Rubra Studios. All rights reserved.</span>
        <span>Remote-first · working worldwide</span>
      </div>
    </footer>
  );
}
