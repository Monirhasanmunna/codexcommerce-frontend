import {store} from "@/reduxtk/store";
import {notify} from "@/services/root/notification_service";
import {profileApiService} from "@/services/apis/profile/profileApiService";
import {profileAction} from "@/reduxtk/slicers/profile/profileSlicer";

const profileService = {
    getProfileDetails: async () => {
        const res = await profileApiService.getProfileDetails();

        if (res) {
            const responseData = res.data
            if (responseData.success) {
                store.dispatch(profileAction.setProfileDetails(responseData.data));
            } else {
                notify(responseData);
            }
        }
    },
    updateProfileDetails: async (payload) => {
        const res = await profileApiService.updateProfileDetails(payload);

        if (res) {
            const responseData = res.data
            if (responseData.success) {
                notify(responseData)
                store.dispatch(profileAction.setProfileDetails(responseData.data));
            } else {
                notify(responseData);
            }
        }
    },

}

export default profileService;