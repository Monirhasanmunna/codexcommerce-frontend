import Categories from "@/components/Segments/Categories/Categories";
import { graphSqlSecret} from "@/helpers/env";
import {encrypt, formatAppSettings} from "@/helpers/helper";
import { redirect } from "next/navigation";
import Banner2 from "@/components/Segments/Home2/Hero/Banner2";
import {getRuntimeBaseUrls} from "@/helpers/getRuntimeBaseUrls";
import {headers} from "next/headers";
import SidebarDefaultMenu from "@/components/Segments/Sidebar/SidebarDefaultMenu/SidebarDefaultMenu";
import SidebarCategories from "@/components/Segments/Sidebar/SidebarCategories/SidebarCategories";
import CategorySection from "@/components/Segments/Home2/Categories/CategorySection";
import InfinityScrollCategory from "@/components/Segments/Home2/InfinityScrollCategory/InfinityScrollCategory";
import Footer1 from "@/components/Segments/Common/Footer/Footer1";
import SidebarCategoryDrawerBtn from "@/components/Segments/Sidebar/SidebarCategoryDrawer/SidebarCategoryDrawerBtn";
import DefaultMenuDropdown from "@/components/Segments/Sidebar/SidebarDefaultMenu/DefaultMenuDropdown";


export const getChildCategory = async (categoryId, apiBase) => {

    let graph = `{*,children(status=active){*,products(status=active){*,variations{*}},children.count},banners{*}}`

    try {

        const res = await fetch(`${apiBase}/category/${categoryId}?graph=${encrypt(graph, graphSqlSecret)}`, {next: { revalidate: 300 }});
        return res.json();

    }
    catch(error){
        console.log(error)

        return null;
    }
}

const topDiscountProductsUnderChild = async (categoryId, apiBase) => {
    try {
        const graph = "{name,thumbnail,images,discount_type,discount,attributes{*},variations{image,regular_price,size{name},color{name,color_code},attributeValues{*}},reviews.count,reviews.sum.rating}"
        const res = await fetch(`${apiBase}/product/top-discount?page=1&length=25&category_id=${categoryId}&graph=${encrypt(graph, graphSqlSecret)}`);
        return res.json();
    }
    catch(error){
        console.log(error)
        return null;
    }
}



const getSliders = async (apiBase) => {
    try {
        const graph = '{*}'
        const res = await fetch(`${apiBase}/slider/list?page=1&length=100&graph=${encrypt(graph, graphSqlSecret)}`);
        return res.json();
    }
    catch(error){
        console.log(error)
        return null;
    }
}

const getAppSettings = async (apiBase) => {
    try {
        const res = await fetch(`${apiBase}/app-setting/list?page=1&length=250`, {next: { revalidate: 200 }});
        return res.json();
    }
    catch(error){
        console.log(error)
        return null;
    }
}


export default async function CategoriesPage({params}) {
    const {id} = params;
    const {apiBase, fileBase} = getRuntimeBaseUrls(headers)
    const childCategoryResponse = await getChildCategory(id, apiBase)
    const topDiscountProductList = await topDiscountProductsUnderChild(id, apiBase)
    const sliders = await getSliders(apiBase);
    const appSettingData = await getAppSettings(apiBase);

    let appSettings = null

    if(appSettingData?.success){

        appSettings = formatAppSettings(appSettingData.data.appSetting, ['review', 'product_card', 'sidebar', 'slider', 'stock'])

    }

    const categoryChildren = childCategoryResponse?.data?.category?.children;
    if (!categoryChildren || categoryChildren.length === 0) {
        redirect(`/shop?categoryId=${encodeURIComponent(id)}`);
    }

    if (!childCategoryResponse?.data?.category) {
        redirect('/shop');
    }

    return !childCategoryResponse?.data?.category ?
        (<></>)
        :(
            <>
                <Banner2
                    className={`${appSettings.sidebar.status === "active" ? "w-full lg:container lg:mx-auto pt-5 overflow-x-hidden" : "w-full overflow-x-hidden"}`}
                    sliders={childCategoryResponse.data.category.banners}
                    src={`${fileBase.replace(/\/$/, "")}/${sliders?.data?.sliders?.[0]?.image}`}
                    smallSrc={`${fileBase.replace(/\/$/, "")}/${sliders?.data?.sliders?.[0]?.small_image}`}
                    appSettings={appSettings}
                />
                <Categories
                    className="container mx-auto"
                    categories={childCategoryResponse.data.category.children}
                    categoryLayout={"sliders"}
                    appSettings={appSettings}
                    topDiscountProductList={topDiscountProductList}
                />
            </>
        );
}