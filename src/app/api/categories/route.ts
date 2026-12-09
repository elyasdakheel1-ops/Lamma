
import { NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase-admin";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const supabaseAdmin = getSupabaseAdmin();

    const { data, error } = await supabaseAdmin
      .from("categories")
      .select("id, name, color, sort_order")
      .order("sort_order", { ascending: true });

    if (error) {
      console.error("Categories API error:", error.message);
      return NextResponse.json(
        { error: "تعذر تحميل الفئات" },
        { status: 500 }
      );
    }

    return NextResponse.json({ categories: data });
  } catch (error) {
    console.error("Categories API error:", error);
    return NextResponse.json(
      { error: "حدث خطأ في الخادم" },
      { status: 500 }
    );
  }
}
