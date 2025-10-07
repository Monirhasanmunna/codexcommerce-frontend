
import {graphSqlSecret} from "@/helpers/env";
import {encrypt, formatAppSettings} from "@/helpers/helper";
import {getRuntimeBaseUrls} from "@/helpers/getRuntimeBaseUrls";
import {headers} from "next/headers";
import Orders from "@/components/Segments/Orders/Orders";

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

export default async function OrdersPage() {
    const {apiBase, fileBase} = getRuntimeBaseUrls(headers)
    const appSettingData = await getAppSettings(apiBase);

    let appSettings = null

    if(appSettingData?.success) {
        appSettings = formatAppSettings(appSettingData.data.appSetting, ['logo', 'sidebar', 'orders'])
    }
    return (
        <div>
            <Orders className={`${appSettings.sidebar.status === "active" ? "" : ""}`} appSettings={appSettings}/>
        </div>
    );
}