import { NextResponse } from 'next/server';

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const CMS_URL = process.env.NEXT_PUBLIC_COCKPIT_URL || "https://cms.dostartup.in";
    const TOKEN = process.env.NEXT_PUBLIC_COCKPIT_API_KEY || "";
    const { id } = params;

    // Fetch the single blog item from Cockpit server-side
    const res = await fetch(`${CMS_URL}/api/content/item/blogs/${id}?token=${TOKEN}`, {
      cache: 'no-store',
    });

    if (!res.ok) {
      return NextResponse.json({ error: 'Blog not found' }, { status: 404 });
    }

    // Stream the response body directly to the client without re-serializing
    // This avoids memory issues with large base64 strings
    const body = res.body;
    if (!body) {
      return NextResponse.json({ error: 'Empty response from CMS' }, { status: 500 });
    }

    return new Response(body, {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
        'Cache-Control': 'no-store',
      },
    });
  } catch (error: any) {
    console.error('Blog proxy error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
