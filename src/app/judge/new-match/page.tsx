
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import "./new-match.css";

export default function NewMatchPage() {
  const [teamOne, setTeamOne] = useState("");
  const [teamTwo, setTeamTwo] = useState("");
  const router = useRouter();

  function handleStart() {
    if (!teamOne.trim() || !teamTwo.trim()) {
      alert("يرجى إدخال اسم الفريقين");
      return;
    }

    const params = new URLSearchParams({
      teamOne: teamOne.trim(),
      teamTwo: teamTwo.trim(),
    });

    router.push(`/judge/categories?${params.toString()}`);
  }

  return (
    <main className="judge-page">
      <header className="judge-header">
        <span className="judge-logo">لَمّة</span>
        <span>خَمِّنها</span>
      </header>

      <section className="judge-content">
        <p className="judge-label">مباراة جديدة</p>
        <h1>من المتنافسون؟</h1>
        <p>أدخل اسم الفريقين للاستعداد للمنافسة.</p>

        <div className="team-form">
          <label htmlFor="teamOne">الفريق الأول</label>
          <input
            id="teamOne"
            value={teamOne}
            onChange={(e) => setTeamOne(e.target.value)}
            placeholder="اسم الفريق الأول"
          />

          <label htmlFor="teamTwo">الفريق الثاني</label>
          <input
            id="teamTwo"
            value={teamTwo}
            onChange={(e) => setTeamTwo(e.target.value)}
            placeholder="اسم الفريق الثاني"
          />

          <button className="judge-start" onClick={handleStart}>
            ابدأ المباراة
          </button>
        </div>
      </section>
    </main>
  );
}
