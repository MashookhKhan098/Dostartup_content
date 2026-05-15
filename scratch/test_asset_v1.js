const CMS_URL = "https://cms.dostartup.in";
const TOKEN = "API-217623942d11b9d6bc4576ea8b24b3809bea14eb";

async function test() {
  const assetId = "6a06d29e921af3c7390ba66b"; 
  const url = `${CMS_URL}/api/assets/${assetId}?token=${TOKEN}`;
  try {
    const res = await fetch(url);
    if (res.status === 200) {
        const data = await res.json();
        console.log(`Asset Info (v1):`, JSON.stringify(data, null, 2));
    } else {
        console.log(`Asset URL: ${url}`);
        console.log(`Status: ${res.status} ${res.statusText}`);
    }
  } catch (e) {
    console.error(`Error:`, e.message);
  }
}

test();
