import Checkout from "@/components/Segments/Checkout2/Checkout";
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

const fetchDeliveryCharges = async (apiBase) => {

    try {
        const res = await fetch(`${apiBase}/delivery-location-type/list?page=1&length=100`, {next: { revalidate: 200 }});
        return res.json();
    }
    catch(error){
        console.log(error)
        return null;
    }
}


export default async function CheckoutPage() {
    const {apiBase, fileBase} = getRuntimeBaseUrls(headers)

    const appSettingData = await getAppSettings(apiBase);
    const deliveryChargesData = await fetchDeliveryCharges(apiBase);

    const appSettings = appSettingData?.success ?
        formatAppSettings(
            appSettingData.data.appSetting,
            ['delivery_charges', 'address', 'checkout','sidebar','address_modal', 'coupon', 'facebook_pixel']
        )
        : null

    return appSettings && deliveryChargesData? (
        <div>
            {/*<Checkout/>*/}
            <Checkout className={`bg-[#F6F6F6] overflow-x-hidden  ${appSettings.sidebar.status === "active" ? "" : ""}`} appSettings={appSettings} apiBase={apiBase} deliveryChargesData={deliveryChargesData?.data.deliveryLocationTypes}/>
        </div>
    )
    : <></>;
}