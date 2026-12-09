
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

        <button className="judge-start">
          ابدأ مباراة جديدة
        </button>

        <div className="judge-options">
          <div>طريقة اللعب</div>
          <div>طريقة التحكيم</div>
        </div>
      </section>
    </main>
  );
}
