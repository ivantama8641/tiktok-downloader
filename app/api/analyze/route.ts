import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const { url } = await request.json();

    if (!url) {
      return NextResponse.json({ error: "URL is required" }, { status: 400 });
    }

    // Call external TikTok API
    // Used tikwm.com/api/ as it's a popular public API for this purpose
    const response = await fetch(`https://www.tikwm.com/api/?url=${encodeURIComponent(url)}?hd=1`);
    const data = await response.json();

    if (data.code !== 0) {
      return NextResponse.json({ error: data.msg || "Failed to fetch video data" }, { status: 400 });
    }

    return NextResponse.json(data.data);
  } catch (error) {
    console.error("API Error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
