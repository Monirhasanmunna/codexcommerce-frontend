import {store} from "@/reduxtk/store";
import {notify} from "@/services/root/notification_service";
import {systemUidApiService} from "@/services/apis/guest/systemUidApiService";


const systemUidService = {
    getSystemUid: async () => {
        const res = await systemUidApiService.getSystemUid();

        if (res) {
            const responseData = res.data
            if (responseData.success) {
                localStorage.setItem("system_uid", responseData.data.system.id)
            } else {
                notify(responseData);
            }
        }
    },
}

export default systemUidService;