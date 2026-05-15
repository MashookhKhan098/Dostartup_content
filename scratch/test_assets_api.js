const CMS_URL = "https://cms.dostartup.in";
const TOKEN = "API-217623942d11b9d6bc4576ea8b24b3809bea14eb";

async function test() {
  try {
    const res = await fetch(`${CMS_URL}/api/assets/items?token=${TOKEN}`);
    const data = await res.json();
    console.log(`Assets found:`, data.length);
    if (data.length > 0) {
      console.log(`Example Asset:`, JSON.stringify(data[0], null, 2));
    }
  } catch (e) {
    console.error(`Error:`, e.message);
  }
}

test();
