import {graphSqlSecret } from "@/helpers/env";
import {encrypt} from "@/helpers/helper";
import {request} from "@/services/root/api_service";
import {getRuntimeBaseUrls} from "@/helpers/getRuntimeBaseUrls";

const {apiBase, fileBase} = getRuntimeBaseUrls()

export const systemUidApiService = {
    getSystemUid: async () => {
        const res = await request({
            axiosConfig: {
                method: "GET",
                headers: {"content-type": "application/json"},
                url: `${apiBase}/system-uid`,
            },
        });
        return res ?? null;
    },
}