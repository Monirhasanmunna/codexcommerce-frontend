// app/layout.js or app/layout.tsx
import { Lato } from 'next/font/google';
import '../globals.css';
import StoreProvider from '@/app/StoreProvider';
import { getRuntimeBaseUrls } from '@/helpers/getRuntimeBaseUrls';
import { formatAppSettings } from '@/helpers/helper';
import { headers } from 'next/headers';

const lato = Lato({ subsets: ['latin'], weight: ['400', '700'] });

export async function generateMetadata() {
    const { apiBase, fileBase } = getRuntimeBaseUrls(headers);

    try {
        const res = await fetch(`${apiBase}/app-setting/list?page=1&length=250`, {
            next: { revalidate: 300 },
        });

        const appSettingData = await res.json();

        const appSettings = appSettingData?.success
            ? formatAppSettings(appSettingData.data.appSetting, ['favicon', 'app_name', 'data_layer'])
            : null;

        return {
            title: appSettings?.app_name?.content ?? 'Default Title',
            description: appSettings?.app_name?.content ?? '',
            icons: {
                icon: appSettings?.favicon?.path
                    ? `${fileBase.replace(/\/$/, '')}/${appSettings?.favicon?.path}?v=${Date.now()}`
                    : '/images/logo.png',
            },
        };
    } catch (error) {
        console.log(error);
        return {
            title: 'Fallback Title',
            description: 'Fallback Description',
        };
    }
}

export default function RootLayout({ children }) {
    return (
        <html lang="en">
        <body className={lato.className}>
        <StoreProvider>
            {children}
        </StoreProvider>
        </body>
        </html>
    );
}
