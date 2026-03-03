import { createContext, useEffect, useState, type PropsWithChildren } from "react";
import type { Hero } from "../interfaces/hero.interface";
import * as z from "zod";

const HeroSchema = z.object({
    id: z.string(),
    name: z.string(),
    slug: z.string(),
    alias: z.string(),
    powers: z.array(z.string()),
    description: z.string(),
    strength: z.number(),
    intelligence: z.number(),
    speed: z.number(),
    durability: z.number(),
    team: z.string(),
    image: z.string(),
    firstAppearance: z.string(),
    status: z.string(),
    category: z.string(),
    universe: z.string(),
});

const FavoriteHeroContextSchema = z.array(HeroSchema);

interface FavoriteHeroContextProps {
    favorites: Hero[];
    favoriteCount: number;
    isFavorite: (hero: Hero) => boolean;
    toggleFavorite: (hero: Hero) => void;
}

export const FavoriteHeroContext = createContext<FavoriteHeroContextProps>({} as FavoriteHeroContextProps)

const getFavoritesFromLocalStorage = (): Hero[] => {
    const favorites = localStorage.getItem('favorites');
    if (!favorites) {
        return [];
    }
    const favoritesParsed = JSON.parse(favorites);
    const result = FavoriteHeroContextSchema.safeParse(favoritesParsed);
    if (result.error) {
        return []
    }
    return result.data;
}

export const FavoriteHeroProvider = ({ children }: PropsWithChildren) => {
    const [favorites, setFavorites] = useState<Hero[]>(getFavoritesFromLocalStorage());

    const isFavorite = (hero: Hero): boolean => {
        return favorites.some((heroItem) => heroItem.id === hero.id);
    }

    const toggleFavorite = (hero: Hero): void => {
        if (!isFavorite(hero)) {
            setFavorites([
                ...favorites,
                hero
            ])
        } else {
            setFavorites(
                favorites.filter(heroItem => heroItem.id !== hero.id)
            )
        }
    }

    useEffect(() => {
        localStorage.setItem('favorites', JSON.stringify(favorites));
    }, [favorites])

    return (
        <FavoriteHeroContext value={{
            favorites,
            favoriteCount: favorites.length,

            toggleFavorite,
            isFavorite,
        }}>
            {children}
        </FavoriteHeroContext >
    )
}
