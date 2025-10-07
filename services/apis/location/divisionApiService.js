import { graphSqlSecret } from "@/helpers/env";
import {encrypt} from "@/helpers/helper";
import {handleError, request} from "@/services/root/api_service";
import {getRuntimeBaseUrls} from "@/helpers/getRuntimeBaseUrls";

const {apiBase, fileBase} = getRuntimeBaseUrls()

export const divisionApiService = {
    getDivisionList: async (callback, pagination) => {

        const res = await request({
            axiosConfig: {
                method: "GET",
                headers: {"content-type": "application/json"},
                url: `${apiBase}/division/list?page=${pagination.page}&length=${pagination.length}`,
            },
            cacheConfig: {
                key: `division/list?page=${pagination.page}&length=${pagination.length}`,
                errorCallback: handleError,
                lifetime: '30m',
                encryption: {
                    secretKey: 'jhsdfjlkjfdlncfdjjksdgfh'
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
