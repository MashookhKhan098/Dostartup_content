const CMS_URL = "https://cms.dostartup.in";
const TOKEN = "API-217623942d11b9d6bc4576ea8b24b3809bea14eb";

async function test() {
  const assetId = "6a06d29e921af3c7390ba66b"; 
  const url = `${CMS_URL}/api/assets/asset/${assetId}`;
  try {
    const res = await fetch(url, {
      headers: {
        'Authorization': `Bearer ${TOKEN}`
      }
    });
    const data = await res.json();
    console.log(`Asset Info (Bearer):`, JSON.stringify(data, null, 2));
  } catch (e) {
    console.error(`Error:`, e.message);
  }
}

test();
