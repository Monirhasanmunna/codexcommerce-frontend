import Categories from "@/components/Segments/Categories/Categories";
import {graphSqlSecret} from "@/helpers/env";
import {encrypt, formatAppSettings} from "@/helpers/helper";
import Banner2 from "@/components/Segments/Home2/Hero/Banner2";
import {getRuntimeBaseUrls} from "@/helpers/getRuntimeBaseUrls";
import {headers} from "next/headers";
import SidebarDefaultMenu from "@/components/Segments/Sidebar/SidebarDefaultMenu/SidebarDefaultMenu";
import Footer1 from "@/components/Segments/Common/Footer/Footer1";
import SidebarCategories from "@/components/Segments/Sidebar/SidebarCategories/SidebarCategories";
import SidebarCategoryDrawerBtn from "@/components/Segments/Sidebar/SidebarCategoryDrawer/SidebarCategoryDrawerBtn";
import DefaultMenuDropdown from "@/components/Segments/Sidebar/SidebarDefaultMenu/DefaultMenuDropdown";


export async function generateMetadata() {

    const { apiBase, fileBase } = getRuntimeBaseUrls(headers);

    const res = await fetch(`${apiBase}/app-setting/list?page=1&length=250`, {
        next: { revalidate: 200 },
    });

    const appSettingData = await res.json();
    const appSettings = appSettingData?.success
        ? formatAppSettings(appSettingData.data.appSetting, [
            'seo'
        ])
        : null;

    return {
        title: appSettings?.seo.category_page?.meta_title ?? 'Default Title',
        description: appSettings?.seo.category_page?.meta_description ?? '',
        appSettings, // ← we'll reuse it below
        fileBase,
    };
}


export const getCategoryList = async (apiBase) => {
    let graph = `{*,children{title,children.count},children.count}`
    try {
        const res = await fetch(`${apiBase}/category/list?page=1&length=100&graph=${encrypt(graph, graphSqlSecret)}`, {next: { revalidate: 300 }});
        return res.json();
    }
    catch(error){
        console.log(error)
        return null;
    }
}

const getSliders = async (apiBase) => {
    try {
        const res = await fetch(`${apiBase}/category/list?page=1&length=250&graph={*,products(status=active).count}`, {next: { revalidate: 300 }});
        return res.json();
    }
    catch(error){
        console.log(error)
        return null;
    }
}

const topDiscountProducts = async (apiBase) => {
    try {
        const graph = "{name,thumbnail,images,discount_type,discount,attributes{*},variations{image,regular_price,size{name},color{name,color_code},attributeValues{*},stocks{*}},reviews.count,reviews.sum.rating}"
        const res = await fetch(`${apiBase}/product/top-discount?page=1&length=25&graph=${encrypt(graph, graphSqlSecret)}`);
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


export default async function CategoriesPage() {

    const {apiBase, fileBase} = getRuntimeBaseUrls(headers)

    const categoryListResponse = await getCategoryList(apiBase)
    const sliders = await getSliders(apiBase);
    const topDiscountProductList = await topDiscountProducts(apiBase);
    const appSettingData = await getAppSettings(apiBase);

    let appSettings = null
    if(appSettingData?.success){

        appSettings = formatAppSettings(appSettingData.data.appSetting, ['review', 'product_card', 'sidebar', 'slider', 'stock'])

    }


    return (

        <>
            {/*<ServerBanner className="w-full overflow-x-hidden" sliders={sliders?.data?.sliders}/>*/}
            <Categories
                className="container mx-auto my-[20px]"
                categories={categoryListResponse?.data?.categories}
                appSettings={appSettings}
                categoryLayout={"normal"}
                topDiscountProductList={topDiscountProductList}
            />
        </>

    );
}