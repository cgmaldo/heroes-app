import { heroApi } from "../api/hero.api";
import type { HeroesResponse } from "../interfaces/get-herores.response.ts";

const BASE_URL_IMAGES = import.meta.env.VITE_API_URL;

export const getHeroesByPageAction = async (page: number = 1, limit: number = 6, category: string = 'all'): Promise<HeroesResponse> => {

    if (isNaN(page)) {
        page = 1;
    }

    if (isNaN(limit)) {
        limit = 6;
    }

    const validTabs = ['all', 'favorites', 'hero', 'villain'];
    if (!validTabs.includes(category.toLowerCase())) {
        category = 'all'
    }

    // const response = await heroApi.get<HeroesResponse>('/');
    const { data } = await heroApi.get<HeroesResponse>('/', {
        params: {
            limit,
            offset: (page - 1) * limit,
            category
        }
    });

    /*
    Las imagenes las proporciona el backend indicando sólo el nombre del archivo. 
    Por ello hacemos en la respuesta una transdformación de la url de la imagen basada en el ruta del backend 
    pr: http://localhost:3000/images/3.jpeg, 
    */
    const heroes = data.heroes.map((hero) => {
        return { ...hero, image: `${BASE_URL_IMAGES}/images/${hero.image}` }
    });

    return {
        ...data,
        heroes
    };
}