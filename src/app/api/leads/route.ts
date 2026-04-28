import { NextRequest, NextResponse } from "next/server";

const SUPABASE_URL = "https://dsbgjzwqujotevzouwxg.supabase.co";
const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

function supabaseHeaders() {
  return {
    apikey: SUPABASE_ANON_KEY,
    Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
    "Content-Type": "application/json",
    Prefer: "return=minimal",
  };
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, phone, address, service, property_type, message } = body;

    if (!name || !email) {
      return NextResponse.json({ error: "Name and email are required" }, { status: 400 });
    }

    const res = await fetch(`${SUPABASE_URL}/rest/v1/leads`, {
      method: "POST",
      headers: supabaseHeaders(),
      body: JSON.stringify({ name, email, phone, address, service, property_type, message }),
    });

    if (!res.ok) {
      const errorBody = await res.json().catch(() => res.text());
      console.error("Supabase insert error — status:", res.status);
      console.error("Supabase response body:", JSON.stringify(errorBody, null, 2));
      return NextResponse.json(
        { error: "Failed to save lead", status: res.status, details: errorBody },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true }, { status: 201 });
  } catch (err) {
    console.error("Unexpected error:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function GET(req: NextRequest) {
  const password = req.headers.get("x-admin-password");
  if (password !== process.env.ADMIN_PASSWORD) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const res = await fetch(
    `${SUPABASE_URL}/rest/v1/leads?select=*&order=created_at.desc`,
    { headers: supabaseHeaders() }
  );

  if (!res.ok) {
    const errorBody = await res.json().catch(() => res.text());
    console.error("Supabase fetch error:", res.status, errorBody);
    return NextResponse.json({ error: "Failed to fetch leads" }, { status: 500 });
  }

  const data = await res.json();
  return NextResponse.json({ leads: data });
}
