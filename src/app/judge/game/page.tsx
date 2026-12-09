
"use client";

import { useEffect, useState } from "react";
import "./game.css";

export default function GamePage() {
  const [teamOne, setTeamOne] = useState("الفريق الأول");
  const [teamTwo, setTeamTwo] = useState("الفريق الثاني");
  const [categories, setCategories] = useState<string[]>([]);
  const [activeTeam, setActiveTeam] = useState(1);
  const [scoreOne, setScoreOne] = useState(0);
  const [scoreTwo, setScoreTwo] = useState(0);
  const [seconds, setSeconds] = useState(30);
  const [questionNumber, setQuestionNumber] = useState(1);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);

    setTeamOne(params.get("teamOne") || "الفريق الأول");
    setTeamTwo(params.get("teamTwo") || "الفريق الثاني");

    try {
      setCategories(JSON.parse(params.get("categories") || "[]"));
    } catch {
      setCategories([]);
    }
  }, []);

  useEffect(() => {
    if (seconds <= 0) {
      setActiveTeam((team) => team === 1 ? 2 : 1);
      setSeconds(30);
      return;
    }

    const timer = setTimeout(() => {
      setSeconds((value) => value - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [seconds]);

  return (
    <main className="judge-page">
      <header className="judge-header">
        <span className="judge-logo">لَمّة</span>
        <span>خَمِّنها</span>
      </header>

      <section className="judge-content">
        <p className="judge-label">المباراة الحالية</p>
        <h1>السؤال {questionNumber} من 5</h1>

        <div className="game-scores">
          <div className={activeTeam === 1 ? "active-team" : ""}>
            <h3>{teamOne}</h3>
            <strong>{scoreOne}</strong>
          </div>

          <div className={activeTeam === 2 ? "active-team" : ""}>
            <h3>{teamTwo}</h3>
            <strong>{scoreTwo}</strong>
          </div>
        </div>

        <div className="game-timer">
          <span>وقت الفريق الحالي</span>
          <strong>{seconds}</strong>
          <small>ثانية</small>
        </div>

        <p className="judge-label">
          الدور الحالي: {activeTeam === 1 ? teamOne : teamTwo}
        </p>

        <div className="game-question">
          <span>السؤال</span>
          <h2>سيظهر السؤال هنا</h2>
          <p>سيتم تحميل الأسئلة من بنك أسئلة لَمّة.</p>
        </div>

        <div className="game-categories">
          <h3>الفئات المختارة</h3>
          {categories.map((category) => (
            <span key={category}>{category}</span>
          ))}
        </div>

        <p className="game-note">
          شاشة المباراة الأساسية — ربط الأسئلة والنقاط والتحكيم قادم.
        </p>
      </section>
    </main>
  );
}
