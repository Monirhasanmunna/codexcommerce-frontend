import {countryApiService} from "@/services/apis/country/countryApiService";
import {store} from "@/reduxtk/store";
import {countryAction} from "@/reduxtk/slicers/country/countrySlicer";
import {notify} from "@/services/root/notification_service";

const countryService = {
    getList: async (pagination) => {
        const res = await countryApiService.getList( countryService.syncList, pagination);

        if (res) {
            countryService.syncList(res)
        }
    },
    syncList: res => {
        const responseData = res.data
        if (responseData.success) {
            store.dispatch(countryAction.setCountryList(responseData.data));
        } else {
            notify(responseData);
        }
    },
}

export default countryService;