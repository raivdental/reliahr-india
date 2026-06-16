import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const data = await req.json();
    if (!data?.name || !data?.email) {
      return NextResponse.json({ ok: false, error: "name and email required" }, { status: 400 });
    }
    // TODO: forward this application into the ReliaHR CRM (candidate pipeline)
    // and/or send an email notification. For now we log it server-side.
    console.log("New Relia application:", JSON.stringify(data));
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false, error: "invalid request" }, { status: 400 });
  }
}
