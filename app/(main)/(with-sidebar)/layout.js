// app/layout.js or app/layout.tsx
import { Lato, Poppins } from 'next/font/google';
import '../../globals.css';
import Navbar from '@/components/Segments/Common/Header/Navbar';
import FloatingWhatsappBtn from '@/components/Utilities/FloatingWhatsappBtn/FloatingWhatsappBtn';
import Script from 'next/script';
import { headers } from 'next/headers';
import Footer1 from '@/components/Segments/Common/Footer/Footer1';
import {encrypt, formatAppSettings} from '@/helpers/helper';
import { getRuntimeBaseUrls } from '@/helpers/getRuntimeBaseUrls';
import StoreProvider from '@/app/StoreProvider';
import SidebarDefaultMenu from "@/components/Segments/Sidebar/SidebarDefaultMenu/SidebarDefaultMenu";
import SidebarCategories from "@/components/Segments/Sidebar/SidebarCategories/SidebarCategories";
import {graphSqlSecret} from "@/helpers/env";
import SidebarCategoryDrawerBtn from "@/components/Segments/Sidebar/SidebarCategoryDrawer/SidebarCategoryDrawerBtn";
import DefaultMenuDropdown from "@/components/Segments/Sidebar/SidebarDefaultMenu/DefaultMenuDropdown";
import MainSidebar from "@/components/Segments/Sidebar/MainSidebar/MainSidebar";
import MobileSidebar from "@/components/Segments/Sidebar/MobileSidebar/MobileSidebar";
import Footer2 from "@/components/Segments/Common/Footer/Footer2";
import Footer3 from "@/components/Segments/Common/Footer/Footer3";

const lato = Lato({ subsets: ['latin'], weight: ['400', '700'] });
const poppins = Poppins({ subsets: ['latin'], weight: ['400', '700'] });

export async function generateMetadata() {
    // const host = headers().get('host');
    const { apiBase, fileBase } = getRuntimeBaseUrls(headers);

    const res = await fetch(`${apiBase}/app-setting/list?page=1&length=250`, {
        next: { revalidate: 200 },
    });

    const appSettingData = await res.json();
    const appSettings = appSettingData?.success
        ? formatAppSettings(appSettingData.data.appSetting, [
            'favicon',
            'app_name',
            'social_links',
            'contact_info',
            'data_layer',
            'seo',
            'facebook_pixel'
        ])
        : null;

    const faviconUrl = appSettings?.favicon?.path
        ? `${fileBase.replace(/\/$/, "")}/${appSettings?.favicon?.path}?v=${Date.now()}`
        : "/images/logo.png";

    return {
        title: appSettings?.app_name?.content ?? 'Default Title',
        description: appSettings?.app_name?.content ?? '',
        keywords: '' ?? '',
        icons: {
            icon: faviconUrl,
        },
        appSettings, // ← we'll reuse it below
        fileBase,
    };
}

export default async function RootLayout({ children }) {
    const { apiBase, fileBase } = getRuntimeBaseUrls(headers);
    const metadata = await generateMetadata();

    let res = await fetch(`${apiBase}/app-setting/list?page=1&length=250`, {
        next: { revalidate: 200 },
    });

    const appSettingData = await res.json();
    const appSettings = appSettingData?.success
        ? formatAppSettings(appSettingData.data.appSetting, [
            'favicon',
            'app_name',
            'social_links',
            'contact_info',
            'data_layer',
            'sidebar',
            'home_page_mobile',
            'logo',
            'topbar',
            'footer',
            'facebook_pixel'
        ])
        : null;



    res = await fetch(`${apiBase}/category/list?page=1&length=250&graph={*,products(status=active).count}`, {next: { revalidate: 300 }});
    const categoryListResponse = await res.json();

    return appSettings ? (
            <html lang="en">
            <head>
                {appSettings?.data_layer?.gtm_tag && (
                    <Script id="gtm-script" strategy="afterInteractive">
                        {`
                    (function(w,d,s,l,i){
                      w[l]=w[l]||[];
                      w[l].push({'gtm.start': new Date().getTime(),event:'gtm.js'});
                      var f=d.getElementsByTagName(s)[0],
                          j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';
                      j.async=true;
                      j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;
                      f.parentNode.insertBefore(j,f);
                    })(window,document,'script','dataLayer','${appSettings?.data_layer?.gtm_tag}');
                  `}
                    </Script>
                )}
                {appSettings?.facebook_pixel?.pixel_id && (
                    <Script id="facebook-pixel" strategy="afterInteractive">
                        {`
                        !function(f,b,e,v,n,t,s)
                        {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
                        n.callMethod.apply(n,arguments):n.queue.push(arguments)};
                        if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
                        n.queue=[];t=b.createElement(e);t.async=!0;
                        t.src=v;s=b.getElementsByTagName(e)[0];
                        s.parentNode.insertBefore(t,s)}(window, document,'script',
                        'https://connect.facebook.net/en_US/fbevents.js');
                        fbq('init', '${appSettings.facebook_pixel.pixel_id}');
                        fbq('track', 'PageView');
                    `}
                    </Script>
                )}
            </head>
            <body className={poppins.className}>
            {appSettings?.data_layer?.gtm_tag && (
                <noscript>
                    <iframe
                        src={`https://www.googletagmanager.com/ns.html?id=${appSettings?.data_layer?.gtm_tag}`}
                        height="0"
                        width="0"
                        style={{ display: 'none', visibility: 'hidden' }}
                    ></iframe>
                </noscript>
            )}
            {/*{appSettings?.facebook_pixel?.pixel_id && (*/}
            {/*    <noscript>*/}
            {/*        <img height="1" width="1" style={{ display: 'none' }}*/}
            {/*            src={`https://www.facebook.com/tr?id=${appSettings.facebook_pixel.pixel_id}&ev=PageView&noscript=1`}*/}
            {/*        />*/}
            {/*    </noscript>*/}
            {/*)}*/}

            <StoreProvider>
                {
                    appSettings.sidebar.status === "active" ?
                        <div className="mb-[65px] md:mb-0">
                            <Navbar categoryListResponse={categoryListResponse} />
                            <div className="dashboardLayout mb-[70px] md:mb-0">
                                <div
                                    className={`hidden xl:block sidebar h-full w-[280px] p-[20px] border-r-2  border-gray-100 fixed left-0 z-30 bg-white overflow-y-scroll] ${appSettings.topbar.status === "active" ? "top-[117px]" : "top-[81px]"}`}
                                    style={{
                                        backgroundColor: appSettings.sidebar?.bg_color ?? "#ffffff",
                                        color: appSettings.sidebar?.text_color ?? "#000000"
                                    }}
                                >
                                    <MainSidebar categoryListResponse={categoryListResponse} appSettings={appSettings}/>
                                </div>
                                <div className={`xl:ml-[280px] mt-[160px] mainContent overflow-x-hidden ${appSettings.topbar.status === "active" ? "lg:mt-[118px] xl:mt-[117px]" : "lg:mt-[98px] xl:mt-[81px]"}`}>
                                    <MobileSidebar categoryListResponse={categoryListResponse} appSettings={appSettings}/>
                                        {children}
                                    {/*<Footer1 className="text-white text-sm border-t" />*/}
                                    <FloatingWhatsappBtn appSettings={appSettings}/>
                                    {!appSettings.footer.active_footer ?
                                        <Footer1 className="text-white text-sm border-t" />
                                        : appSettings.footer.active_footer == 1 ?
                                            <Footer1 className="text-white text-sm border-t" />
                                            : appSettings.footer.active_footer == 2 ?
                                                <Footer2 className="text-white text-sm border-t" />
                                                : appSettings.footer.active_footer == 3 ?
                                                    <Footer3 className="text-white text-sm border-t" />
                                                    : <></>

                                    }
                                </div>
                            </div>
                        </div>

                        : <div className="mb-[65px] md:mb-0">
                            <Navbar categoryListResponse={categoryListResponse} />
                                {children}
                            <FloatingWhatsappBtn appSettings={appSettings}/>
                            {!appSettings.footer.active_footer ?
                                <Footer1 className="text-white text-sm border-t" />
                                : appSettings.footer.active_footer == 1 ?
                                    <Footer1 className="text-white text-sm border-t" />
                                    : appSettings.footer.active_footer == 2 ?
                                        <Footer2 className="text-white text-sm border-t" />
                                        : appSettings.footer.active_footer == 3 ?
                                            <Footer3 className="text-white text-sm border-t" />
                                            : <></>

                            }
                            {/*<Footer1 className="text-white text-sm border-t" />*/}
                            {/*<Footer2 className="text-white text-sm border-t" />*/}
                        </div>
                }
            </StoreProvider>


            </body>
            </html>
        )
        : <></>
}
