import { useMemo, useState } from 'react';
import { Search, SlidersHorizontal, X, House } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import PropertyCard from '../components/PropertyCard';
import { properties } from '../data/properties';
import type { ListingType, PropertyType } from '../types/property';

export default function Properties() {
  const [params, setParams] = useSearchParams();
  const [query, setQuery] = useState(params.get('q') ?? '');
  const [listing, setListing] = useState<'All' | ListingType>((params.get('listing') as ListingType) || 'All');
  const [type, setType] = useState<'All' | PropertyType>((params.get('type') as PropertyType) || 'All');
  const [maxPrice, setMaxPrice] = useState('');
  const [sort, setSort] = useState('featured');
  const [filtersOpen, setFiltersOpen] = useState(false);
  const filtered = useMemo(() => {
    const term = query.toLowerCase().trim();
    const result = properties.filter(p => (!term || `${p.title} ${p.location} ${p.city} ${p.propertyType}`.toLowerCase().includes(term)) && (listing === 'All' || p.listingType === listing) && (type === 'All' || p.propertyType === type) && (!maxPrice || p.price <= Number(maxPrice)));
    if (sort === 'low') result.sort((a,b) => a.price-b.price); if (sort === 'high') result.sort((a,b) => b.price-a.price); if (sort === 'area') result.sort((a,b) => b.area-a.area); if (sort === 'featured') result.sort((a,b) => Number(b.featured)-Number(a.featured));
    return result;
  }, [query, listing, type, maxPrice, sort]);
  const clear = () => { setQuery(''); setListing('All'); setType('All'); setMaxPrice(''); setSort('featured'); setParams({}); };
  return <main className="page-main"><section className="page-banner"><div className="container"><span className="eyebrow">THE COLLECTION</span><h1>Find your <em>place.</em></h1><p>Explore a considered collection of homes in the places you love.</p><div className="breadcrumbs">Home <span>/</span> Properties</div></div></section>
    <section className="container listing-layout"><aside className={`filter-panel ${filtersOpen ? 'filters-open' : ''}`}><div className="filter-heading"><h3><SlidersHorizontal size={17}/> Refine search</h3><button className="clear-button" onClick={clear}>Clear all</button><button className="filter-close" onClick={() => setFiltersOpen(false)} aria-label="Close filters"><X/></button></div>
      <label className="filter-label">Search keyword<div className="input-with-icon"><Search size={16}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Area, title, city..."/></div></label>
      <div className="filter-group"><span className="filter-label">Listing type</span><div className="segmented"><button className={listing === 'All' ? 'selected' : ''} onClick={() => setListing('All')}>All</button><button className={listing === 'Sale' ? 'selected' : ''} onClick={() => setListing('Sale')}>Buy</button><button className={listing === 'Rent' ? 'selected' : ''} onClick={() => setListing('Rent')}>Rent</button></div></div>
      <label className="filter-label">Property type<select value={type} onChange={e => setType(e.target.value as 'All' | PropertyType)}><option value="All">All property types</option><option>Apartment</option><option>Villa</option><option>Townhouse</option><option>Penthouse</option><option>Studio</option></select></label>
      <label className="filter-label">Maximum price (EGP)<input type="number" min="0" value={maxPrice} onChange={e => setMaxPrice(e.target.value)} placeholder="No maximum"/></label>
      <div className="filter-footnote">Showing homes from our curated demo collection.</div>
    </aside>
    <div className="listing-content"><div className="listing-toolbar"><div><span className="eyebrow">EXPLORE HOMES</span><h2>Available properties <span>({filtered.length})</span></h2></div><div className="toolbar-actions"><button className="filter-toggle" onClick={() => setFiltersOpen(true)}><SlidersHorizontal size={16}/> Filters</button><label className="sort-select">Sort by <select value={sort} onChange={e => setSort(e.target.value)}><option value="featured">Featured</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option><option value="area">Largest area</option></select></label></div></div>
      {filtered.length ? <div className="property-grid">{filtered.map(p => <PropertyCard key={p.id} property={p}/>)}</div> : <div className="empty-state"><span className="empty-icon"><House size={27}/></span><h3>No properties found</h3><p>Try changing your search or clearing some filters.</p><button className="button button-gold" onClick={clear}>Clear filters</button></div>}
    </div></section>{filtersOpen && <button className="filter-backdrop" aria-label="Close filters" onClick={() => setFiltersOpen(false)}/>}</main>;
}
