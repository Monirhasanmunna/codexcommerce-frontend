
import {store} from "@/reduxtk/store";
import {notify} from "@/services/root/notification_service";
import {bannerApiService} from "@/services/apis/banner/bannerApiService";
import {bannerAction} from "@/reduxtk/slicers/banner/bannerSlicer";

const bannerService = {
    getBannerList: async (pagination) => {
        const res = await bannerApiService.getBannerList( bannerService.syncList, pagination);

        if (res) {
            bannerService.syncList(res)
        }
    },
    syncList: res => {
        const responseData = res.data
        if (responseData.success) {
            store.dispatch(bannerAction.setBannerList(responseData.data));
        } else {
            notify(responseData);
        }
    },
}

export default bannerService;