import {store} from "@/reduxtk/store";
import {notify} from "@/services/root/notification_service";
import {cartApiService} from "@/services/apis/cart/cartApiService";
import {cartAction} from "@/reduxtk/slicers/cart/cartSlicer";


const cartService = {
    addToCart: async (payload, router= null) => {
        const res = await cartApiService.addToCart(payload);


        if (res) {
            const responseData = res.data
            if (responseData.success) {
                notify(responseData)
                store.dispatch(cartAction.setItemList(responseData.data));
                await cartService.getItems(false)
                return { success: true, data: res.data.data};
            } else {
                notify(responseData);
            }
        }
    },
    removeItem: async (payload) => {
        const res = await cartApiService.removeItem(payload);


        if (res) {
            const responseData = res.data
            if (responseData.success) {
                notify(responseData)
                store.dispatch(cartAction.setItemList(responseData.data));
            } else {
                notify(responseData);
            }
        }
    },
    updateQuantity: async (payload) => {
        const res = await cartApiService.updateQuantity(payload);


        if (res) {
            const responseData = res.data
            if (responseData.success) {
                notify(responseData)
                store.dispatch(cartAction.setItemList(responseData.data));
            } else {
                notify(responseData);
            }
        }
    },

    getItems: async (skipApiCall= true, removeCache = false) => {
        const res = await cartApiService.getItems( cartService.syncItems, skipApiCall, removeCache);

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


