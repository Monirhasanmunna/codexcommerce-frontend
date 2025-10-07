import {graphSqlSecret } from "@/helpers/env";
import {encrypt} from "@/helpers/helper";
import {request} from "@/services/root/api_service";
import {getRuntimeBaseUrls} from "@/helpers/getRuntimeBaseUrls";


const {apiBase, fileBase} = getRuntimeBaseUrls()

export const addressApiService = {
    getAddressList: async (callback, pagination) => {
        const graph = "{name,phone,address,division{name},district{name},area{name}}"
        const userToken = localStorage.getItem("user_token");
        const url = userToken && `${apiBase}/address/list?page=${pagination.page}&length=${pagination.length}&graph=${encrypt(graph, graphSqlSecret)}`

        const headers = {"content-type": "application/json"}
        if(userToken) headers["Authorization"] = userToken;
        const res = await request({
            axiosConfig: {
                method: "GET",
                headers: headers,
                url: url,
            },
        });
        return res ?? null;
    },
    addAddress: async (payload) => {
        const userToken = localStorage.getItem("user_token");
        const url = userToken && `${apiBase}/address/store`

        const headers = {"content-type": "application/json"}
        if(userToken) headers["Authorization"] = userToken;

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