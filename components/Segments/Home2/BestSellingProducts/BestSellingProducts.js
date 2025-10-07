import React from 'react';
import {encrypt} from "@/helpers/helper";
import {graphSqlSecret} from "@/helpers/env";
import {getRuntimeBaseUrls} from "@/helpers/getRuntimeBaseUrls";
import {headers} from "next/headers";
import BestSellingProductSlider from "@/components/Segments/Home2/BestSellingProducts/BestSellingProductSlider";

export const getBestSellingProducts = async (apiBase) => {
    try {
        let graph = "{name,slug,category{title},thumbnail,images,discount_type,discount,attributes{*},variations{regular_price,image,size{name},color{name,color_code},attributeValues{*},stocks{*}},reviews.count,reviews.sum.rating}"
        const res = await fetch(`${apiBase}/product/list?page=1&length=30&order_by=sale_count,desc&graph=${encrypt(graph, graphSqlSecret)}`, {next: { revalidate: 120 }});
        return res.json();
    }
    catch(error){
        console.log(error)
        return null;
    }
}

const BestSellingProducts = async ({appSettings}) => {
    const {apiBase, fileBase} = getRuntimeBaseUrls(headers)
    const bestSellingProducts = await getBestSellingProducts(apiBase)
    return (
        <section>
            <BestSellingProductSlider
                className="container"
                bestSellingProducts={bestSellingProducts}
                appSettings={appSettings}
                fileBase={fileBase}
            />
        </section>
    );
};

export default BestSellingProducts;
