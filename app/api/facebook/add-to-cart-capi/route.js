import { NextResponse } from 'next/server';
import { getRuntimeBaseUrls } from "@/helpers/getRuntimeBaseUrls";
import { graphSqlSecret } from "@/helpers/env";
import { encrypt } from "@/helpers/helper";
import { getAppSettings } from "@/helpers/server-helpers";

async function getProductDetails(productId, apiBase) {
    let graph = `{*,category{title},brand{*},variations{regular_price}}`;
    try {
        const res = await fetch(`${apiBase}/product/${productId}?graph=${encrypt(graph, graphSqlSecret)}`);
        return res.json();
    } catch (error) {
        console.log(error);
        return null;
    }
}

export async function POST(request) {
    try {
        const body = await request.json();
        const { event_id, product_id, quantity, pixelId, accessToken, apiBase } = body;
        // const { apiBase } = getRuntimeBaseUrls();
        //
        // const appSettings = await getAppSettings(['facebook_pixel']);
        // const pixelId = appSettings?.facebook_pixel?.pixel_id;
        // const accessToken = appSettings?.facebook_pixel?.access_token;

        if (!pixelId || !accessToken) {
            return NextResponse.json({ error: 'Facebook Pixel ID or Access Token is not configured' }, { status: 500 });
        }

        const productDetailsResponse = await getProductDetails(product_id, apiBase);

        if (!productDetailsResponse?.success || !productDetailsResponse.data.product) {
            return NextResponse.json({ error: 'Product not found' }, { status: 404 });
        }

        const product = productDetailsResponse.data.product;
        const variation = product.variations[0];

        const eventData = {
            data: [
                {
                    event_name: 'AddToCart',
                    event_time: Math.floor(Date.now() / 1000),
                    event_id: event_id,
                    event_source_url: request.url,
                    action_source: 'website',
                    user_data: {
                        client_ip_address: request.headers.get('x-forwarded-for') ?? '127.0.0.1',
                        client_user_agent: request.headers.get('user-agent'),
                    },
                    custom_data: {
                        content_ids: [product.id],
                        content_name: product.name,
                        content_category: product.category.title,
                        content_brand: product.brand ? product.brand.name : 'N/A',
                        currency: 'BDT',
                        value: variation.regular_price * quantity,
                        contents: [{
                            id: product.id,
                            quantity: quantity,
                            item_price: variation.regular_price
                        }]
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