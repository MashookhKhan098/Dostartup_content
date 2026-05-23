import { NextRequest, NextResponse } from "next/server";

const COCKPIT_BASE_URL = "https://cms.dostartup.in";
const COCKPIT_API_KEY = process.env.NEXT_PUBLIC_COCKPIT_API_KEY || "API-217623942d11b9d6bc4576ea8b24b3809bea14eb";

export async function GET(request: NextRequest) {
  try {
    console.log("[API/jobs] Starting request...");
    console.log(`[API/jobs] API_KEY: ${COCKPIT_API_KEY ? "SET" : "MISSING"}`);

    // Fetch from both jobs and internship collections
    let allItems: Record<string, unknown>[] = [];
    const collections = ["jobs", "internship"];
    
    for (const collection of collections) {
      const url = new URL(
        `/api/content/items/${collection}`,
        COCKPIT_BASE_URL
      );
      
      if (COCKPIT_API_KEY) {
        url.searchParams.set("token", COCKPIT_API_KEY);
      }

      const fullUrl = url.toString();
      console.log(`[API/jobs] Fetching from collection: ${collection}`);

      try {
        const response = await fetch(fullUrl, {
          headers: {
            "Content-Type": "application/json",
          },
        });

        console.log(`[API/jobs] Response status for ${collection}: ${response.status}`);

        if (response.ok) {
          const data = await response.text();
          
          // Try to parse as JSON
          try {
            const jsonData = JSON.parse(data);
            let items: Record<string, unknown>[] = [];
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
            
            const taggedItems = items.map(item => ({
              ...item,
              _collection: collection,
              _source: collection,
              type: item.type || (collection === "internship" ? "intern" : "job")
            }));
            
            console.log(`[API/jobs] Parsed ${taggedItems.length} items from ${collection}`);
            allItems = allItems.concat(taggedItems);
          } catch (parseError) {
            console.error(`[API/jobs] Failed to parse JSON from ${collection}`);
          }
        }
      } catch (fetchError) {
        console.error(`[API/jobs] Error fetching ${collection}:`, fetchError);
      }
    }

    const items = allItems.map((item) => ({
      ...item,
      type: item.type || (item._collection === "internship" || item._source === "internship" ? "intern" : "job"),
    }));
    console.log(`[API/jobs] Total combined items: ${items.length}`);

    return NextResponse.json({ items });
  } catch (error) {
    console.error("[API/jobs] ERROR:", error instanceof Error ? error.message : String(error));
    console.error("[API/jobs] Full stack:", error);
    return NextResponse.json({ items: [], error: error instanceof Error ? error.message : "Unknown error" }, { status: 500 });
  }
}


