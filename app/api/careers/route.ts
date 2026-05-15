import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const CMS_URL = process.env.NEXT_PUBLIC_COCKPIT_URL || "https://cms.dostartup.in";
    const TOKEN = process.env.NEXT_PUBLIC_COCKPIT_API_KEY || "";

    // Fetch from Cockpit
    const [internshipsRes, jobsRes, slidesRes] = await Promise.all([
      fetch(`${CMS_URL}/api/content/items/internship?token=${TOKEN}`, { cache: 'no-store' }),
      fetch(`${CMS_URL}/api/content/items/jobs?token=${TOKEN}`, { cache: 'no-store' }),
      fetch(`${CMS_URL}/api/content/items/careerslides?token=${TOKEN}`, { cache: 'no-store' })
    ]);

    const internshipsData = await internshipsRes.json();
    const jobsData = await jobsRes.json();
    const slidesData = await slidesRes.json();

    const internshipsRaw = Array.isArray(internshipsData) ? internshipsData : (internshipsData?.entries || []);
    const jobsRaw = Array.isArray(jobsData) ? jobsData : (jobsData?.entries || []);
    const slidesRaw = Array.isArray(slidesData) ? slidesData : (slidesData?.entries || []);

    const resolveImage = async (img: any) => {
      if (!img) return null;
      
      // Case 1: img is a string (possibly assets://ID)
      if (typeof img === 'string') {
        if (img.startsWith('assets://')) {
          const id = img.replace('assets://', '');
          try {
            const assetRes = await fetch(`${CMS_URL}/api/assets/${id}?token=${TOKEN}`, { cache: 'force-cache' });
            if (assetRes.ok) {
              const asset = await assetRes.json();
              if (asset.path) {
                return `${CMS_URL}/storage/uploads${asset.path.startsWith('/') ? asset.path : '/' + asset.path}`;
              }
            }
          } catch (e) {
            console.error(`[ASSET] Resolution failed for ${id}:`, e);
          }
          return null;
        }
        if (img.startsWith('http')) return img;
        return `${CMS_URL}/storage/uploads${img.startsWith('/') ? img : '/' + img}`;
      }
      
      // Case 2: img is an object with path (standard Cockpit image field)
      if (img.path) {
        return `${CMS_URL}/storage/uploads${img.path.startsWith('/') ? img.path : '/' + img.path}`;
      }
      
      return null;
    };

    const [internships, jobs, slides] = await Promise.all([
      Promise.all(internshipsRaw.map(async (item: any) => ({
        id: item._id,
        jobId: item["internship id"] || item.jobId || "",
        title: item["Internship title"] || item.title || "",
        domain: item.domain || "Internship",
        type: "intern",
        imageUrl: await resolveImage(item.image),
        description: item["Internship description"] || item.description || "",
        eligibility: item.Eligibility || item.eligibility || "",
        growthPath: item["growth path"] || item.growthPath || "",
        workMode: Array.isArray(item["work mode"]) ? item["work mode"].join(", ") : (item.workMode || "")
      }))),
      Promise.all(jobsRaw.map(async (item: any) => ({
        id: item._id,
        jobId: item["Job id"] || item.jobId || item.job_id || "",
        title: item["Job Title"] || item.title || item.job_title || "",
        domain: item.domain || "Job",
        type: "job",
        imageUrl: await resolveImage(item.image),
        description: item["Job Discription"] || item.description || item.job_description || "",
        eligibility: item.Eligibility || item.eligibility || "",
        growthPath: item["growth path"] || item.growthPath || "",
        workMode: Array.isArray(item["work mode"]) ? item["work mode"].join(", ") : (item.workMode || "")
      }))),
      Promise.all(slidesRaw.map(async (item: any) => ({
        id: item._id,
        title: item.Title || item.title || "",
        description: item.Description || item.description || "",
        imageUrl: await resolveImage(item.image) || item.imageUrl || "",
        role: item.role || "Hiring"
      })))
    ]);

    return NextResponse.json({ internships, jobs, slides });
  } catch (error: any) {
    console.error('Careers API error:', error);
    return NextResponse.json({ internships: [], jobs: [], slides: [] }, { status: 200 });
  }
}
