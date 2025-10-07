import { getRuntimeBaseUrls } from "@/helpers/getRuntimeBaseUrls";
import { headers } from "next/headers";
import {encrypt} from "@/helpers/helper";
import {graphSqlSecret} from "@/helpers/env";

export const getProducts = async (apiBase) => {
    const graph = "{name,slug,category{title},thumbnail,images,discount_type,discount,attributes{*},variations{image,regular_price,size{name},color{name,color_code},attributeValues{*},stocks{*}},reviews.count,reviews.sum.rating}"
    try {
        const res = await fetch(`${apiBase}/product/list?page=1&length=500&graph=${encrypt(graph, graphSqlSecret)}`, {next: { revalidate: 120 }});
        return res.json();
    }
    catch(error){
        console.log(error)
        return null;
    }
}

export default async function sitemap() {
    const { siteUrl, apiBase } = getRuntimeBaseUrls(headers);
    const productListData = await getProducts(apiBase);
    const product = productListData.data.products.map(product => ({
        url: `${siteUrl}/product/${product.slug}`,
        lastModified: new Date(),
        changeFrequency: "daily",
        priority: 0.8,
    }))
        return [
            {
                url: `${siteUrl}`,
                lastModified: new Date(),
                changeFrequency: "weekly",
                priority: 1,
            },
            {
                url: `${siteUrl}/categories`,
                lastModified: new Date(),
                changeFrequency: "monthly",
                priority: 0.8,
            },
            {
                url: `${siteUrl}/shop`,
                lastModified: new Date(),
                changeFrequency: "weekly",
                priority: 0.8,
            },
            ...product,
        ];

}