import { graphSqlSecret } from "@/helpers/env";
import {encrypt} from "@/helpers/helper";
import {handleError, request} from "@/services/root/api_service";
import {getRuntimeBaseUrls} from "@/helpers/getRuntimeBaseUrls";

const {apiBase, fileBase} = getRuntimeBaseUrls()

export const orderApiService = {
    orderPlace: async (payload) => {
        const userToken = localStorage.getItem("user_token");
        const systemUid = localStorage.getItem("system_uid");
        const url = userToken ? `${apiBase}/order/place` : `${apiBase}/order-guest/place`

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
    getOrderList: async (callback, pagination) => {
        const graph = "{order_ref,quantity,total,status,payment_method,items{*,productVariation{*,product{name,thumbnail}}}}"

        const userToken = localStorage.getItem("user_token");
        const systemUid = localStorage.getItem("system_uid");
        const url = userToken ?
            (`${apiBase}/order/list?page=${pagination.page}&length=${pagination.length}&graph=${encrypt(graph, graphSqlSecret)}`)
            :(`${apiBase}/order-guest/list?page=${pagination.page}&length=${pagination.length}&graph=${encrypt(graph, graphSqlSecret)}`)

        const headers = {"content-type": "application/json"}
        if(userToken) headers["Authorization"] = userToken;
        if(systemUid) headers["System-Uid"] = systemUid;


        const res = await request({
            axiosConfig: {
                method: "GET",
                headers: headers,
                url: url,
            },
        });
        return res ?? null;
    },
    cancelOrder: async (id) => {
        const userToken = localStorage.getItem("user_token");
        const systemUid = localStorage.getItem("system_uid");
        const url = userToken ? `${apiBase}/order/cancel` : `${apiBase}/order-guest/cancel`

        const headers = {"content-type": "application/json"}
        if(userToken) headers["Authorization"] = userToken;
        if(systemUid) headers["System-Uid"] = systemUid;

        const res = await request({
            axiosConfig: {
                method: "POST",
                headers: headers,
                url: url,
                data: id
            },
        });
        return res ?? null;
    },
    getOrderDetails: async (callback, id, userId) => {
        const userToken = localStorage.getItem("user_token");
        const systemUid = localStorage.getItem("system_uid");

        const graph = `{*,logs(action_type=process){*},deliveryLocationType{title,charge},items{*,productVariation{*,color{name},size{name},product{name,images,discount,discount_type,thumbnail,reviews(user_id=${userId}){*}}}}}`

        const url = userToken ? `${apiBase}/order/${id}?graph=${encrypt(graph, graphSqlSecret)}` : `${apiBase}/order-guest/${id}?graph=${encrypt(graph, graphSqlSecret)}`

        const headers = {"content-type": "application/json"}
        if(userToken) headers["Authorization"] = userToken;
        if(systemUid) headers["System-Uid"] = systemUid;

        const res = await request({
            axiosConfig: {
                method: "GET",
                headers: headers,
                url: url,
            },
        });
        return res ?? null;
    },
    partialOrder: async (payload) => {
        const userToken = localStorage.getItem("user_token");
        const systemUid = localStorage.getItem("system_uid");
        const url = userToken ? `${apiBase}/order/partial-order` : `${apiBase}/order-guest/partial-order`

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

    campaignOrder: async (payload) => {
        const userToken = localStorage.getItem("user_token");
        const systemUid = localStorage.getItem("system_uid");
        const url = userToken ? `${apiBase}/order/campaign-order` : `${apiBase}/order-guest/campaign-order`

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
    }
}