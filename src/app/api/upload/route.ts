import { NextRequest, NextResponse } from "next/server";

const IMGBB_UPLOAD_URL = "https://api.imgbb.com/1/upload";
const SERVER_IMGBB_KEYS = [
  process.env.IMGBB_API_KEY,
  "277db99c04187cbeac1df60f80005309",
  "5b8b98f2aa7491cf12e0e090db70461d",
  "464be16a5b67ec7466eb30e7914f6b21",
].filter((k): k is string => Boolean(k));

export async function POST(req: NextRequest) {
  try {
    const incoming = await req.formData();
    const file = incoming.get("image");
    if (!file) {
      return NextResponse.json(
        { success: false, message: "ছবি ফাইল পাওয়া যায়নি।" },
        { status: 400 },
      );
    }

    let lastErrorMessage = "ImgBB-তে ছবি আপলোড করা যায়নি।";

    for (const key of SERVER_IMGBB_KEYS) {
      const formData = new FormData();
      formData.append("image", file);
      const name = incoming.get("name");
      const expiration = incoming.get("expiration");
      if (typeof name === "string" && name) formData.append("name", name);
      if (typeof expiration === "string" && expiration) {
        formData.append("expiration", expiration);
      }

      const upstream = await fetch(`${IMGBB_UPLOAD_URL}?key=${key}`, {
        method: "POST",
        body: formData,
      });

      const json = (await upstream.json()) as {
        success?: boolean;
        data?: {
          url: string;
          display_url?: string;
          delete_url?: string;
          thumb?: { url?: string };
        };
        error?: { message?: string };
      };

      if (upstream.ok && json.success && json.data?.url) {
        return NextResponse.json({
          success: true,
          data: {
            url: json.data.url,
            displayUrl: json.data.display_url || json.data.url,
            deleteUrl: json.data.delete_url,
            thumbnailUrl: json.data.thumb?.url,
          },
        });
      }

      if (json.error?.message) {
        lastErrorMessage = json.error.message;
      }
    }

    return NextResponse.json(
      { success: false, message: lastErrorMessage },
      { status: 502 },
    );
  } catch {
    return NextResponse.json(
      { success: false, message: "ছবি আপলোড সার্ভারে সংযোগ করা যায়নি।" },
      { status: 500 },
    );
  }
}
