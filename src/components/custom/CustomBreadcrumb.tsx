import { Link } from "react-router"
import { Breadcrumb, BreadcrumbItem, BreadcrumbList, BreadcrumbSeparator } from "../ui/breadcrumb"
import { SlashIcon } from "lucide-react";

interface Breadcrumb {
    label: string;
    to: string;
}

interface Props {
    currentPage: string;
    breadcrumbs?: Breadcrumb[];
}

export const CustomBreadcrumb = ({ currentPage, breadcrumbs = [] }: Props) => {

    // const { pathname } = useLocation();

    return (
        <>
            <Breadcrumb className="my-5">
                <BreadcrumbList>
                    <BreadcrumbItem>
                        <Link to="/">Home</Link>
                    </BreadcrumbItem>
                    {
                        breadcrumbs.map((breadcrumb, index) => {
                            return (
                                <div className="flex items-center" key={index}>
                                    <BreadcrumbSeparator>
                                        <SlashIcon />
                                    </BreadcrumbSeparator>
                                    <BreadcrumbItem key={index}>
                                        <Link to={breadcrumb.to}>{breadcrumb.label}</Link>
                                    </BreadcrumbItem>
                                </div>
                            );
                        })
                    }
                    <BreadcrumbSeparator>
                        <SlashIcon />
                    </BreadcrumbSeparator>
                    <BreadcrumbItem >
                        {currentPage}
                    </BreadcrumbItem>

                </BreadcrumbList>
            </Breadcrumb>
        </>
    )
}
