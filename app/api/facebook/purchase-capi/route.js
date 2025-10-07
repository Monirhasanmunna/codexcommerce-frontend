import { NextResponse } from 'next/server';
import { getAppSettings } from "@/helpers/server-helpers";

export async function POST(request) {
    try {
        const body = await request.json();
        const { event_id, order_id, items, value, user_data, pixelId, accessToken, apiBase } = body;

        // const appSettings = await getAppSettings(['facebook_pixel']);
        // const pixelId = appSettings?.facebook_pixel?.pixel_id;
        // const accessToken = appSettings?.facebook_pixel?.access_token;

        if (!pixelId || !accessToken) {
            return NextResponse.json({ error: 'Facebook Pixel ID or Access Token is not configured' }, { status: 500 });
        }

        const eventData = {
            data: [
                {
                    event_name: 'Purchase',
                    event_time: Math.floor(Date.now() / 1000),
                    event_id: event_id,
                    event_source_url: request.url,
                    action_source: 'website',
                    user_data: {
                        client_ip_address: request.headers.get('x-forwarded-for') ?? '127.0.0.1',
                        client_user_agent: request.headers.get('user-agent'),
                        fbc: request.cookies.get('_fbc')?.value,
                        fbp: request.cookies.get('_fbp')?.value,
                        ...user_data
                    },
                    custom_data: {
                        currency: 'BDT',
                        value: value,
                        order_id: order_id,
                        contents: items.map(item => ({
                            id: item.product.id,
                            quantity: item.quantity,
                            item_price: item.product_variation.regular_price
                        })),
                    },
                },
            ],
        };

        const response = await fetch(
            `https://graph.facebook.com/v19.0/${pixelId}/events?access_token=${accessToken}`,
            {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(eventData),
            }
        );

        const responseData = await response.json();

        if (!response.ok) {
            console.error('Facebook CAPI Error:', responseData);
            return NextResponse.json({ error: 'Failed to send event to Facebook CAPI', details: responseData }, { status: 500 });
        }

        return NextResponse.json({ success: true, data: responseData });

    } catch (error) {
        console.error('CAPI Route Error:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}