import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Building2, Heart, Menu, X } from 'lucide-react';
import { useFavorites } from '../context/FavoritesContext';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { favorites } = useFavorites();
  const close = () => setOpen(false);
  return <header className="site-header"><div className="container nav-wrap">
    <Link to="/" className="brand" onClick={close}><span className="brand-mark"><Building2 size={20}/></span><span>estate<span className="gold">hub.</span></span></Link>
    <button className="mobile-menu icon-button" aria-label="Toggle navigation" onClick={() => setOpen(v => !v)}>{open ? <X/> : <Menu/>}</button>
    <nav className={open ? 'nav-links is-open' : 'nav-links'}>
      <NavLink to="/" onClick={close}>Home</NavLink><NavLink to="/properties" onClick={close}>Properties</NavLink><NavLink to="/about" onClick={close}>About</NavLink><NavLink to="/contact" onClick={close}>Contact</NavLink>
      <Link to="/favorites" className="nav-favorites" onClick={close}><Heart size={17}/> Saved <span className="count-pill">{favorites.length}</span></Link>
    </nav>
    <Link className="button button-gold nav-cta" to="/properties">Explore homes <span>↗</span></Link>
  </div></header>;
}
