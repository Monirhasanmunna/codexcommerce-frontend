import {productApiService} from "@/services/apis/product/productApiService";
import {store} from "@/reduxtk/store";
import {productAction} from "@/reduxtk/slicers/product/productSlicer";
import {notify} from "@/services/root/notification_service";
import {divisionApiService} from "@/services/apis/location/divisionApiService";
import {divisionAction} from "@/reduxtk/slicers/location/divisionSlicer";
import {districtApiService} from "@/services/apis/location/districtApiService";
import {districtAction} from "@/reduxtk/slicers/location/districtSlicer";

const districtService = {
    getDistrictList: async (pagination) => {
        const res = await districtApiService.getDistrictList( districtService.syncList, pagination);

        if (res) {
            districtService.syncList(res)
        }
    },
    syncList: res => {
        const responseData = res.data
        if (responseData.success) {
            store.dispatch(districtAction.setDistrictList(responseData.data));
        } else {
            notify(responseData);
        }
    },
}

export default districtService;