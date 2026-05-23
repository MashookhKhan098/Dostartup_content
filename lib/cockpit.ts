// ── Types ─────────────────────────────────────────────────────────────────────

export interface JobItem {
  id: string;
  jobId?: string;
  title: string;
  domain: string;
  type: "intern" | "job" | "volunteer";
  imageUrl?: string;
  description: string;
  eligibility?: string;
  growthPath?: string;
  workMode?: string;
  fileUrl?: string;
}

export interface JoinUsItem {
  id: string;
  title: string;
  description?: string;
  imageUrl: string;
  role?: string;
}

export interface Testimonial {
  id: string;
  image: string;
  name: string;
  role: string;
  message: string;
}

export interface TestimonialVideo {
  id: string;
  videolink: string;
}

// ── Cockpit Configuration ──────────────────────────────────────────────────────

const COCKPIT_BASE_URL = "https://cms.dostartup.in";
const COCKPIT_API_KEY = process.env.NEXT_PUBLIC_COCKPIT_API_KEY || "";

// ── Helper: Convert Cockpit asset URLs (Sync version - simple cases only) ──────

function convertAssetUrl(url: string | undefined | any): string {
  if (!url) return "";
  
  // If it's an object with a path property (Cockpit file object)
  if (typeof url === "object" && url.path) {
    return `${COCKPIT_BASE_URL}/storage/uploads${url.path.startsWith('/') ? url.path : '/' + url.path}`;
  }
  
  // If it's already a full URL, return as-is
  if (typeof url === "string" && url.startsWith("http")) {
    return url;
  }
  
  // If it's a relative path starting with /, prepend Cockpit base URL with storage/uploads
  if (typeof url === "string" && url.startsWith("/")) {
    return `${COCKPIT_BASE_URL}/storage/uploads${url}`;
  }
  
  // For assets:// references, return placeholder - will be resolved by async function below
  if (typeof url === "string" && url.startsWith("assets://")) {
    return ""; // Will be resolved by resolveAssetUrl
  }
  
  // Otherwise, assume it's a relative path for storage/uploads
  if (typeof url === "string" && url.length > 0) {
    return `${COCKPIT_BASE_URL}/storage/uploads/${url}`;
  }
  
  return "";
}

// ── Helper: Async asset URL resolution for assets:// references ──────────────────

async function resolveAssetUrl(url: string | undefined | any): Promise<string> {
  if (!url) return "";
  
  // If it's an object with a path property (Cockpit file object)
  if (typeof url === "object" && url.path) {
    return `${COCKPIT_BASE_URL}/storage/uploads${url.path.startsWith('/') ? url.path : '/' + url.path}`;
  }
  
  // If it's already a full URL, return as-is
  if (typeof url === "string" && url.startsWith("http")) {
    return url;
  }
  
  // If it's an assets:// reference, fetch the asset metadata to get the real path
  if (typeof url === "string" && url.startsWith("assets://")) {
    const assetId = url.replace("assets://", "");
    try {
      const assetMetadataUrl = new URL(`/api/assets/${assetId}`, COCKPIT_BASE_URL);
      if (COCKPIT_API_KEY) {
        assetMetadataUrl.searchParams.set("token", COCKPIT_API_KEY);
      }
      
      const response = await fetch(assetMetadataUrl.toString(), { cache: 'force-cache' });
      if (response.ok) {
        const asset = await response.json();
        if (asset.path) {
          return `${COCKPIT_BASE_URL}/storage/uploads${asset.path.startsWith('/') ? asset.path : '/' + asset.path}`;
        }
      }
    } catch (error) {
      console.warn(`[Cockpit] Failed to resolve asset ${assetId}:`, error);
    }
    // Fallback: try direct path
    return `${COCKPIT_BASE_URL}/storage/uploads/${assetId}`;
  }
  
  // If it's a relative path starting with /, prepend Cockpit base URL with storage/uploads
  if (typeof url === "string" && url.startsWith("/")) {
    return `${COCKPIT_BASE_URL}/storage/uploads${url}`;
  }
  
  // Otherwise, assume it's a relative path for storage/uploads
  if (typeof url === "string" && url.length > 0) {
    return `${COCKPIT_BASE_URL}/storage/uploads/${url}`;
  }
  
  return "";
}

// ── Helper: Fetch from Cockpit API ────────────────────────────────────────────

async function fetchFromCockpitViaAPI<T>(
  endpoint: string
): Promise<T[]> {
  try {
    console.log(`[Cockpit] Fetching from API: /api${endpoint}`);
    
    const response = await fetch(`/api${endpoint}`);

    if (!response.ok) {
      console.warn(`[Cockpit] API returned ${response.status}`);
      return [];
    }

    const data = await response.json();
    console.log(`[Cockpit] API response for ${endpoint}:`, data);

    const items = data.items || [];
    console.log(`[Cockpit] Parsed ${items.length} items from ${endpoint}`);
    
    return Array.isArray(items) ? items : [];
  } catch (error) {
    console.error(`[Cockpit] Error fetching from ${endpoint}:`, error);
    return [];
  }
}

// ── Legacy direct fetch (kept for reference) ───────────────────────────────────

async function fetchFromCockpit<T>(
  collection: string,
  options?: RequestInit
): Promise<T[]> {
  try {
    const url = new URL(
      `/content/collection/items/${collection}`,
      COCKPIT_BASE_URL
    );

    // Add API key if available
    if (COCKPIT_API_KEY) {
      url.searchParams.set("token", COCKPIT_API_KEY);
    }

    console.log(`[Cockpit] Fetching from: ${url.toString()}`);
    
    const response = await fetch(url.toString(), {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...options?.headers,
      },
    });

    if (!response.ok) {
      console.warn(`[Cockpit] Failed to fetch ${collection}: ${response.status} ${response.statusText}`);
      return [];
    }

    const data = await response.json();
    console.log(`[Cockpit] Raw response for ${collection}:`, data);

    // Cockpit API returns different structures - try all common patterns
    let items = [];
    if (Array.isArray(data)) {
      items = data;
    } else if (data.entries && Array.isArray(data.entries)) {
      items = data.entries;
    } else if (data.items && Array.isArray(data.items)) {
      items = data.items;
    } else if (data.docs && Array.isArray(data.docs)) {
      items = data.docs;
    } else if (data.data && Array.isArray(data.data)) {
      items = data.data;
    }

    console.log(`[Cockpit] Parsed ${items.length} items from ${collection}`);
    return Array.isArray(items) ? items : [];
  } catch (error) {
    console.error(`[Cockpit] Error fetching ${collection}:`, error);
    return [];
  }
}

// ── Public API Functions ───────────────────────────────────────────────────────

/**
 * Fetch testimonials from Cockpit CMS
 */
export async function fetchTestimonials(): Promise<Testimonial[]> {
  const items = await fetchFromCockpitViaAPI<any>("/testimonials");
  
  console.log(`[Testimonials] Total items received: ${items.length}`);
  
  return Promise.all(items.map(async (item) => {
    const testimonial: Testimonial = {
      id: item._id || item.id || `testimonial-${Math.random()}`,
      image: await resolveAssetUrl(item.image || item.Image),
      name: item.name || item.Name || "Anonymous",
      role: item.role || item.Role || item.position || item.Position || "Team Member",
      message: item.message || item.Message || item.text || item.Text || "",
    };
    console.log(`[Testimonials] Mapped: ${testimonial.name} (${testimonial.role})`);
    return testimonial;
  }));
}

/**
 * Fetch testimonial videos from Cockpit CMS
 */
export async function fetchTestimonialVideos(): Promise<TestimonialVideo[]> {
  const items = await fetchFromCockpitViaAPI<any>("/testimonials-videos");
  
  console.log(`[Videos] Total items received: ${items.length}`);

  return items.map((item) => {
    const video: TestimonialVideo = {
      id: item._id || item.id || `video-${Math.random()}`,
      videolink: item.videolink || item.video || item.Video || item.url || item.videoUrl || "",
    };
    console.log(`[Videos] Mapped: ${video.videolink}`);
    return video;
  });
}

/**
 * Fetch jobs from Cockpit CMS
 */
export async function fetchJobs(): Promise<JobItem[]> {
  const items = await fetchFromCockpitViaAPI<any>("/jobs");
  
  console.log(`[Jobs] Total items received: ${items.length}`);
  
  const filtered = items.filter((item) => {
    const title = item.title || item.Title || item.jobTitle || item["Job Title"] || item["Internship title"] || item["Internship Title"];
    const desc = item.description || item.Description || item.desc || item.jobDescription || item["Job Discription"] || item["Job Description"] || item["Internship description"] || item["Internship Description"];
    if (!title) console.log(`[Jobs] Skipping item (no title):`, item);
    if (title && !desc) console.log(`[Jobs] Skipping item (no description):`, item.title || item["Job Title"] || item["Internship title"] || item["Internship Title"]);
    return Boolean(title && desc);
  });
  
  console.log(`[Jobs] Filtered to ${filtered.length} items with title and description`);
  
  return Promise.all(filtered.map(async (item) => {
    const title = item.title || item.Title || item.jobTitle || item["Job Title"] || item["Internship title"] || item["Internship Title"] || "";
    const description = item.description || item.Description || item.desc || item.jobDescription || item["Job Discription"] || item["Job Description"] || item["Internship description"] || item["Internship Description"] || "";
    const rawType = (item.type || item._source || item._collection || "").toString().toLowerCase();
    const normalizedType = rawType.includes("intern") ? "intern" : rawType.includes("volunteer") ? "volunteer" : "job";

    let imageUrl = "";
    if (item.image && typeof item.image === "object" && item.image.path) {
      imageUrl = await resolveAssetUrl(item.image);
    } else {
      imageUrl = await resolveAssetUrl(item.imageUrl || item.Image || item.jobImage || item.image);
    }
    
    const mapped: JobItem = {
      id: item._id || item.id || `job-${Math.random()}`,
      jobId: item.jobId || item.jobid || item.jobNumber || item["Job id"] || item["Job ID"] || item["internship id"] || item["Internship id"] || "",
      title,
      domain: item.domain || item.Domain || item.category || item.Category || (normalizedType === "intern" ? "Internship" : "General"),
      type: normalizedType as "intern" | "job" | "volunteer",
      imageUrl,
      description,
      eligibility: item.eligibility || item.Eligibility || item.requirements || item.Requirements || "",
      growthPath: item.growthPath || item.growth_path || item.benefits || item.Benefits || "",
      workMode: Array.isArray(item["work mode"]) ? item["work mode"][0] : (item.workMode || item.work_mode || item.mode || item.Mode || item["work mode"] || "On-site"),
      fileUrl: await resolveAssetUrl(item.fileUrl || item.file || item.File),
    };
    console.log(`[Jobs] Mapped job: ${mapped.title} (type: ${mapped.type})`);
    return mapped;
  }));
}

/**
 * Fetch JoinUs items (carousel slides) from Cockpit CMS
 */
export async function fetchJoinUsItems(): Promise<JoinUsItem[]> {
  const items = await fetchFromCockpitViaAPI<any>("/carousel-slides");
  
  console.log(`[JoinUs] Total items received: ${items.length}`);
  
  const filtered = items.filter((item) => {
    const hasTitle = item.title || item.Title || item.slideTitle;
    const hasImage = item.imageUrl || item.image || item.Image || item.slideImage;
    if (!hasTitle) console.log(`[JoinUs] Skipping item (no title):`, item);
    if (hasTitle && !hasImage) console.log(`[JoinUs] Skipping item (no image):`, item.title);
    return hasTitle && hasImage;
  });
  
  console.log(`[JoinUs] Filtered to ${filtered.length} items with title and image`);
  
  return Promise.all(filtered.map(async (item) => {
    const mapped: JoinUsItem = {
      id: item._id || item.id || `joinus-${Math.random()}`,
      title: item.title || item.Title || item.slideTitle || "",
      description: item.description || item.Description || item.slideDescription || "",
      imageUrl: await resolveAssetUrl(item.imageUrl || item.image || item.Image || item.slideImage),
      role: item.role || item.Role || item.type || item.Type || "Opportunity",
    };
    console.log(`[JoinUs] Mapped slide: ${mapped.title}`);
    return mapped;
  }));
}

/**
 * Upload asset to S3 or cloud storage
 */
export async function uploadAsset(file: File): Promise<string> {
  try {
    const formData = new FormData();
    formData.append("file", file);

    const response = await fetch("/api/upload", {
      method: "POST",
      body: formData,
    });

    if (!response.ok) {
      console.warn("[Upload] S3 upload failed:", response.status);
      return "";
    }

    const data = await response.json();
    return data.url || "";
  } catch (error) {
    console.error("[Upload] Error uploading asset:", error);
    return "";
  }
}

/**
 * Upload asset to Cockpit CMS as fallback
 */
export async function uploadCockpitAsset(file: File): Promise<string> {
  try {
    const formData = new FormData();
    formData.append("file", file);

    const url = new URL("/api/content/assets", COCKPIT_BASE_URL);
    if (COCKPIT_API_KEY) {
      url.searchParams.set("token", COCKPIT_API_KEY);
    }

    const response = await fetch(url.toString(), {
      method: "POST",
      body: formData,
    });

    if (!response.ok) {
      console.warn("[Cockpit Upload] Failed:", response.status);
      return "";
    }

    const data = await response.json();
    // Cockpit returns { _id, path, title, etc. }
    const assetPath = data.path || data._id || "";
    if (assetPath) {
      return `${COCKPIT_BASE_URL}/storage/uploads/${assetPath}`;
    }
    return "";
  } catch (error) {
    console.error("[Cockpit Upload] Error:", error);
    return "";
  }
}
