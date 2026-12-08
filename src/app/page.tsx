
import Link from "next/link";

export default function Home() {
  return (
    <main className="home">
      <header className="header">
        <div className="logo">لَمّة</div>
        <span className="tagline">ألعاب تجمعنا</span>
      </header>

      <section className="hero">
        <p className="eyebrow">مرحباً بكم في عالم لَمّة</p>
        <h1>
          لحظات تجمعنا،
          <br />
          وذكريات ما تنسى.
        </h1>
        <p className="description">
          نصمم ألعاباً تجمع الأصدقاء والعائلة في منافسات مليئة
          بالتحدي والذكاء والمرح.
        </p>

        <div className="game-card">
          <span className="game-label">اللعبة الأولى من لَمّة</span>
          <h2>خَمِّنها</h2>
          <p>اختبر معلوماتك، واجمع فريقك، وابدأ التحدي.</p>
          <Link href="/judge" className="play-button">
            ابدأ مباراة
          </Link>
        </div>
      </section>

      <footer className="footer">
        <span>لَمّة © 2026</span>
        <span>صُنعت في البحرين</span>
      </footer>
    </main>
  );
}
