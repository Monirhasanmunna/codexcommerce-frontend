
import {graphSqlSecret} from "@/helpers/env";
import {encrypt, formatAppSettings} from "@/helpers/helper";
import {getRuntimeBaseUrls} from "@/helpers/getRuntimeBaseUrls";
import {headers} from "next/headers";
import Profile from "@/components/Segments/Profile/Profile";

const getAppSettings = async (apiBase) => {

    try {
        const res = await fetch(`${apiBase}/app-setting/list?page=1&length=250`, {next: { revalidate: 200 }});
        return res.json();
    }
    catch(error){
        console.log(error)
        return null;
    }
}

export default async function ProfilePage() {
    const {apiBase, fileBase} = getRuntimeBaseUrls(headers)
    const appSettingData = await getAppSettings(apiBase);

    let appSettings = null

    if(appSettingData?.success) {
        appSettings = formatAppSettings(appSettingData.data.appSetting, ['logo', 'sidebar', 'profile'])
    }
    return (
        <div>
            <Profile className={`container py-[80px] overflow-x-hidden ${appSettings.sidebar.status === "active" ? "" : ""}`} appSettings={appSettings}/>
        </div>
    );
}