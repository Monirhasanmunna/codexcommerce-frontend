import React from "react";
import OrderDetails from "@/components/Segments/OrderDetails/OrderDetails";
import {formatAppSettings} from "@/helpers/helper";
import {getRuntimeBaseUrls} from "@/helpers/getRuntimeBaseUrls";
import {headers} from "next/headers";
import SimpleOrderDetails from "@/components/Segments/OrderDetails/SimpleOrderDetails/SimpleOrderDetails";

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

export default async function OrderDetailsPage({params}) {
    const {id} = params;

    const {apiBase, fileBase} = getRuntimeBaseUrls(headers)

    const appSettingData = await getAppSettings(apiBase);

    let appSettings = null

    if(appSettingData?.success){
        appSettings = formatAppSettings(appSettingData.data.appSetting, ['logo','contact_info','social_links', 'review', 'sidebar', 'order_details', 'review_modal'])
    }


    return (
        <>
            {appSettings?.order_details?.layout?.type === "detailed" ?
                <OrderDetails className={`${appSettings?.sidebar?.status === "active" ? "" : ""}`} id={id} appSettings={appSettings}/>
                :<></>
            }

            {appSettings?.order_details?.layout?.type === "minimalistic" ?
                <SimpleOrderDetails className={`${appSettings?.sidebar?.status === "active" ? "" : ""}`} id={id} appSettings={appSettings}/>
                :<></>

            }
        </>
    )
}