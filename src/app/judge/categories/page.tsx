
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

const categories = [
  { name: "الرياضة وكرة القدم", color: "#2876C7" },
  { name: "الأكل والمشروبات", color: "#E58A32" },
  { name: "التاريخ", color: "#855B3E" },
  { name: "المعلومات العامة", color: "#8052A5" },
  { name: "العلوم", color: "#27AFAF" },
  { name: "الحيوانات والطبيعة", color: "#438B50" },
  { name: "الأفلام والترفيه", color: "#B94C79" },
  { name: "الجغرافيا والدول", color: "#2456B5" },
  { name: "الاختراعات والتكنولوجيا", color: "#667D91" },
  { name: "الحياة اليومية والمنوعات", color: "#B58B24" },
];

export default function CategoriesPage() {
  const router = useRouter();
  const [selected, setSelected] = useState<string[]>([]);
  const [teamOne, setTeamOne] = useState("");
  const [teamTwo, setTeamTwo] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setTeamOne(params.get("teamOne") || "");
    setTeamTwo(params.get("teamTwo") || "");
  }, []);

  function toggleCategory(name: string) {
    setSelected((current) => {
      if (current.includes(name)) {
        return current.filter((item) => item !== name);
      }

      if (current.length >= 5) return current;

      return [...current, name];
    });
  }

  function confirmCategories() {
    if (selected.length !== 5) return;

    const params = new URLSearchParams({
      teamOne,
      teamTwo,
      categories: JSON.stringify(selected),
    });

    router.push(`/judge/game?${params.toString()}`);
  }

  return (
    <main className="judge-page">
      <header className="judge-header">
        <span className="judge-logo">لَمّة</span>
        <span>خَمِّنها</span>
      </header>

      <section className="judge-content">
        <p className="judge-label">إعداد المباراة</p>
        <h1>اختر الفئات</h1>
        <p>اتفق الفريقان على خمس فئات لخوض التحدي.</p>

        <p style={{ margin: "25px 0", fontWeight: "bold" }}>
          الفئات المختارة: {selected.length} / 5
        </p>

        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "12px"
        }}>
          {categories.map((category) => {
            const active = selected.includes(category.name);

            return (
              <button
                key={category.name}
                onClick={() => toggleCategory(category.name)}
                style={{
                  padding: "20px 10px",
                  borderRadius: "12px",
                  border: active ? "3px solid #641F36" : "1px solid #d8cdbd",
                  background: active ? "#641F3615" : "#fffaf2",
                  color: "#242326",
                  fontWeight: "bold",
                  minHeight: "85px",
                }}
              >
                <span style={{
                  display: "block",
                  width: "13px",
                  height: "13px",
                  borderRadius: "50%",
                  background: category.color,
                  margin: "0 auto 10px",
                }} />
                {category.name}
                {active ? " ✓" : ""}
              </button>
            );
          })}
        </div>

        <button
          className="judge-start"
          onClick={confirmCategories}
          disabled={selected.length !== 5}
          style={{
            marginTop: "25px",
            opacity: selected.length === 5 ? 1 : 0.45,
          }}
        >
          تأكيد الفئات
        </button>
      </section>
    </main>
  );
}
