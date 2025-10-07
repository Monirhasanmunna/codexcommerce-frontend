import Address from "@/components/Segments/Address/Address";
import {formatAppSettings} from "@/helpers/helper";
import {getRuntimeBaseUrls} from "@/helpers/getRuntimeBaseUrls";
import {headers} from "next/headers";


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

export default async function AddressPage() {

    const {apiBase, fileBase} = getRuntimeBaseUrls(headers)

    const appSettingData = await getAppSettings(apiBase);
    const appSettings = appSettingData?.success ?
        formatAppSettings(
            appSettingData.data.appSetting,
            ['address','sidebar','address_modal']
        )
        : null

    return (
        <Address className={`container mx-auto ${appSettings.sidebar.status === "active" ? "" : ""}`} appSettings={appSettings} />
    );
}