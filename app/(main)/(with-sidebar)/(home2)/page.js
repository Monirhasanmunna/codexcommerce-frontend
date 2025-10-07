import CategorySection from "@/components/Segments/Home2/Categories/CategorySection";
import InfinityScrollCategory from "@/components/Segments/Home2/InfinityScrollCategory/InfinityScrollCategory";
import Banner2 from "@/components/Segments/Home2/Hero/Banner2";
import {graphSqlSecret} from "@/helpers/env";
import {encrypt, formatAppSettings} from "@/helpers/helper";
import {getRuntimeBaseUrls} from "@/helpers/getRuntimeBaseUrls";
import {headers} from "next/headers";
import BestSellingProducts from "@/components/Segments/Home2/BestSellingProducts/BestSellingProducts";
import NewArrivalProducts from "@/components/Segments/Home2/NewArrivalProducts/NewArrivalProducts";
import HotProducts from "@/components/Segments/Home2/HotProducts/HotProducts";
import AllProducts from "@/components/Segments/Home2/AllProducts/AllProducts";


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
        title: appSettings?.seo.home_page?.meta_title ?? 'Default Title',
        description: appSettings?.seo.home_page?.meta_description ?? '',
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

const getSliders = async (apiBase) => {
    try {
        const graph = '{image,small_image,title,link}'
        const res = await fetch(`${apiBase}/slider/list?page=1&length=100&graph=${encrypt(graph, graphSqlSecret)}`);
        return res.json();
    }
    catch(error){
        console.log(error)
        return null;
    }
}

export const getCategoryList = async (apiBase) => {
    try {
        const res = await fetch(`${apiBase}/category/list?page=1&length=250&graph={*,products(status=active).count}`, {next: { revalidate: 300 }});
        return res.json();
    }
    catch(error){
        console.log(error)
        return null;
    }
}

export default async function Home() {

    const {apiBase, fileBase} = getRuntimeBaseUrls(headers)

    const appSettingData = await getAppSettings(apiBase);
    const categoryListResponse = await getCategoryList(apiBase)
    const sliders = await getSliders(apiBase);



    let appSettings = null

    if(appSettingData?.success){

        appSettings = formatAppSettings(appSettingData.data.appSetting, ['review', 'product_card','topbar','midbar','footer','menubar', 'sidebar', 'slider', 'home_page', 'stock'])

    }

    return appSettings && sliders ? (
            <main>
                {appSettings?.home_page?.slider?.status === "active" ?
                    <Banner2
                        className={`${appSettings.sidebar.status === "active" ? `w-full pt-5 overflow-x-hidden` : "w-full overflow-x-hidden"}`}
                        sliders={sliders.data.sliders}
                        appSettings={appSettings}
                        src={`${fileBase.replace(/\/$/, "")}/${sliders?.data?.sliders?.[0]?.image}`}
                        smallSrc={`${fileBase.replace(/\/$/, "")}/${sliders?.data?.sliders?.[0]?.small_image}`}
                    />
                    :<></>
                }

                {appSettings?.home_page?.categories?.status === "active" ?
                    <CategorySection
                        className="container mx-auto"
                        categoryListResponse={categoryListResponse}
                        filebase={`${fileBase.replace(/\/$/, "")}`}
                    />
                    :<></>
                }
                {appSettings?.home_page?.best_selling_product?.status === "active" ?
                    <BestSellingProducts appSettings={appSettings}/>
                    :<></>
                }
                {appSettings?.home_page?.new_arrival_products?.status === "active" ?
                    <NewArrivalProducts appSettings={appSettings} />
                    :<></>
                }
                {appSettings?.home_page?.hot_product?.status === "active" ?
                    <HotProducts appSettings={appSettings}/>
                    :<></>
                }
                {appSettings?.home_page?.category_wise_product?.status === "active" ?
                    <InfinityScrollCategory
                        className="container"
                        appSettings={appSettings}
                        categoryListResponse={categoryListResponse}
                    />
                    :<></>
                }

                {appSettings?.home_page?.all_product?.status === "active" ?
                    <AllProducts appSettings={appSettings}/>
                    :<></>
                }

                {/*<DeliveryFeature className="hidden container mx-auto"/>*/}
            </main>
        )
        : <></>
}
