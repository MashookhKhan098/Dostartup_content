const CMS_URL = "https://cms.dostartup.in";
const TOKEN = "API-217623942d11b9d6bc4576ea8b24b3809bea14eb";

async function test() {
  const coll = 'careerslides';
  try {
    const res = await fetch(`${CMS_URL}/api/content/items/${coll}?token=${TOKEN}&populate=1`);
    const data = await res.json();
    if (Array.isArray(data) && data.length > 0) {
      console.log(`Example with populate=1:`, JSON.stringify(data[0], null, 2));
    }
  } catch (e) {
    console.error(`Error:`, e.message);
  }
}

test();
