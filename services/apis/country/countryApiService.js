import { graphSqlSecret } from "@/helpers/env";
import {encrypt} from "@/helpers/helper";
import {request} from "@/services/root/api_service";
import {getRuntimeBaseUrls} from "@/helpers/getRuntimeBaseUrls";

const {apiBase, fileBase} = getRuntimeBaseUrls()

export const countryApiService = {
    getList: async (callback, pagination) => {
        const graph = "{*}"
        const res = await request({
            axiosConfig: {
                method: "GET",
                url: `${apiBase}/country/list?page=${pagination.page}&length=${pagination.length}&order_by=name,asc&graph_enc=${encrypt(graph, graphSqlSecret)}`,
            },
        });
        return res ?? null;
    },
}