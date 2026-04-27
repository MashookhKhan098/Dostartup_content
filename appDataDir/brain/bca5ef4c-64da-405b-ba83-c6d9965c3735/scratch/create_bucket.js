// One-time setup: Create the blog-images bucket in Supabase Storage
// Run: node create_bucket.js

const SUPABASE_URL = "https://rvxaaduqeplfputxmlzv.supabase.co";
const SERVICE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJ2eGFhZHVxZXBsZnB1dHhtbHp2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzUyMDIwNDEsImV4cCI6MjA5MDc3ODA0MX0.lwYeJJ-rg4Q7CJluj8rTOYTiWGG-GPaRbjFMing7soU";

async function setup() {
  console.log("Creating blog-images bucket in Supabase...");
  
  const res = await fetch(`${SUPABASE_URL}/storage/v1/bucket`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${SERVICE_KEY}`,
      'apikey': SERVICE_KEY,
    },
    body: JSON.stringify({
      id: 'blog-images',
      name: 'blog-images',
      public: true,
      file_size_limit: 10485760, // 10MB
      allowed_mime_types: ['image/jpeg', 'image/png', 'image/webp', 'image/gif']
    })
  });
  
  const data = await res.text();
  console.log(`Status: ${res.status}`);
  console.log(`Response: ${data}`);
  
  if (res.ok || res.status === 409) {
    console.log("\n✅ Bucket ready! Now testing upload...");
    
    // Test upload with a tiny image
    const pngBase64 = 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwADhQGAWjR9awAAAABJRU5ErkJggg==';
    const binaryStr = atob(pngBase64);
    const bytes = new Uint8Array(binaryStr.length);
    for (let i = 0; i < binaryStr.length; i++) bytes[i] = binaryStr.charCodeAt(i);
    
    const uploadRes = await fetch(`${SUPABASE_URL}/storage/v1/object/blog-images/test-${Date.now()}.png`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${SERVICE_KEY}`,
        'apikey': SERVICE_KEY,
        'Content-Type': 'image/png',
      },
      body: bytes,
    });
    
    const uploadData = await uploadRes.text();
    console.log(`Upload test Status: ${uploadRes.status}`);
    console.log(`Upload test Response: ${uploadData}`);
    
    if (uploadRes.ok) {
      const parsed = JSON.parse(uploadData);
      const publicUrl = `${SUPABASE_URL}/storage/v1/object/public/blog-images/${parsed.Key?.split('/').pop() || 'test.png'}`;
      console.log(`\n✅ Upload works! Sample URL: ${publicUrl}`);
    }
  }
}

setup().catch(console.error);
