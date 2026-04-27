import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    
    const title = formData.get('title') as string;
    const content = formData.get('content') as string;
    const category = formData.get('category') as string;
    const authorName = formData.get('authorName') as string;
    const postImage = formData.get('postImage') as File | null;
    const authorImage = formData.get('authorImage') as File | null;

    const CMS_URL = process.env.NEXT_PUBLIC_COCKPIT_URL || "https://cms.dostartup.in";
    const TOKEN = process.env.NEXT_PUBLIC_COCKPIT_API_KEY || "";

    if (!TOKEN) {
      return NextResponse.json({ success: false, error: "CMS API Key is missing" }, { status: 500 });
    }

    // Convert image File to base64 data URL (no external service needed)
    const fileToBase64 = async (file: File): Promise<string | null> => {
      try {
        const arrayBuffer = await file.arrayBuffer();
        const base64 = Buffer.from(arrayBuffer).toString('base64');
        return `data:${file.type};base64,${base64}`;
      } catch (e: any) {
        console.error('[BASE64] Conversion failed:', e.message);
        return null;
      }
    };

    let postImageUrl: string | null = null;
    let authorImageUrl: string | null = null;

    if (postImage && postImage.size > 0) {
      // Warn if image is large (>2MB base64 will be ~2.7MB string)
      if (postImage.size > 3 * 1024 * 1024) {
        return NextResponse.json({
          success: false,
          error: `Image too large (${(postImage.size / 1024 / 1024).toFixed(1)}MB). Please use an image under 3MB.`
        }, { status: 400 });
      }
      postImageUrl = await fileToBase64(postImage);
      if (!postImageUrl) {
        return NextResponse.json({ success: false, error: "Failed to process post image." }, { status: 500 });
      }
      console.log(`[IMAGE] Post image converted to base64, length: ${postImageUrl.length} chars`);
    }

    if (authorImage && authorImage.size > 0) {
      authorImageUrl = await fileToBase64(authorImage);
    }

    const blogPayload = {
      data: {
        title,
        content: [content],
        category,
        post_status: 'pending',
        upload_date: (() => {
          const now = new Date();
          const pad = (n: number) => String(n).padStart(2, '0');
          return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())} ${pad(now.getHours())}:${pad(now.getMinutes())}`;
        })(),
        writer_name: authorName,
        author_name: authorName,
        image_url: postImageUrl,     // base64 data URL string
        author_image: authorImageUrl,
        viewcount: 0
      }
    };

    const blogRes = await fetch(`${CMS_URL}/api/content/item/blogs?token=${TOKEN}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(blogPayload),
    });

    if (!blogRes.ok) {
      const errText = await blogRes.text();
      console.error("Cockpit blog creation failed:", errText);
      return NextResponse.json({ success: false, error: `CMS Error: ${errText}` }, { status: blogRes.status });
    }

    const blogData = await blogRes.json();
    console.log("Blog created successfully:", blogData._id);
    return NextResponse.json({ success: true, data: blogData });

  } catch (error: any) {
    console.error("Blog creation error:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
