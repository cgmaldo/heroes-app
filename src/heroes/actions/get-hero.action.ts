import { heroApi } from "../api/hero.api";
import type { Hero } from "../interfaces/hero.interface";

const BASE_URL_IMAGES = import.meta.env.VITE_API_URL;

export const getHeroAction = async (idSlug: string): Promise<Hero> => {
    const { data } = await heroApi.get<Hero>(`/${idSlug}`);
    return {
        ...data,
        image: `${BASE_URL_IMAGES}/images/${data.image}`,
    }
}
