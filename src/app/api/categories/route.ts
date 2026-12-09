
import { NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase-admin";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function GET() {
  try {
    const supabase = getSupabaseAdmin();

    const { data, error } = await supabase
      .from("categories")
      .select("id, name, color, sort_order")
      .order("sort_order", { ascending: true });

    if (error) {
      console.error("Supabase categories error:", error.message);

      return NextResponse.json(
        {
          error: "فشل تحميل الفئات من قاعدة البيانات",
          details: error.message,
        },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { categories: data },
      {
        status: 200,
        headers: {
          "Cache-Control": "no-store",
        },
      }
    );
  } catch (error) {
    const details =
      error instanceof Error ? error.message : String(error);

    console.error("Categories route error:", details);

    return NextResponse.json(
      {
        error: "حدث خطأ في الخادم",
        details,
      },
      { status: 500 }
    );
  }
}
