import { graphSqlSecret } from "@/helpers/env";
import {encrypt} from "@/helpers/helper";
import {handleError, removeCacheData, request} from "@/services/root/api_service";
import {getRuntimeBaseUrls} from "@/helpers/getRuntimeBaseUrls";


const {apiBase, fileBase} = getRuntimeBaseUrls()

export const cartApiService = {
    addToCart: async (payload) => {
        const userToken = localStorage.getItem("user_token");
        const systemUid = localStorage.getItem("system_uid");
        const url = userToken ? `${apiBase}/cart-item/add` : `${apiBase}/cart-item-guest/add`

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
    removeItem: async (payload) => {
        const userToken = localStorage.getItem("user_token");
        const systemUid = localStorage.getItem("system_uid");
        const url = userToken ? `${apiBase}/cart-item/remove/${payload}` : `${apiBase}/cart-item-guest/remove/${payload}`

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
    updateQuantity: async (payload) => {
        const userToken = localStorage.getItem("user_token");
        const systemUid = localStorage.getItem("system_uid");
        const url = userToken ? `${apiBase}/cart-item/update` : `${apiBase}/cart-item-guest/update`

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


    getItems: async (callback, skipApiCall= true, removeCache = false) => {
        const graph = "{*,product{name,images,discount_type,discount,category{title}},productVariation{image,regular_price,color{name},size{name},stocks{*}}}"

        const userToken = localStorage.getItem("user_token");
        const systemUid = localStorage.getItem("system_uid");

        const uri = userToken ?
            `cart-item/list?graph=${encrypt(graph, graphSqlSecret)}`
            : `cart-item-guest/list?graph=${encrypt(graph, graphSqlSecret)}`

        const headers = {"content-type": "application/json"}
        if(userToken) headers["Authorization"] = userToken;
        if(systemUid) headers["System-Uid"] = systemUid;

        if(removeCache) {
            await removeCacheData({
                key: uri,
                encryption: {
                    secretKey: 'jhsdfjlkjfdlncfdjjksd'
                },
            })
        }
        const res = await request({
            axiosConfig: {
                method: "GET",
                headers: headers,
                url: `${apiBase}/${uri}`,
            },
            cacheConfig: {
                key: uri,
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
}