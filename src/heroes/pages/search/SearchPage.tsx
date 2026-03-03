import { useSearchParams } from "react-router";

import { useSearchHero } from "@/heroes/hooks/useSearchHeroes";
import { SearchControls } from "./ui/SearchControls";
import { HeroGrid } from "@/heroes/components/HeroGrid";
import { CustomBreadcrumb } from "@/components/custom/CustomBreadcrumb";
import { CustomJumbotron } from "@/components/custom/CustomJumbotron";
import { HeroStats } from "@/heroes/components/HeroStats";

export const SearchPage = () => {

    const [searchParams] = useSearchParams();
    const termSearchName = searchParams.get('name') ?? '';
    const strength = searchParams.get('strength') ?? 0;

    const { data: heroesResponse } = useSearchHero({ name: termSearchName, strength: strength.toString() });

    return (
        <>
            <CustomJumbotron title="Búsqueda de SuperHeroes" description="Descubre, explora y administra héroes y villanos" />

            <CustomBreadcrumb currentPage="Búsqueda de Super Héroes" breadcrumbs={
                [
                    // {
                    //     to: '/',
                    //     label: 'Search1'
                    // },
                    // {
                    //     to: '/',
                    //     label: 'Search2'
                    // },
                    // {
                    //     to: '/',
                    //     label: 'Search3'
                    // }
                ]}
            />

            {/* Stats Dashboard */}
            <HeroStats />

            {/* Filter and Search */}
            <SearchControls />

            <HeroGrid heroes={heroesResponse ?? []} />

        </>
    )
}

export default SearchPage;