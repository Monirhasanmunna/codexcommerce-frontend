import {productApiService} from "@/services/apis/product/productApiService";
import {store} from "@/reduxtk/store";
import {productAction} from "@/reduxtk/slicers/product/productSlicer";
import {notify} from "@/services/root/notification_service";
import {colorAction} from "@/reduxtk/slicers/product/colorSlicer";
import {colorApiService} from "@/services/apis/product/colorApiService";

const colorService = {
    getColorList: async (pagination) => {
        const res = await colorApiService.getColorList( colorService.syncList, pagination);

        if (res) {
            colorService.syncList(res)
        }
    },
    syncList: res => {
        const responseData = res.data
        if (responseData.success) {
            store.dispatch(colorAction.setColorList(responseData.data));
        } else {
            notify(responseData);
        }
    },
}

export default colorService;