export type ListingType = 'Sale' | 'Rent';
export type PropertyType = 'Apartment' | 'Villa' | 'Townhouse' | 'Penthouse' | 'Studio';

export interface Property {
  id: number;
  title: string;
  description: string;
  price: number;
  location: string;
  city: string;
  propertyType: PropertyType;
  listingType: ListingType;
  bedrooms: number;
  bathrooms: number;
  area: number;
  images: string[];
  featured: boolean;
  yearBuilt: number;
  amenities: string[];
}
