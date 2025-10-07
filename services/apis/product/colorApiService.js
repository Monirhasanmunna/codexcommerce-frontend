import {graphSqlSecret } from "@/helpers/env";
import {encrypt} from "@/helpers/helper";
import {handleError, request} from "@/services/root/api_service";
import {getRuntimeBaseUrls} from "@/helpers/getRuntimeBaseUrls";


const {apiBase, fileBase} = getRuntimeBaseUrls()

export const colorApiService = {
    getColorList: async (callback, pagination) => {
        const graph = "{name}"
        const res = await request({
            axiosConfig: {
                method: "GET",
                headers: {"content-type": "application/json"},
                url: `${apiBase}/color/list?page=${pagination.page}&length=${pagination.length}&graph=${encrypt(graph, graphSqlSecret)}`,
            },
            cacheConfig: {
                key: `color`,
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