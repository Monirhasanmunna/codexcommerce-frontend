import Quote from "@/components/Segments/Quote/Quote";
import {graphSqlSecret} from "@/helpers/env";
import {encrypt, formatAppSettings} from "@/helpers/helper";
import {getRuntimeBaseUrls} from "@/helpers/getRuntimeBaseUrls";
import {headers} from "next/headers";
import Login from "@/components/Segments/Login/Login";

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

export default async function LoginPage() {
    const {apiBase, fileBase} = getRuntimeBaseUrls(headers)
    const appSettingData = await getAppSettings(apiBase);

    let appSettings = null

    if(appSettingData?.success) {
        appSettings = formatAppSettings(appSettingData.data.appSetting, ['logo', 'sidebar', 'login_register'])
    }
    return (
        <div>
            <Login className={`bg-gray-100/50 py-[60px] ${appSettings.sidebar.status === "active" ? "" : ""}`} appSettings={appSettings}/>
        </div>
    );
}