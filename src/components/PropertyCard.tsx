import { ArrowUpRight, Bath, BedDouble, Heart, MapPin, Ruler } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Property } from '../types/property';
import { useFavorites } from '../context/FavoritesContext';

const money = (price: number, type: Property['listingType']) => `${price.toLocaleString('en-US')} EGP${type === 'Rent' ? ' / month' : ''}`;
export default function PropertyCard({ property }: { property: Property }) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const saved = isFavorite(property.id);
  return <article className="property-card">
    <div className="property-image-wrap"><Link to={`/properties/${property.id}`} aria-label={`View ${property.title}`}><img className="property-image" src={property.images[0]} alt={property.title} loading="lazy"/></Link>
      <span className={`listing-badge ${property.listingType === 'Rent' ? 'rent' : ''}`}>For {property.listingType}</span>
      <button className={`favorite-button ${saved ? 'active' : ''}`} onClick={() => toggleFavorite(property.id)} aria-label={saved ? 'Remove from favorites' : 'Add to favorites'}><Heart size={18} fill={saved ? 'currentColor' : 'none'}/></button>
    </div>
    <div className="property-card-body"><div className="property-location"><MapPin size={14}/>{property.location}, {property.city}</div>
      <Link to={`/properties/${property.id}`} className="property-title">{property.title}</Link>
      <div className="property-card-bottom"><strong>{money(property.price, property.listingType)}</strong><Link to={`/properties/${property.id}`} className="round-link" aria-label="View property"><ArrowUpRight size={17}/></Link></div>
      <div className="property-meta"><span><BedDouble size={15}/>{property.bedrooms} beds</span><span><Bath size={15}/>{property.bathrooms} baths</span><span><Ruler size={15}/>{property.area} m²</span></div>
    </div>
  </article>;
}
