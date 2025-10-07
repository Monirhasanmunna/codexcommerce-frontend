import {productApiService} from "@/services/apis/product/productApiService";
import {store} from "@/reduxtk/store";
import {productAction} from "@/reduxtk/slicers/product/productSlicer";
import {notify} from "@/services/root/notification_service";
import {couponApiService} from "@/services/apis/coupon/couponApiService";
import {couponAction} from "@/reduxtk/slicers/coupon/couponSlicer";

const couponService = {
    applyCoupon: async (payload) => {
        const res = await couponApiService.applyCoupon( couponService.syncList, payload);

        if (res) {
            couponService.syncList(res)
        }
    },
    syncList: res => {
        const responseData = res.data
        if (responseData.success) {
            notify(responseData);
            store.dispatch(couponAction.setCouponDetails(responseData.data));
        } else {
            notify(responseData);
        }
    }
}

export default couponService;