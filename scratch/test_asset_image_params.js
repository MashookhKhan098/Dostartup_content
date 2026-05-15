const CMS_URL = "https://cms.dostartup.in";
const TOKEN = "API-217623942d11b9d6bc4576ea8b24b3809bea14eb";

async function test() {
  const assetId = "6a06d29e921af3c7390ba66b"; 
  const url = `${CMS_URL}/api/assets/image/${assetId}?token=${TOKEN}&m=bestFit&w=800`;
  try {
    const res = await fetch(url, { method: 'HEAD' });
    console.log(`Asset Image URL: ${url}`);
    console.log(`Status: ${res.status} ${res.statusText}`);
    console.log(`Content-Type: ${res.headers.get('content-type')}`);
  } catch (e) {
    console.error(`Error:`, e.message);
  }
}

test();
