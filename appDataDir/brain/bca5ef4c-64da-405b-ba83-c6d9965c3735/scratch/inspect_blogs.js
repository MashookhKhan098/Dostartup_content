const TOKEN = "API-217623942d11b9d6bc4576ea8b24b3809bea14eb";
const CMS_URL = "https://cms.dostartup.in";

async function check() {
  // Get the latest blog ID first
  const res = await fetch(`${CMS_URL}/api/content/items/blogs?token=${TOKEN}`);
  const data = await res.json();
  const blogs = Array.isArray(data) ? data : (data.entries || []);
  const latest = blogs.sort((a, b) => (b._created || 0) - (a._created || 0))[0];
  
  console.log("Latest blog ID:", latest._id, "Title:", latest.title);
  console.log("image_url length from /items:", String(latest.image_url || "").length);
  
  // Now try to fetch by single ID
  console.log("\nTrying /api/content/item/blogs/" + latest._id);
  const res2 = await fetch(`${CMS_URL}/api/content/item/blogs/${latest._id}?token=${TOKEN}`);
  console.log("Status:", res2.status);
  const data2 = await res2.json();
  console.log("Single fetch image_url length:", String(data2.image_url || "").length);
  console.log("Single fetch image_url preview:", String(data2.image_url || "").slice(0, 60));
}

check().catch(console.error);
