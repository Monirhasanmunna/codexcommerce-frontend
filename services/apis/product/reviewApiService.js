import {graphSqlSecret } from "@/helpers/env";
import {encrypt} from "@/helpers/helper";
import {handleError, request} from "@/services/root/api_service";
import {getRuntimeBaseUrls} from "@/helpers/getRuntimeBaseUrls";

const {apiBase, fileBase} = getRuntimeBaseUrls()

export const reviewApiService = {
    giveReview: async (payload) => {
        const userToken = localStorage.getItem("user_token");
        const systemUid = localStorage.getItem("system_uid");
        const url = userToken ? `${apiBase}/product/review` : `${apiBase}/product/review`

        const headers = {"content-type": "application/json", 'System-Uid': 'edngshyexc'}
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



    // getItems: async (callback, skipApiCall= true) => {
    //     const graph = "{*,product{*},productVariation{*,color{*},size{*}}}"
    //
    //     const userToken = localStorage.getItem("user_token");
    //     const systemUid = localStorage.getItem("system_uid");
    //
    //     const url = userToken ?
    //         `${apiBase}/cart-item/list?graph=${encrypt(graph, graphSqlSecret)}`
    //         : `${apiBase}/cart-item-guest/list?graph=${encrypt(graph, graphSqlSecret)}`
    //
    //     const headers = {"content-type": "application/json", 'System-Uid': 'edngshyexc'}
    //     if(userToken) headers["Authorization"] = userToken;
    //     if(systemUid) headers["System-Uid"] = systemUid;
    //
    //     const res = await request({
    //         axiosConfig: {
    //             method: "GET",
    //             headers: headers,
    //             url: url,
    //         },
    //         cacheConfig: {
    //             key: `cart-item-guest/list`,
    //             errorCallback: handleError,
    //             lifetime: '30m',
    //             encryption: {
    //                 secretKey: 'jhsdfjlkjfdlncfdjjksd'
    //             },
    //             postSync: {
    //                 callback,
    //                 skipApiCallFor: skipApiCall ? "30s" : "1ms",
    //                 syncTimeout: 1,
    //             },
    //         }
    //     });
    //
    //     return res ?? null;
    // },
}