import {productApiService} from "@/services/apis/product/productApiService";
import {store} from "@/reduxtk/store";
import {productAction} from "@/reduxtk/slicers/product/productSlicer";
import {notify} from "@/services/root/notification_service";
import {divisionApiService} from "@/services/apis/location/divisionApiService";
import {divisionAction} from "@/reduxtk/slicers/location/divisionSlicer";

const divisionService = {
    getDivisionList: async (pagination) => {
        const res = await divisionApiService.getDivisionList( divisionService.syncList, pagination);

        if (res) {
            divisionService.syncList(res)
        }
    },
    syncList: res => {
        const responseData = res.data
        if (responseData.success) {
            store.dispatch(divisionAction.setDivisionList(responseData.data));
        } else {
            notify(responseData);
        }
    },
}

export default divisionService;