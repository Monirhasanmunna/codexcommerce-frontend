import React from 'react';
import {encrypt} from "@/helpers/helper";
import {graphSqlSecret} from "@/helpers/env";
import {getRuntimeBaseUrls} from "@/helpers/getRuntimeBaseUrls";
import {headers} from "next/headers";
import HotProductSlider from "@/components/Segments/Home2/HotProducts/HotProductsSlider";

export const getHotProducts = async (apiBase) => {
    try {
        let graph = "{name,slug,category{title},thumbnail,images,discount_type,discount,attributes{*},variations{regular_price,image,size{name},color{name,color_code},attributeValues{*},stocks{*}},reviews.count,reviews.sum.rating}"
        const res = await fetch(`${apiBase}/product/list?page=1&length=30&is_hot_product=1&graph=${encrypt(graph, graphSqlSecret)}`, {next: { revalidate: 120 }});
        return res.json();
    }
    catch(error){
        console.log(error)
        return null;
    }
}

const HotProducts = async ({appSettings}) => {
    const {apiBase, fileBase} = getRuntimeBaseUrls(headers)
    const hotProducts = await getHotProducts(apiBase)
    return (
        <section>
            <HotProductSlider
                className="container"
                hotProducts={hotProducts}
                appSettings={appSettings}
                fileBase={fileBase}
            />
        </section>
    );
};

export default HotProducts;
