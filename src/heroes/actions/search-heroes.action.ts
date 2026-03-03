import { heroApi } from "../api/hero.api";
import type { Hero } from "../interfaces/hero.interface";

const BASE_URL_IMAGES = import.meta.env.VITE_API_URL;

export interface OptionsProps {
    name?: string;
    team?: string;
    category?: string;
    universe?: string;
    status?: string;
    strength?: string;
}

export const searchHeroesAction = async (
    {
        name = '',
        team = '',
        category = '',
        universe = '',
        status = '',
        strength = '',
    }: OptionsProps): Promise<Hero[]> => {

    if (!name && !team && !category && !universe && !status && !strength) {
        return [];
    }

    const { data } = await heroApi.get<Hero[]>('/search', {
        params: {
            name,
            team,
            category,
            universe,
            status,
            strength
        }
    });

    if (!data) return []

    return data.map((hero) => {
        return { ...hero, image: `${BASE_URL_IMAGES}/images/${hero.image}` }
    });
}