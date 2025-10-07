import {getRuntimeBaseUrls} from "@/helpers/getRuntimeBaseUrls";
import {headers} from "next/headers";

export default function robots() {
    const { siteUrl, apiBase } = getRuntimeBaseUrls(headers);
    return {
        rules: {
            userAgent: '*',
            allow: '*',
            disallow: ["/checkout", "/orders", "/profile","/address"],
        },
        sitemap: `${siteUrl}/sitemap.xml`,
    }
}