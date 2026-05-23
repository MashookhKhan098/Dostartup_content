import { NextRequest, NextResponse } from "next/server";

const COCKPIT_BASE_URL = "https://cms.dostartup.in";
const COCKPIT_API_KEY = process.env.NEXT_PUBLIC_COCKPIT_API_KEY || "API-217623942d11b9d6bc4576ea8b24b3809bea14eb";

export async function GET(request: NextRequest) {
  try {
    console.log("[API/testimonials-videos] Starting request...");
    console.log(`[API/testimonials-videos] API_KEY: ${COCKPIT_API_KEY ? "SET" : "MISSING"}`);

    const url = new URL(
      `/api/content/items/testimonialvideo`,
      COCKPIT_BASE_URL
    );
    
    if (COCKPIT_API_KEY) {
      url.searchParams.set("token", COCKPIT_API_KEY);
    }

    const fullUrl = url.toString();
    console.log(`[API/testimonials-videos] Fetching from: ${fullUrl}`);

    const response = await fetch(fullUrl, {
      headers: {
        "Content-Type": "application/json",
      },
    });

    console.log(`[API/testimonials-videos] Response status: ${response.status}`);

    if (!response.ok) {
      const errorText = await response.text();
      console.error(`[API/testimonials-videos] Cockpit error response: ${errorText}`);
      return NextResponse.json({ items: [] });
    }

    const data = await response.text();
    console.log(`[API/testimonials-videos] Raw response (first 500 chars):`, data.substring(0, 500));

    // Try to parse as JSON
    let items = [];
    try {
      const jsonData = JSON.parse(data);
      if (Array.isArray(jsonData)) {
        items = jsonData;
      } else if (jsonData.entries && Array.isArray(jsonData.entries)) {
        items = jsonData.entries;
      } else if (jsonData.items && Array.isArray(jsonData.items)) {
        items = jsonData.items;
      } else if (jsonData.docs && Array.isArray(jsonData.docs)) {
        items = jsonData.docs;
      } else if (jsonData.data && Array.isArray(jsonData.data)) {
        items = jsonData.data;
      }
    } catch (parseError) {
      console.error("[API/testimonials-videos] Failed to parse JSON response. Response appears to be HTML/error page.");
    }

    console.log(`[API/testimonials-videos] Parsed ${items.length} items`);

    return NextResponse.json({ items });
  } catch (error) {
    console.error("[API/testimonials-videos] ERROR:", error instanceof Error ? error.message : String(error));
    console.error("[API/testimonials-videos] Full stack:", error);
    return NextResponse.json({ items: [], error: error instanceof Error ? error.message : "Unknown error" }, { status: 500 });
  }
}
