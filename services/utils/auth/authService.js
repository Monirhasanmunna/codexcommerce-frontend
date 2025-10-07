import {store} from "@/reduxtk/store";
import {notify} from "@/services/root/notification_service";
import {authApiService} from "@/services/apis/auth/authApiService";
import {authAction} from "@/reduxtk/slicers/auth/authSlicer";
import profileService from "@/services/utils/profile/profileService";
import cartService from "@/services/utils/cart/cartService";


const authService = {
    sendOtp: async (payload) => {
        const res = await authApiService.sendOtp(payload);

        if (res) {
            const responseData = res.data
            if (responseData.success) {
                notify(responseData)
                store.dispatch(authAction.setSendOtpResponse(responseData.data));
            } else {
                // notify(responseData);
                Object.entries(responseData.errors).forEach(([field, messages]) => {
                    notify({success:false, message:messages[0]})
                });
            }
        }
    },
    matchOtp: async (payload, router, redirect = "/") => {
        const res = await authApiService.matchOtp(payload);

        if (res) {
            const responseData = res.data
            if (responseData.success) {
                notify(responseData)
                store.dispatch(authAction.setMatchOtpResponse(responseData.data));
                await profileService.getProfileDetails()
                await cartService.getItems(false)
                router.push(redirect ?? "/");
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
    logout: async (router) => {
        const res = await authApiService.logout();
        if (res) {
            const responseData = res.data

            if (responseData.success) {
                notify(responseData)
                await profileService.getProfileDetails();
                await cartService.getItems(false)
                localStorage.removeItem("user_token");
                router.push("/")
            } else {
                notify(responseData);
            }
        }
    },
}

export default authService;