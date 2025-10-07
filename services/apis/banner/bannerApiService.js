import {graphSqlSecret } from "@/helpers/env";
import {encrypt} from "@/helpers/helper";
import {handleError, request} from "@/services/root/api_service";
import {getRuntimeBaseUrls} from "@/helpers/getRuntimeBaseUrls";



const {apiBase, fileBase} = getRuntimeBaseUrls()

export const bannerApiService = {
    getBannerList: async (callback, pagination) => {
        const graph = "{image,small_image,title,link}"
        const res = await request({
            axiosConfig: {
                method: "GET",
                headers: {"content-type": "application/json"},
                url: `${apiBase}/slider/list?page=${pagination.page}&length=${pagination.length}&graph=${encrypt(graph, graphSqlSecret)}`,
            },
            cacheConfig: {
                key: `slider/list?page=${pagination.page}&length=${pagination.length}&graph=${encrypt(graph, graphSqlSecret)}`,
                errorCallback: handleError,
                lifetime: '3d',
                encryption: {
                    secretKey: 'jhsdfjlkjfdlncfdjjksd'
                },
                postSync: {
                    callback,
                    skipApiCallFor: '10m',
                    syncTimeout: "1", //default (ms)
                },
            }
        });
        return res ?? null;
    },
}