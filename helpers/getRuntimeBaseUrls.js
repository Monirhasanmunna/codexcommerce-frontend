import {baseUrls} from "@/helpers/env";

export const getRuntimeBaseUrls = (headers = null) => {
    let hostname = 'default'
    if (typeof window !== 'undefined') {
        hostname = window.location.hostname;
    }
    else if (headers) {
        const headersList = headers();
        hostname =
            headersList.get("x-forwarded-host") ||
            headersList.get("host") ||
            "default";
    }

    hostname = hostname.split(':')[0].toLowerCase();


    return baseUrls[hostname] ?? baseUrls['default'];
}

