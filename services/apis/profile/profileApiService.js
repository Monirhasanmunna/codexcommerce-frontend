
import {request} from "@/services/root/api_service";
import {getRuntimeBaseUrls} from "@/helpers/getRuntimeBaseUrls";

const {apiBase, fileBase} = getRuntimeBaseUrls()

export const profileApiService = {
    getProfileDetails: async () => {
        const userToken = localStorage.getItem("user_token");
        if(!userToken) return null;
        const res = await request({
            axiosConfig: {
                method: "GET",
                headers: {"content-type": "application/json", "Authorization": `${userToken}`},
                url: `${apiBase}/profile`,
            },
        });
        return res ?? null;
    },
    updateProfileDetails: async (payload) => {
        const userToken = localStorage.getItem("user_token");
        if(!userToken) return null;
        const res = await request({
            axiosConfig: {
                method: "POST",
                headers: {"Authorization": `${userToken}`},
                url: `${apiBase}/profile`,
                data: payload,
            },
        });
        return res ?? null;
    },

}