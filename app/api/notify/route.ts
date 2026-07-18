import { NextRequest, NextResponse } from "next/server";
import { productSlugs } from "@/lib/products";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const email = typeof body?.email === "string" ? body.email.trim() : "";
    const product =
      typeof body?.product === "string" ? body.product.trim() : "";

    if (!email) {
      return NextResponse.json(
        { error: "Email is required." },
        { status: 400 }
      );
    }

    if (!EMAIL_REGEX.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    if (!product || !productSlugs.has(product)) {
      return NextResponse.json(
        { error: "Please select a valid product." },
        { status: 400 }
      );
    }

    const { getSupabase } = await import("@/lib/supabase");
    const supabase = getSupabase();
    const { error } = await supabase
      .from("notify_signups")
      .insert({ email, product });

    if (error) {
      if (error.code === "23505") {
        return NextResponse.json(
          { error: "This email is already on the list for this product." },
          { status: 409 }
        );
      }
      console.error("Supabase error:", error);
      return NextResponse.json(
        { error: "Something went wrong. Please try again." },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
