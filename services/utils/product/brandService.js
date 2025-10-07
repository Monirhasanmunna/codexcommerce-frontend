import {productApiService} from "@/services/apis/product/productApiService";
import {store} from "@/reduxtk/store";
import {productAction} from "@/reduxtk/slicers/product/productSlicer";
import {notify} from "@/services/root/notification_service";
import {brandAction} from "@/reduxtk/slicers/product/brandSlicer";
import {brandApiService} from "@/services/apis/product/brandApiService";

const brandService = {
    getBrandList: async (pagination) => {
        const res = await brandApiService.getBrandList( brandService.syncList, pagination);

        if (res) {
            brandService.syncList(res)
        }
    },
    syncList: res => {
        const responseData = res.data
        if (responseData.success) {
            store.dispatch(brandAction.setBrandList(responseData.data));
        } else {
            notify(responseData);
        }
    },
}

export default brandService;