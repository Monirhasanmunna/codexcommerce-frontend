
import ProductDetails from "@/components/Segments/ProductDetails/ProductDetails";
import {graphSqlSecret} from "@/helpers/env";
import {encrypt, formatAppSettings} from "@/helpers/helper";
import {getRuntimeBaseUrls} from "@/helpers/getRuntimeBaseUrls";
import {headers} from "next/headers";
import {redirect} from "next/navigation";



export const getProductDetails = async (productId, apiBase) => {
    let graph = `{*,category{title},brand{*},attributes{*},variations{sku,image,regular_price,size{name},color{name,color_code},attributeValues{*},stocks{*}},reviews.count,reviews.sum.rating,reviews{*,user{name}}}`

    try {

        const res = await fetch(`${apiBase}/product/${productId}?graph=${encrypt(graph, graphSqlSecret)}`, {next: { revalidate: 120 }});
        return res.json();

    }
    catch(error){
        console.log(error)
        return null;
    }
}

export const getRelatedProduct = async (productId, apiBase) => {
    const graph = "{name,slug,category{title},thumbnail,images,discount_type,discount,attributes{*},variations{image,regular_price,size{name},color{name,color_code},attributeValues{*},stocks{*}},reviews.count,reviews.sum.rating}"

    try {
        const res = await fetch(`${apiBase}/product/list?related_product_id=${productId}&page=1&length=20&graph=${encrypt(graph, graphSqlSecret)}`, {next: { revalidate: 120 }});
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

export async function generateMetadata({params}) {
    const {id} = params;
    const {apiBase, fileBase} = getRuntimeBaseUrls(headers)

    const productDetailsResponse = await getProductDetails(id, apiBase);
    const details = productDetailsResponse.data.product
    const title = details?.name ?? "Default Title"
    const description = details?.description ?? "Default Description"

    return {
        title,
        description
    }
}

export default async function ProductDetailsPage({params}) {
    const {id} = params;
    const {apiBase, fileBase} = getRuntimeBaseUrls(headers)

    const productDetailsResponse = await getProductDetails(id, apiBase);
    const appSettingData = await getAppSettings(apiBase);
    const relatedProductResponse = await getRelatedProduct(id, apiBase);

    const appSettings = appSettingData?.success ?
        formatAppSettings(
            appSettingData.data.appSetting,
            ['contact_info', 'social_links', 'review', 'product_details', 'product_card', 'sidebar', 'stock', 'facebook_pixel']
        )
        : null

    if(productDetailsResponse.data.product === null){
        return redirect('/not-found')
    }

    return appSettings && productDetailsResponse?.success && relatedProductResponse?.success ? (
            <div>
                <ProductDetails
                    className={`bg-[#F6F6F6] ${appSettings.sidebar.status === "active" ? "" : ""}`}
                    singleProduct={productDetailsResponse}
                    relatedProducts={relatedProductResponse}
                    appSettings={appSettings}
                />
            </div>
        )
        : <></>
}