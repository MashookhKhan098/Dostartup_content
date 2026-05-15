const CMS_URL = "https://cms.dostartup.in";
const TOKEN = "API-217623942d11b9d6bc4576ea8b24b3809bea14eb";

async function resolveImage(img) {
  if (!img) return null;
  if (typeof img === 'string') {
    if (img.startsWith('assets://')) {
      const id = img.replace('assets://', '');
      try {
        const assetRes = await fetch(`${CMS_URL}/api/assets/${id}?token=${TOKEN}`);
        if (assetRes.ok) {
          const asset = await assetRes.json();
          if (asset.path) {
            return `${CMS_URL}/storage/uploads${asset.path.startsWith('/') ? asset.path : '/' + asset.path}`;
          }
        }
      } catch (e) {
        console.error(`[ASSET] Resolution failed for ${id}:`, e.message);
      }
      return null;
    }
    if (img.startsWith('http')) return img;
    return `${CMS_URL}/storage/uploads${img.startsWith('/') ? img : '/' + img}`;
  }
  if (img.path) {
    return `${CMS_URL}/storage/uploads${img.path.startsWith('/') ? img.path : '/' + img.path}`;
  }
  return null;
}

async function test() {
  const images = [
    "assets://6a06d29e921af3c7390ba66b", // internship
    { path: "/2026/05/15/ai_uid_6a06d31b8f3f2.jpg" } // jobs
  ];
  for (const img of images) {
    const url = await resolveImage(img);
    console.log(`Resolved:`, url);
  }
}

test();
