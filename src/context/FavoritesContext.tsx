import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

interface FavoritesContextValue { favorites: number[]; toggleFavorite: (id: number) => void; isFavorite: (id: number) => boolean }
const FavoritesContext = createContext<FavoritesContextValue | undefined>(undefined);
const STORAGE_KEY = 'estatehub-favorites';

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const [favorites, setFavorites] = useState<number[]>(() => {
    try { const saved = localStorage.getItem(STORAGE_KEY); return saved ? JSON.parse(saved) as number[] : []; }
    catch { return []; }
  });
  useEffect(() => { localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites)); }, [favorites]);
  const value = useMemo(() => ({
    favorites,
    toggleFavorite: (id: number) => setFavorites(current => current.includes(id) ? current.filter(item => item !== id) : [...current, id]),
    isFavorite: (id: number) => favorites.includes(id)
  }), [favorites]);
  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>;
}
export function useFavorites() {
  const context = useContext(FavoritesContext);
  if (!context) throw new Error('useFavorites must be used inside FavoritesProvider');
  return context;
}
