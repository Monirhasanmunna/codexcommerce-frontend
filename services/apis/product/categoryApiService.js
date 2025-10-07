import { graphSqlSecret } from "@/helpers/env";
import {encrypt} from "@/helpers/helper";
import {handleError, request} from "@/services/root/api_service";
import {getRuntimeBaseUrls} from "@/helpers/getRuntimeBaseUrls";

const {apiBase, fileBase} = getRuntimeBaseUrls()

export const categoryApiService = {
    getList: async (callback, pagination) => {
        const graph = "{id,title,image,products.count}"
        const homepageViewParam = pagination.homepage_view? `&homepage_view=${pagination.homepage_view}`: '';
        const res = await request({
            axiosConfig: {
                method: "GET",
                headers: {"content-type": "application/json"},
                url: `${apiBase}/category/list?page=${pagination.page}${homepageViewParam}&length=${pagination.length}&graph=${encrypt(graph, graphSqlSecret)}`,
            },
            cacheConfig: {
                key: `category/list?page=${pagination.page}${homepageViewParam}&length=${pagination.length}&graph=${encrypt(graph, graphSqlSecret)}`,
                errorCallback: handleError,
                lifetime: '3d',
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
    getListForHomePage: async (callback, pagination) => {
        const graph = "{id,title,image,products.count}"
        const res = await request({
            axiosConfig: {
                method: "GET",
                headers: {"content-type": "application/json"},
                url: `${apiBase}/category/list?page=${pagination.page}&length=${pagination.length}&homepage_view=1&graph=${encrypt(graph, graphSqlSecret)}`,
            },
            cacheConfig: {
                key: `category/list?page=${pagination.page}&length=${pagination.length}&homepage_view=1&graph=${encrypt(graph, graphSqlSecret)}`,
                errorCallback: handleError,
                lifetime: '3d',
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