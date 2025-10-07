import { getRuntimeBaseUrls } from "@/helpers/getRuntimeBaseUrls";
import { formatAppSettings } from "@/helpers/helper";

export const getAppSettings = async (keys) => {
    const { apiBase } = getRuntimeBaseUrls();
    try {
        const res = await fetch(`${apiBase}/app-setting/list?page=1&length=250`, { next: { revalidate: 200 } });
        const appSettingData = await res.json();
        return appSettingData?.success
            ? formatAppSettings(appSettingData.data.appSetting, keys)
            : null;
    }
    catch (error) {
        console.log(error)
        return null;
    }
}