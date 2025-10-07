import {graphSqlSecret } from "@/helpers/env";
import {encrypt} from "@/helpers/helper";
import {handleError, request} from "@/services/root/api_service";
import {getRuntimeBaseUrls} from "@/helpers/getRuntimeBaseUrls";

const {apiBase, fileBase} = getRuntimeBaseUrls()

export const searchApiService = {
    search: async (callback, pagination) => {
        const graph = "{name,slug,category{title},thumbnail,images,discount_type,discount,attributes{*},variations{image,regular_price,size{name},color{name,color_code},attributeValues{*},stocks{*}},reviews.count,reviews.sum.rating}"
        const queries = [
            `page=${pagination.page}`,
            `length=${pagination.length}`,
            `graph=${encrypt(graph, graphSqlSecret)}`
        ]
        if(pagination.searchText)   queries.push(`q=${pagination.searchText}`)
        if(pagination.categoryId)   queries.push(`recursive_category_id=${pagination.categoryId}`)
        if(pagination.brandId)      queries.push(`brand_id=${pagination.brandId}`)
        if(pagination.colorId)      queries.push(`color_id=${pagination.colorId}`)
        if(pagination.minPrice)      queries.push(`min_price=${pagination.minPrice}`)
        if(pagination.maxPrice)      queries.push(`max_price=${pagination.maxPrice}`)

        const res = await request({
            axiosConfig: {
                method: "GET",
                headers: {"content-type": "application/json"},
                url: `${apiBase}/search?${queries.join("&")}`,
            },
        });
        return res ?? null;
    },
    getSearchProductList: async (callback, pagination) => {
        const graph = "{name,slug,category{title},thumbnail,images,discount_type,discount,attributes{*},variations{image,regular_price,size{name},color{name,color_code},attributeValues{*},stocks{*}},reviews.count,reviews.sum.rating}"
        const queries = [
            `page=${pagination.page}`,
            `length=${pagination.length}`,
            `graph=${encrypt(graph, graphSqlSecret)}`
        ]
        if(pagination.searchText)   queries.push(`q=${pagination.searchText}`)
        if(pagination.categoryId)   queries.push(`category_id=${pagination.categoryId}`)
        if(pagination.brandId)      queries.push(`brand_id=${pagination.brandId}`)
        if(pagination.colorId)      queries.push(`color_id=${pagination.colorId}`)
        if(pagination.minPrice)      queries.push(`min_price=${pagination.minPrice}`)
        if(pagination.maxPrice)      queries.push(`max_price=${pagination.maxPrice}`)

        const res = await request({
            axiosConfig: {
                method: "GET",
                headers: {"content-type": "application/json"},
                url: `${apiBase}/search?${queries.join("&")}`,
            },
            cacheConfig: {
                key: `search?${queries.join("&")}`,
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
        return res ?? null;
    },
    getSuggestions: async (callback) => {

        const res = await request({
            axiosConfig: {
                method: "GET",
                headers: {"content-type": "application/json"},
                url: `${apiBase}/search/suggestions`,
            },
            cacheConfig: {
                key: `search/suggestions`,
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
        return res ?? null;
    },
}