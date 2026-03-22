export default function Shell({ children, showHomeButton, onHome }) {
  return (
    <main className="shell">
      <header className="topbar">
        <div>
          <p className="eyebrow">School Test Generator</p>
          <h1>Serious practice tests in seconds.</h1>
        </div>
        {showHomeButton ? (
          <button type="button" className="ghost-button" onClick={onHome}>
            Back to Home
          </button>
        ) : null}
      </header>
      {children}
    </main>
  );
}
