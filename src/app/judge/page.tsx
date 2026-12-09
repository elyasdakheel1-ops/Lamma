
import Link from "next/link";
import "./judge.css";

export default function JudgePage() {
  return (
    <main className="judge-page">
      <header className="judge-header">
        <span className="judge-logo">لَمّة</span>
        <span>خَمِّنها</span>
      </header>

      <section className="judge-content">
        <p className="judge-label">لوحة التحكيم</p>

        <h1>خَمِّنها</h1>

        <p>
          جهّز الفريقين، اختر الفئات، وابدأ المنافسة.
        </p>

        <Link
          href="/judge/new-match"
          className="judge-start"
        >
          ابدأ مباراة جديدة
        </Link>

        <div className="judge-options">
          <Link href="/how-to-play">طريقة اللعب</Link>
          <Link href="/judging">طريقة التحكيم</Link>
        </div>
      </section>
    </main>
  );
}
