import {graphSqlSecret } from "@/helpers/env";
import {encrypt} from "@/helpers/helper";
import {handleError, removeCacheData, request} from "@/services/root/api_service";
import {getRuntimeBaseUrls} from "@/helpers/getRuntimeBaseUrls";

const {apiBase, fileBase} = getRuntimeBaseUrls()

export const productApiService = {
    getList: async (callback, pagination) => {
        const graph = "{name,slug,category{title},thumbnail,images,discount_type,discount,attributes{*},variations{image,regular_price,size{name},color{name,color_code},attributeValues{*},stocks{*}},reviews.count,reviews.sum.rating}"
        const queries = [
            `page=${pagination.page}`,
            `length=${pagination.length}`,
            `graph=${encrypt(graph, graphSqlSecret)}`
        ]
        if(pagination.relatedProductId)   queries.push(`related_product_id=${pagination.relatedProductId}`);
        if(pagination.categoryId)   queries.push(`category_id=${pagination.categoryId}`)

        const res = await request({
            axiosConfig: {
                method: "GET",
                headers: {"content-type": "application/json"},
                url: `${apiBase}/product/list?${queries.join("&")}`,
            },
        });
        return res ?? null;
    },
    getListForHomePage: async (callback, pagination) => {
        const graph = "{name,slug,category{title},thumbnail,images,discount_type,discount,attributes{*},variations{regular_price,image,size{name},color{name,color_code},attributeValues{*},stocks{*}},reviews.count,reviews.sum.rating}"
        const queries = [
            `page=${pagination.page}`,
            `length=${pagination.length}`,
            `graph=${encrypt(graph, graphSqlSecret)}`
        ]
        // if(pagination.relatedProductId)   queries.push(`related_product_id=${pagination.relatedProductId}`);
        if(pagination.categoryId)   queries.push(`category_id=${pagination.categoryId}`)

        const res = await request({
            axiosConfig: {
                method: "GET",
                headers: {"content-type": "application/json"},
                url: `${apiBase}/product/list?${queries.join("&")}`,
            },
            cacheConfig: {
                key: `product/list?${queries.join("&")}`,
                errorCallback: handleError,
                lifetime: '30m',
                encryption: {
                    secretKey: 'jhsdfjlkjfdlncfdjjksd'
                },
                postSync: {
                    callback,
                    skipApiCallFor: '10m',
                    syncTimeout: "2s", //default (ms)
                },
            }
        });
        queries[1] = `length=${Math.round(pagination.length/2)}`
        await removeCacheData({
            key: `product/list?${queries.join("&")}`,
        })
        return res ?? null;
    },
}