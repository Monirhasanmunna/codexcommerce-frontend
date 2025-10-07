import Shop from "@/components/Segments/Shop/Shop2";
import {getRuntimeBaseUrls} from "@/helpers/getRuntimeBaseUrls";
import {headers} from "next/headers";
import {graphSqlSecret} from "@/helpers/env";
import {encrypt, formatAppSettings} from "@/helpers/helper";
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
        title: appSettings?.seo.shop_page?.meta_title ?? 'Default Title',
        description: appSettings?.seo.shop_page?.meta_description ?? '',
        appSettings, // ← we'll reuse it below
        fileBase,
    };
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

export default async function ShopPage({searchParams}) {
    const {apiBase, fileBase} = getRuntimeBaseUrls(headers)
    const appSettingData = await getAppSettings(apiBase);

    let appSettings = null

    if(appSettingData?.success){
        appSettings = formatAppSettings(appSettingData.data.appSetting, ['review', 'product_card', 'sidebar', 'shop_page'])
    }

    return (
        <div>
            <Shop className="container py-[20px] md:py-[40px]" searchParams={searchParams} appSettings={appSettings}/>
        </div>
    );
}