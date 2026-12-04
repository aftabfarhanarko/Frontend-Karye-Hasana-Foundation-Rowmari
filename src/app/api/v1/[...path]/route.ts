import { NextRequest, NextResponse } from "next/server";

const UPSTREAM_API_BASE = (
  process.env.NEXT_PUBLIC_API_BASE_URL || "https://kjfr-api.onrender.com/api/v1"
).replace(/\/+$/, "");

function sanitizeSetCookie(cookie: string, isHttps: boolean): string {
  let updated = cookie.replace(/;\s*Domain=[^;]+/gi, "");
  if (!isHttps) {
    updated = updated
      .replace(/;\s*Secure/gi, "")
      .replace(/;\s*SameSite=None/gi, "; SameSite=Lax");
  }
  return updated;
}

async function proxyRequest(
  req: NextRequest,
  context: { params: Promise<{ path: string[] }> },
) {
  const { path } = await context.params;
  const targetUrl = `${UPSTREAM_API_BASE}/${path.join("/")}${req.nextUrl.search}`;

  const headers = new Headers();
  const forwardHeaders = [
    "accept",
    "content-type",
    "cookie",
    "authorization",
    "x-csrf-token",
    "x-request-id",
  ];

  for (const name of forwardHeaders) {
    const val = req.headers.get(name);
    if (val) headers.set(name, val);
  }

  const hasBody = !["GET", "HEAD"].includes(req.method.toUpperCase());
  const body = hasBody ? await req.arrayBuffer() : undefined;

  const upstreamRes = await fetch(targetUrl, {
    method: req.method,
    headers,
    body,
    redirect: "manual",
  });

  const responseHeaders = new Headers();
  const contentType = upstreamRes.headers.get("content-type");
  if (contentType) responseHeaders.set("content-type", contentType);

  const requestId = upstreamRes.headers.get("x-request-id");
  if (requestId) responseHeaders.set("x-request-id", requestId);

  const isHttps =
    req.nextUrl.protocol === "https:" ||
    req.headers.get("x-forwarded-proto") === "https";

  const setCookies = upstreamRes.headers.getSetCookie?.() ?? [];
  for (const cookie of setCookies) {
    responseHeaders.append("set-cookie", sanitizeSetCookie(cookie, isHttps));
  }

  const resBody = await upstreamRes.arrayBuffer();
  return new NextResponse(resBody, {
    status: upstreamRes.status,
    headers: responseHeaders,
  });
}

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ path: string[] }> },
) {
  return proxyRequest(req, context);
}

export async function POST(
  req: NextRequest,
  context: { params: Promise<{ path: string[] }> },
) {
  return proxyRequest(req, context);
}

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ path: string[] }> },
) {
  return proxyRequest(req, context);
}

export async function PUT(
  req: NextRequest,
  context: { params: Promise<{ path: string[] }> },
) {
  return proxyRequest(req, context);
}

export async function DELETE(
  req: NextRequest,
  context: { params: Promise<{ path: string[] }> },
) {
  return proxyRequest(req, context);
}
