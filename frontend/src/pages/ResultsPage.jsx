import { useState } from 'react';

export default function ResultsPage({
  studentName,
  grade,
  topic,
  results,
  onSendEmail,
  emailStatus
}) {
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState('');

  async function handleSubmit(event) {
    event.preventDefault();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setEmailError('Please enter a valid email address.');
      return;
    }

    setEmailError('');
    await onSendEmail(email.trim());
  }

  return (
    <section className="card page-enter">
      <div className="results-summary">
        <div>
          <p className="eyebrow">Results</p>
          <h2>{studentName}</h2>
          <p className="muted">
            Grade {grade} • {topic}
          </p>
        </div>
        <div className="score-pill">
          <strong>
            {results.score}/{results.total}
          </strong>
          <span>{results.percentage}% correct</span>
        </div>
      </div>

      <div className="stats-grid">
        <article className="stat-card">
          <span>Correct</span>
          <strong>{results.score}</strong>
        </article>
        <article className="stat-card">
          <span>Mistakes</span>
          <strong>{results.mistakes.length}</strong>
        </article>
        <article className="stat-card">
          <span>Accuracy</span>
          <strong>{results.percentage}%</strong>
        </article>
      </div>

      <div className="mistakes-list">
        <h3>Mistakes review</h3>
        {results.mistakes.length ? (
          results.mistakes.map((mistake, index) => (
            <article key={`${mistake.question}-${index}`} className="mistake-card">
              <p className="mistake-question">{mistake.question}</p>
              <p className="mistake-answer wrong">Your answer: {mistake.userAnswer || 'No answer'}</p>
              <p className="mistake-answer correct">
                Correct answer: {mistake.correctAnswer}
              </p>
            </article>
          ))
        ) : (
          <div className="success-panel">Excellent work. You answered every question correctly.</div>
        )}
      </div>

      <form className="email-form" onSubmit={handleSubmit} noValidate>
        <label className="field field-wide">
          <span>Email results</span>
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="name@example.com"
            autoComplete="email"
          />
        </label>
        {emailError ? <p className="error-banner">{emailError}</p> : null}
        {emailStatus.message ? (
          <p className={emailStatus.state === 'success' ? 'success-panel' : 'error-banner'}>
            {emailStatus.message}
          </p>
        ) : null}
        <button
          type="submit"
          className="primary-button"
          disabled={emailStatus.state === 'loading'}
        >
          {emailStatus.state === 'loading' ? 'Sending...' : 'Send Results'}
        </button>
      </form>
    </section>
  );
}
