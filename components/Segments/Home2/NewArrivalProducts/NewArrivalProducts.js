import React from 'react';
import {encrypt} from "@/helpers/helper";
import {graphSqlSecret} from "@/helpers/env";
import {getRuntimeBaseUrls} from "@/helpers/getRuntimeBaseUrls";
import {headers} from "next/headers";
import {getBestSellingProducts} from "@/components/Segments/Home2/BestSellingProducts/BestSellingProducts";
import NewArrivalProductSlider from "@/components/Segments/Home2/NewArrivalProducts/NewArrivalProductSlider";

export const getNewArrivalProducts = async (apiBase) => {
    try {
        let graph = "{name,slug,category{title},thumbnail,images,discount_type,discount,attributes{*},variations{regular_price,image,size{name},color{name,color_code},attributeValues{*},stocks{*}},reviews.count,reviews.sum.rating}"
        const res = await fetch(`${apiBase}/product/list?page=1&length=30&order_by=created_at,desc&graph=${encrypt(graph, graphSqlSecret)}`, {next: { revalidate: 120 }});
        return res.json();
    }
    catch(error){
        console.log(error)
        return null;
    }
}

const NewArrivalProducts = async ({appSettings}) => {
    const {apiBase, fileBase} = getRuntimeBaseUrls(headers)
    const newArrivalProducts = await getNewArrivalProducts(apiBase)
    return (
        <section>
            <NewArrivalProductSlider
                className="container"
                newArrivalProducts={newArrivalProducts}
                appSettings={appSettings}
                fileBase={fileBase}
            />
        </section>
    );
};

export default NewArrivalProducts;