import parse from 'html-react-parser';
import {getRuntimeBaseUrls} from "@/helpers/getRuntimeBaseUrls";
import {headers} from "next/headers";
import {formatAppSettings} from "@/helpers/helper";

export const getSignleContent = async (slug, apiBase) => {

    try {

        const res = await fetch(`${apiBase}/page/${slug}`, {next: { revalidate: 600 }});
        return res.json();

    }
    catch(error){
        console.log(error)

        return null;
    }
}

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


export default async function usefulDynamicPages({params}) {
    const {slug} = params;
    const {apiBase, fileBase} = getRuntimeBaseUrls(headers)
    const getSingleContentData = await getSignleContent(slug, apiBase)
    const appSettingData = await getAppSettings(apiBase);

    let appSettings = null

    if(appSettingData?.success) {
        appSettings = formatAppSettings(appSettingData.data.appSetting, ['sidebar'])
    }


    return (
        <div className={`bg-gray-100/50 ${appSettings.sidebar.status === "active" ? "mt-[117px]" : ""}`}>
            <div className="container py-[80px]">
                <h1 className="text-3xl font-bold text-center">{getSingleContentData?.data?.page?.name}</h1>
                <div className="p-4 whitespace-pre-line text-[18px]">
                    {parse(getSingleContentData?.data?.page?.content)}
                </div>
            </div>
        </div>
    );
}