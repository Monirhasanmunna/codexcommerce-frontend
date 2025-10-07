import { graphSqlSecret } from "@/helpers/env";
import {encrypt} from "@/helpers/helper";
import {request} from "@/services/root/api_service";
import {getRuntimeBaseUrls} from "@/helpers/getRuntimeBaseUrls";



const {apiBase, fileBase} = getRuntimeBaseUrls()

export const authApiService = {
    sendOtp: async (payload) => {
        const res = await request({
            axiosConfig: {
                method: "POST",
                headers: {"content-type": "application/json"},
                url: `${apiBase}/send-otp`,
                data: payload,
            },
        });
        return res ?? null;
    },
    matchOtp: async (payload) => {
        const res = await request({
            axiosConfig: {
                method: "POST",
                headers: {"content-type": "application/json"},
                url: `${apiBase}/match-otp`,
                data: payload,
            },
        });
        return res ?? null;
    },
    logout: async () => {
        const userToken = localStorage.getItem("user_token");
        const systemUid = localStorage.getItem("system_uid");
        const url = userToken && `${apiBase}/logout`

        const headers = {"content-type": "application/json", 'System-Uid': 'edngshyexc'}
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
}