import { revalidateTag } from "next/cache";
import { NextResponse, type NextRequest } from "next/server";

const TAG_MAP: Record<string, string[]> = {
  project: ["project"],
  catalogItem: ["catalog"],
  feature: ["feature", "catalog"],
  attributeKey: ["project", "catalog"],
  siteSettings: ["settings"],
  aboutPage: ["about"],
  copyrightPage: ["copyright"],
};

export async function POST(request: NextRequest) {
  const secret = process.env.SANITY_REVALIDATE_SECRET;
  const provided =
    request.headers.get("x-revalidate-secret") ??
    request.nextUrl.searchParams.get("secret");

  if (!secret || provided !== secret) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  let body: { _type?: string; slug?: { current?: string } | string } = {};
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  const tags = new Set<string>(TAG_MAP[body._type ?? ""] ?? ["project", "catalog", "settings"]);
  const slug =
    typeof body.slug === "string" ? body.slug : body.slug?.current;

  if (body._type === "project" && slug) tags.add(`project:${slug}`);
  if (body._type === "catalogItem" && slug) tags.add(`catalog:${slug}`);

  for (const tag of tags) {
    revalidateTag(tag, "max");
  }

  return NextResponse.json({ ok: true, revalidated: Array.from(tags) });
}
