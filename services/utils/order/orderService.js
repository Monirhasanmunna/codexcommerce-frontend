import {store} from "@/reduxtk/store";
import {notify} from "@/services/root/notification_service";
import {orderApiService} from "@/services/apis/order/oderApiService";
import {orderAction} from "@/reduxtk/slicers/order/orderSlicer";


const orderService = {
    orderPlace: async (payload) => {
        const res = await orderApiService.orderPlace(payload);

        if (res) {
            const responseData = res.data
            if (responseData.success) {
                notify(responseData)
                store.dispatch(orderAction.setOrderList(responseData.data));
                return { success: true, data: res.data.data};
            } else {
                if(responseData?.errors){
                    Object.entries(responseData.errors).forEach(([field, messages]) => {
                        notify({success:false, message:messages[0]})
                    });
                }
                else {
                    notify(responseData);
                }
            }
        }
    },

    getOrderList: async (pagination) => {
        const res = await orderApiService.getOrderList( orderService.syncList, pagination);

        if (res) {
            orderService.syncList(res)
        }
    },
    syncList: res => {
        const responseData = res.data
        if (responseData.success) {
            store.dispatch(orderAction.setOrderList(responseData.data));
        } else {
            notify(responseData);
        }
    },
    getOrderDetails: async (id, userId) => {
        const res = await orderApiService.getOrderDetails( orderService.syncOrderDetails, id, userId);

        if (res) {
            orderService.syncOrderDetails(res)
        }
    },
    syncOrderDetails: res => {
        const responseData = res.data
        if (responseData.success) {
            store.dispatch(orderAction.setOrderDetails(responseData.data));
        } else {
            notify(responseData);
        }
    },

    cancelOrder: async (id) => {
        const res = await orderApiService.cancelOrder(id);
        if (res) {
            const responseData = res.data
            if (responseData.success) {
                notify(responseData)
                store.dispatch(orderAction.setOrderList(responseData.data));
            } else {
                notify(responseData);
            }
        }
    },

    partialOrder: async (payload) => {
        const res = await orderApiService.partialOrder(payload);

        if (res) {
            const responseData = res.data
            if (responseData.success) {
                // notify(responseData)
                store.dispatch(orderAction.setOrderList(responseData.data));
                return { success: true, data: res.data.data};
            } else {
                // notify(responseData);
            }
        }
    },

    campaignOrder: async (payload) => {
        const res = await orderApiService.campaignOrder(payload);


        if (res) {
            const responseData = res.data
            if (responseData.success) {
                notify(responseData)
                // store.dispatch(orderAction.setOrderList(responseData.data));
                return { success: true, data: res.data.data};
            } else {

                if(responseData?.errors){
                    Object.entries(responseData.errors).forEach(([field, messages]) => {
                        notify({success:false, message:messages[0]})
                    });
                }
                else {
                    notify(responseData);
                }
            }
        }
    },


}

export default orderService;