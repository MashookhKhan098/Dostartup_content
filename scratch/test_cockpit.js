const CMS_URL = "https://cms.dostartup.in";
const TOKEN = "API-217623942d11b9d6bc4576ea8b24b3809bea14eb";

async function test() {
  const collections = ['internship', 'Job', 'careerslides', 'careerslider'];
  for (const coll of collections) {
    try {
      const res = await fetch(`${CMS_URL}/api/content/items/${coll}?token=${TOKEN}`);
      const data = await res.json();
      console.log(`Collection: ${coll}, Found: ${Array.isArray(data) ? data.length : (data?.entries?.length || 0)}`);
      if (Array.isArray(data) && data.length > 0) {
        console.log(`Example:`, JSON.stringify(data[0], null, 2));
      }
    } catch (e) {
      console.error(`Collection: ${coll}, Error:`, e.message);
    }
  }
}

test();
