import {productApiService} from "@/services/apis/product/productApiService";
import {store} from "@/reduxtk/store";
import {productAction} from "@/reduxtk/slicers/product/productSlicer";
import {notify} from "@/services/root/notification_service";
import {divisionApiService} from "@/services/apis/location/divisionApiService";
import {divisionAction} from "@/reduxtk/slicers/location/divisionSlicer";
import {districtApiService} from "@/services/apis/location/districtApiService";
import {districtAction} from "@/reduxtk/slicers/location/districtSlicer";
import {areaApiService} from "@/services/apis/location/areaApiService";
import {areaAction} from "@/reduxtk/slicers/location/areaSlicer";

const areaService = {
    getAreaList: async (pagination) => {
        const res = await areaApiService.getAreaList( areaService.syncList, pagination);

        if (res) {
            areaService.syncList(res)
        }
    },
    syncList: res => {
        const responseData = res.data
        if (responseData.success) {
            store.dispatch(areaAction.setAreaList(responseData.data));
        } else {
            notify(responseData);
        }
    },
}

export default areaService;