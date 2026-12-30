import { ArrowUpRight, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import PropertyCard from '../components/PropertyCard';
import { properties } from '../data/properties';
import { useFavorites } from '../context/FavoritesContext';
export default function Favorites() {
  const { favorites } = useFavorites(); const saved = properties.filter(p => favorites.includes(p.id));
  return <main className="page-main"><section className="page-banner compact-banner"><div className="container"><span className="eyebrow">YOUR PERSONAL COLLECTION</span><h1>Saved <em>spaces.</em></h1><p>The homes that caught your eye, all in one place.</p><div className="breadcrumbs">Home <span>/</span> Favorites</div></div></section><section className="container favorites-content"><div className="listing-toolbar"><div><span className="eyebrow">YOUR SHORTLIST</span><h2>Favourite properties <span>({saved.length})</span></h2></div><Link to="/properties" className="text-link">Explore more <ArrowUpRight size={16}/></Link></div>
    {saved.length ? <div className="property-grid">{saved.map(p => <PropertyCard key={p.id} property={p}/>)}</div> : <div className="empty-state"><span className="empty-icon"><Heart size={27}/></span><h3>Your shortlist starts here.</h3><p>Tap the heart on any property to save it here for later.</p><Link to="/properties" className="button button-gold">Explore properties <ArrowUpRight size={16}/></Link></div>}</section></main>;
}
