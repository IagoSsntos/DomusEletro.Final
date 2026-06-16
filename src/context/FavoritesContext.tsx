import { createContext, useContext, useState, useEffect, type ReactNode } from "react";
import type { Produtos } from "../types/Produtos";

interface FavoritesContextType {
  favorites: Produtos[];
  toggleFavorite: (produto: Produtos) => void;
  isFavorite: (id: string) => boolean;
}

const FavoritesContext = createContext<FavoritesContextType | undefined>(undefined);

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const [favorites, setFavorites] = useState<Produtos[]>(() => {
    const saved = localStorage.getItem("domus_favorites");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("domus_favorites", JSON.stringify(favorites));
  }, [favorites]);

  const toggleFavorite = (produto: Produtos) => {
    if (!produto.id) return;
    setFavorites((prev) => {
      const existing = prev.some((item) => item.id === produto.id);
      if (existing) {
        return prev.filter((item) => item.id !== produto.id);
      }
      return [...prev, produto];
    });
  };

  const isFavorite = (id: string) => {
    return favorites.some((item) => item.id === id);
  };

  return (
    <FavoritesContext.Provider value={{ favorites, toggleFavorite, isFavorite }}>
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error("useFavorites deve ser usado dentro de um FavoritesProvider");
  }
  return context;
}
