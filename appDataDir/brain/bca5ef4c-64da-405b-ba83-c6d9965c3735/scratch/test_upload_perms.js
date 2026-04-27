const TOKEN = "API-217623942d11b9d6bc4576ea8b24b3809bea14eb";
const CMS_URL = "https://cms.dostartup.in";

const pngBase64 = 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwADhQGAWjR9awAAAABJRU5ErkJggg==';

async function probe() {
  const binaryStr = atob(pngBase64);
  const bytes = new Uint8Array(binaryStr.length);
  for (let i = 0; i < binaryStr.length; i++) bytes[i] = binaryStr.charCodeAt(i);
  const blob = new Blob([bytes], { type: 'image/png' });

  console.log("=== Testing ALL possible Cockpit upload paths ===\n");

  // All known Cockpit (v1, v2, v3 CMS) upload endpoints
  const uploadPaths = [
    `/api/assets/upload`,
    `/api/system/assets/upload`,
    `/api/files/upload`,
    `/api/media/upload`,
    `/assets/upload`,
    `/cockpit/assets/upload`,
  ];

  for (const path of uploadPaths) {
    const fd = new FormData();
    fd.append('files[]', blob, 'test.png');
    const url = `${CMS_URL}${path}?token=${TOKEN}`;
    const r = await fetch(url, { method: 'POST', body: fd });
    const t = await r.text();
    const isJSON = t.trim().startsWith('{') || t.trim().startsWith('[');
    console.log(`POST ${path} -> ${r.status} | ${isJSON ? t.slice(0, 200) : '(HTML/other)'}`);
  }
  
  console.log("\n=== Testing GET paths to find working endpoints ===\n");
  const getPaths = [
    `/api/content/items/blogs`,       // Known working
    `/api/content/collections`,
    `/api/system/info`,
    `/api/system`,
    `/api/utils`,
    `/api`,
  ];
  for (const path of getPaths) {
    const r = await fetch(`${CMS_URL}${path}?token=${TOKEN}`);
    const t = await r.text();
    const isJSON = t.trim().startsWith('{') || t.trim().startsWith('[');
    console.log(`GET  ${path} -> ${r.status} | ${isJSON ? t.slice(0, 120) : '(HTML)'}`);
  }
}

probe().catch(console.error);
