const CMS_URL = "https://cms.dostartup.in";
const TOKEN = "API-217623942d11b9d6bc4576ea8b24b3809bea14eb";

async function test() {
  const coll = 'careerslides';
  try {
    const res = await fetch(`${CMS_URL}/api/content/items/${coll}?token=${TOKEN}`);
    const data = await res.json();
    if (Array.isArray(data) && data.length > 0) {
      const id = data[0]._id;
      const itemRes = await fetch(`${CMS_URL}/api/content/item/${coll}/${id}?token=${TOKEN}`);
      const itemData = await itemRes.json();
      console.log(`Single Item Fetch:`, JSON.stringify(itemData, null, 2));
    }
  } catch (e) {
    console.error(`Error:`, e.message);
  }
}

test();
