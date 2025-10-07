import {productApiService} from "@/services/apis/product/productApiService";
import {store} from "@/reduxtk/store";
import {productAction} from "@/reduxtk/slicers/product/productSlicer";
import {notify} from "@/services/root/notification_service";

const productService = {
    getList: async (pagination) => {
        const res = await productApiService.getList( productService.syncList, pagination);

        if (res) {
            productService.syncList(res)
        }
    },
    syncList: res => {
        const responseData = res.data
        if (responseData.success) {
            store.dispatch(productAction.setProductList(responseData.data));
        } else {
            notify(responseData);
        }
    },

    getListForHomePage: async (pagination) => {
        const res = await productApiService.getListForHomePage( productService.syncListForHomePage, pagination);

        if (res) {
            productService.syncListForHomePage(res)
        }
    },
    syncListForHomePage: res => {
        const responseData = res.data
        if (responseData.success) {
            const categoryId = responseData.data.category_id;
            if(categoryId){
                store.dispatch(productAction.setCategoryWiseInfinityProductList(responseData.data));
            }
            else{
                store.dispatch(productAction.setInfinityAllProductList(responseData.data));
            }

        } else {
            notify(responseData);
        }
    },
}

export default productService;