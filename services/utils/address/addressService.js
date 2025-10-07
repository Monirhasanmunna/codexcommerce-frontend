import {productApiService} from "@/services/apis/product/productApiService";
import {store} from "@/reduxtk/store";
import {productAction} from "@/reduxtk/slicers/product/productSlicer";
import {notify} from "@/services/root/notification_service";
import {addressApiService} from "@/services/apis/address/addressApiService";
import {addressAction} from "@/reduxtk/slicers/address/addressSlicer";
import {cartApiService} from "@/services/apis/cart/cartApiService";
import {cartAction} from "@/reduxtk/slicers/cart/cartSlicer";

const addressService = {
    getAddressList: async (pagination) => {
        const res = await addressApiService.getAddressList( addressService.syncList, pagination);

        if (res) {
            addressService.syncList(res)
        }
    },
    syncList: res => {
        const responseData = res.data
        if (responseData.success) {
            store.dispatch(addressAction.setAddressList(responseData.data));
        } else {
            notify(responseData);
        }
    },
    addAddress: async (payload, callback = null) => {
        const res = await addressApiService.addAddress(payload);

        if (res) {
            const responseData = res.data
            if (responseData.success) {
                notify(responseData)
                // store.dispatch(addressAction.setAddressList(responseData.data));
                if(callback) callback()
            } else {
                notify(responseData);
            }
        }
    },
}

export default addressService;