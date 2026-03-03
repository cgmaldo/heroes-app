import { use, useMemo } from "react"
import { useSearchParams } from "react-router"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { HeroGrid } from "@/heroes/components/HeroGrid"
import { HeroStats } from "@/heroes/components/HeroStats"
import { CustomBreadcrumb } from "@/components/custom/CustomBreadcrumb"
import { CustomJumbotron } from "@/components/custom/CustomJumbotron"
import { CustomPagination } from "@/components/custom/CustomPagination"
import { useHeroSummary } from "@/heroes/hooks/useHeroSummary"
import { usePaginatedHero } from "@/heroes/hooks/usePaginatedHero"
import { FavoriteHeroContext } from "@/heroes/context/FavoriteHeroContext"

export const HomePage = () => {
    // const [activeTab, setActiveTab] = useState<'all' | 'favorites' | 'heroes' | 'villains'>('all');

    // const [searchParams, setSearchParams] = useSearchParams();
    // console.log(searchParams.get('page'));

    const [searchParams, setSearchParams] = useSearchParams();

    // 'all' | 'favorites' | 'heroes' | 'villains'
    const activeTab = searchParams.get('tab') ?? 'all';
    const page = searchParams.get('page') ?? '1';
    const limit = searchParams.get('limit') ?? '6';
    const category = searchParams.get('category') ?? 'all';

    const selectedTab = useMemo(() => {
        const validTabs = ['all', 'favorites', 'heroes', 'villains'];
        return (validTabs.includes(activeTab)) ? activeTab : 'all';
    }, [activeTab]);

    const { data: heroesResponse } = usePaginatedHero(+page, +limit, category);
    // const { data: heroesResponse } = useQuery({
    //     // queryKey: ['heroes', 'page', +page, 'limit', +limit],
    //     queryKey: ['heroes', { page, limit }],
    //     queryFn: () => getHeroesByPageAction(+page, +limit),
    //     staleTime: 1000 * 60 * 5,
    // });

    const { data: summary } = useHeroSummary();

    // const { data: summary } = useQuery({
    //     queryKey: ['summary-information'],
    //     queryFn: () => getSummaryAction(),
    //     staleTime: 1000 * 60 * 5,
    // });

    // useEffect(() => {
    //     // getHeroesByPage().then((heroes) => {
    //     //     console.log({ heroes });
    //     // });
    //     getHeroesByPage().then();
    // }, []);

    const { favoriteCount, favorites } = use(FavoriteHeroContext);

    return (
        <>
            {/* Header */}
            <CustomJumbotron title="Universo de SuperHeroes" description="Descubre, explora y administra héroes y villanos" />

            <CustomBreadcrumb currentPage="Super Héroes" />

            {/* Stats Dashboard */}
            <HeroStats />

            {/* Tabs */}
            <Tabs value={selectedTab} className="mb-8">
                <TabsList className="grid w-full grid-cols-4">
                    <TabsTrigger value="all" onClick={() => setSearchParams(
                        (prev) => {
                            // De esta forma recupera cualquier parámetro de la querystring
                            prev.set('tab', 'all');
                            prev.set('category', 'all');
                            prev.set('page', '1');
                            return prev;
                        }
                    )}>
                        All Characters ({summary?.totalHeroes})
                    </TabsTrigger>
                    {/* <TabsTrigger value="favorites" className="flex items-center gap-2" onClick={() => searchParams.set('tab', 'favorites')}> */}
                    <TabsTrigger value="favorites" className="flex items-center gap-2" onClick={() => setSearchParams(
                        (prev) => {
                            // De esta forma recupera cualquier parámetro de la querystring
                            prev.set('tab', 'favorites');
                            prev.set('category', 'favorites');
                            prev.set('page', '1');
                            return prev;
                        }
                    )}>
                        All Favorites ({favoriteCount})
                    </TabsTrigger>
                    <TabsTrigger value="heroes" onClick={() => setSearchParams(
                        (prev) => {
                            // De esta forma recupera cualquier parámetro de la querystring
                            prev.set('tab', 'heroes');
                            prev.set('category', 'hero');
                            prev.set('page', '1');
                            return prev;
                        }
                    )}>
                        All Heroes ({summary?.heroCount})
                    </TabsTrigger>
                    <TabsTrigger value="villains" onClick={() => setSearchParams(
                        (prev) => {
                            // De esta forma recupera cualquier parámetro de la querystring
                            prev.set('tab', 'villains');
                            prev.set('category', 'villain');
                            prev.set('page', '1');
                            return prev;
                        }
                    )}>
                        All Villains ({summary?.villainCount})
                    </TabsTrigger>
                </TabsList>
                {/* Show all characters */}
                <TabsContent value="all">
                    <h1>All characters</h1>
                    <HeroGrid heroes={heroesResponse?.heroes ?? []} />
                </TabsContent>
                <TabsContent value="favorites">
                    <h1>All favorites</h1>
                    {/* Show all favorites */}
                    <HeroGrid heroes={favorites} />
                </TabsContent>
                <TabsContent value="heroes">
                    <h1>All heroes</h1>
                    {/* Show all heroes */}
                    <HeroGrid heroes={heroesResponse?.heroes ?? []} />
                </TabsContent>
                <TabsContent value="villains">
                    <h1>All villains</h1>
                    {/* Show all villains */}
                    <HeroGrid heroes={heroesResponse?.heroes ?? []} />
                </TabsContent>

            </Tabs>

            {/* Pagination */}
            {
                (selectedTab !== 'favorites') &&
                <CustomPagination totalPages={heroesResponse?.pages ?? 1} />
            }
        </>
    )
}
