import { revalidatePath } from "next/cache";
import { NextResponse, type NextRequest } from "next/server";
import { parseBody } from "next-sanity/webhook";

// Sanity calls this (a signed webhook) whenever Jason publishes, so the live site
// refreshes without a developer. The site is only two pages, so everything refreshes.
export async function POST(request: NextRequest) {
  try {
    const { isValidSignature, body } = await parseBody<{ _type?: string }>(
      request,
      process.env.SANITY_REVALIDATE_SECRET,
      true, // wait briefly so Sanity's CDN has the new content
    );
    if (!isValidSignature) return new Response("Invalid signature", { status: 401 });
    revalidatePath("/", "layout");
    return NextResponse.json({ revalidated: true, type: body?._type ?? null });
  } catch (error) {
    return new Response((error as Error).message, { status: 500 });
  }
}
