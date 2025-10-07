import {categoryApiService} from "@/services/apis/product/categoryApiService";
import {store} from "@/reduxtk/store";
import {categoryAction} from "@/reduxtk/slicers/product/categorySlicer";
import {notify} from "@/services/root/notification_service";

const categoryService = {
    getList: async (pagination) => {
        const res = await categoryApiService.getList( categoryService.syncList, pagination);

        if (res) {
            categoryService.syncList(res)
        }
    },
    syncList: res => {
        const responseData = res.data
        if (responseData.success) {
            store.dispatch(categoryAction.setCategoryList(responseData.data));
        } else {
            notify(responseData);
        }
    },
    getListForHomePage: async (pagination) => {
        const res = await categoryApiService.getListForHomePage( categoryService.syncListForHomePage, pagination);
        if (res) {
            categoryService.syncListForHomePage(res)
        }
    },
    syncListForHomePage: res => {
        const responseData = res.data
        if (responseData.success) {
            store.dispatch(categoryAction.setInfinityCategoryList(responseData.data));
        } else {
            notify(responseData);
        }
    },
}

export default categoryService;