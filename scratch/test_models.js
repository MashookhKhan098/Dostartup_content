const CMS_URL = "https://cms.dostartup.in";
const TOKEN = "API-217623942d11b9d6bc4576ea8b24b3809bea14eb";

async function test() {
  try {
    const res = await fetch(`${CMS_URL}/api/content/models?token=${TOKEN}`);
    const data = await res.json();
    console.log(`Models:`, JSON.stringify(data, null, 2));
  } catch (e) {
    console.error(`Error:`, e.message);
  }
}

test();
