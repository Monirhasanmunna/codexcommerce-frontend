import {graphSqlSecret } from "@/helpers/env";
import {encrypt} from "@/helpers/helper";
import {handleError, removeCacheData, request} from "@/services/root/api_service";
import {getRuntimeBaseUrls} from "@/helpers/getRuntimeBaseUrls";

const {apiBase, fileBase} = getRuntimeBaseUrls()

export const quoteApiService = {
    addToQuote: async (payload) => {
        const userToken = localStorage.getItem("user_token");
        const systemUid = localStorage.getItem("system_uid");
        const url = userToken ? `${apiBase}/quotation/add` : `${apiBase}/quotation-guest/add`

        const headers = {"content-type": "application/json"}
        if(userToken) headers["Authorization"] = userToken;
        if(systemUid) headers["System-Uid"] = systemUid;

        const res = await request({
            axiosConfig: {
                method: "POST",
                headers: headers,
                url: url,
                data: payload,
            },
        });
        return res ?? null;
    },
    removeQuote: async (payload) => {
        const userToken = localStorage.getItem("user_token");
        const systemUid = localStorage.getItem("system_uid");
        const url = userToken ? `${apiBase}/quotation/remove/${payload}` : `${apiBase}/quotation-guest/remove/${payload}`

        const headers = {"content-type": "application/json"}
        if(userToken) headers["Authorization"] = userToken;
        if(systemUid) headers["System-Uid"] = systemUid;

        const res = await request({
            axiosConfig: {
                method: "DELETE",
                headers: headers,
                url: url,
            },
        });
        return res ?? null;
    },
    updateQuote: async (payload) => {
        const userToken = localStorage.getItem("user_token");
        const systemUid = localStorage.getItem("system_uid");
        const url = userToken ? `${apiBase}/quotation/update` : `${apiBase}/quotation-guest/update`

        const headers = {"content-type": "application/json"}
        if(userToken) headers["Authorization"] = userToken;
        if(systemUid) headers["System-Uid"] = systemUid;

        const res = await request({
            axiosConfig: {
                method: "POST",
                headers: headers,
                url: url,
                data: payload,
            },
        });
        return res ?? null;
    },


    getQuotes: async (callback, skipApiCall= true, removeCache = false) => {
        const graph = "{*,items{quantity,product{name,images,is_deal,discount,discount_type},productVariation{image,regular_price,size{name},color{name}}}}"

        const userToken = localStorage.getItem("user_token");
        const systemUid = localStorage.getItem("system_uid");

        const urlPath = userToken ?
            `quotation/list?page=1&length=100&status=pending&graph=${encrypt(graph, graphSqlSecret)}`
            : `quotation-guest/list?page=1&length=100&status=pending&graph=${encrypt(graph, graphSqlSecret)}`

        const headers = {"content-type": "application/json"}
        if(userToken) headers["Authorization"] = userToken;
        if(systemUid) headers["System-Uid"] = systemUid;


        if(removeCache) {
            await removeCacheData({
                key: urlPath,
                encryption: {
                    secretKey: 'jhsdfjlkjfdlncfdjjksd'
                },
            })
        }

        const res = await request({
            axiosConfig: {
                method: "GET",
                headers: headers,
                url: `${apiBase}/${urlPath}`,
            },
            cacheConfig: {
                key: urlPath,
                errorCallback: handleError,
                lifetime: '30m',
                encryption: {
                    secretKey: 'jhsdfjlkjfdlncfdjjksd'
                },
                postSync: {
                    callback,
                    skipApiCallFor: skipApiCall ? "30s" : "1ms",
                    syncTimeout: 1,
                },
            }
        });

        return res ?? null;
    },
    makeQuote: async (payload) => {
        const userToken = localStorage.getItem("user_token");
        const systemUid = localStorage.getItem("system_uid");
        const url = userToken ? `${apiBase}/quotation/make-quotation` : `${apiBase}/quotation-guest/make-quotation`

        const headers = {"content-type": "application/json"}
        if(userToken) headers["Authorization"] = userToken;
        if(systemUid) headers["System-Uid"] = systemUid;

        const res = await request({
            axiosConfig: {
                method: "POST",
                headers: headers,
                url: url,
                data: payload,
            },
        });
        return res ?? null;
    },
}