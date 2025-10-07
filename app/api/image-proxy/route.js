export async function GET(req) {
    const { searchParams } = new URL(req.url);
    const imageUrl = searchParams.get('imageUrl');

    if (!imageUrl) {
        return new Response(JSON.stringify({ error: 'Missing imageUrl' }), {
            status: 400,
            headers: { 'Content-Type': 'application/json' },
        });
    }

    try {
        const response = await fetch(imageUrl);

        if (!response.ok) {
            throw new Error(`Fetch failed: ${response.status}`);
        }

        const contentType = response.headers.get('content-type') || 'image/*';
        const buffer = await response.arrayBuffer();

        return new Response(Buffer.from(buffer), {
            headers: {
                'Content-Type': contentType,
                'Cache-Control': 'public, max-age=31536000',
            },
        });
    } catch (error) {
        console.error(error);
        return new Response(JSON.stringify({ error: 'Image fetch failed' }), {
            status: 500,
            headers: { 'Content-Type': 'application/json' },
        });
    }
}
