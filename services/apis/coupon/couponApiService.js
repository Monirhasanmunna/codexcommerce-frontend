import {graphSqlSecret } from "@/helpers/env";
import {encrypt} from "@/helpers/helper";
import {handleError, request} from "@/services/root/api_service";
import {getRuntimeBaseUrls} from "@/helpers/getRuntimeBaseUrls";

const {apiBase, fileBase} = getRuntimeBaseUrls()

export const couponApiService = {
    applyCoupon: async (callback, payload) => {
        // const data = []
        // if(payload.couponCode)  data.push(`coupon_code=${payload.couponCode}`);
        // if(payload.phone)       data.push(`phone=${payload.phone}`)
        // if(payload.totalAmount) data.push(`total_amount=${payload.totalAmount}`)
        // if(payload.userId)      data.push(`user_id=${payload.userId}`)
        const data = {}
        if(payload.couponCode)  data.coupon_code = payload.couponCode;
        if(payload.phone)       data.phone = payload.phone
        if(payload.totalAmount) data.total_amount = payload.totalAmount
        if(payload.userId)      data.user_id = payload.userId

        const res = await request({
            axiosConfig: {
                method: "POST",
                headers: {"content-type": "application/json"},
                url: `${apiBase}/check-coupon`,
                data: data
            }
        });
        return res ?? null;
    },
}