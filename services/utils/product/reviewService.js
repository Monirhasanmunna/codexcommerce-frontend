import {store} from "@/reduxtk/store";
import {notify} from "@/services/root/notification_service";
import {cartApiService} from "@/services/apis/cart/cartApiService";
import {cartAction} from "@/reduxtk/slicers/cart/cartSlicer";
import {reviewApiService} from "@/services/apis/product/reviewApiService";


const cartService = {
    giveReview: async (payload, setOpenReviewModal) => {
        const res = await reviewApiService.giveReview(payload);
        if (res) {
            const responseData = res.data
            if (responseData.success) {
                notify(responseData)
                setOpenReviewModal(false)
            } else {
                notify(responseData);
            }
        }
    },

    getItems: async (skipApiCall= true) => {
        const res = await cartApiService.getItems( cartService.syncItems, skipApiCall);

        if (res) {
            cartService.syncItems(res)
        }
    },
    syncItems: res => {
        const responseData = res.data
        if (responseData.success) {
            store.dispatch(cartAction.setItemList(responseData.data));
        } else {
            notify(responseData);
        }
    },
}

export default cartService;


