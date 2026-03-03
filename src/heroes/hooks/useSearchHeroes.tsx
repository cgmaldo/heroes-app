import { useQuery } from "@tanstack/react-query";
import { searchHeroesAction, type OptionsProps } from "../actions/search-heroes.action";

export const useSearchHero = (
    {
        name = '',
        team = '',
        category = '',
        universe = '',
        status = '',
        strength = '',
    }: OptionsProps) => {
    return useQuery({
        queryKey: ['search-heroes', { name, team, category, universe, status, strength }],
        queryFn: () => searchHeroesAction(
            {
                name,
                team,
                category,
                universe,
                status,
                strength
            }
        ),
        staleTime: 1000 * 60 * 5,
    });
}