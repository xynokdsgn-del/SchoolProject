export default function TestPage({
  question,
  questionNumber,
  totalQuestions,
  selectedAnswer,
  onAnswerChange,
  onNext
}) {
  const progress = `${questionNumber}/${totalQuestions}`;
  const progressPercent = `${(questionNumber / totalQuestions) * 100}%`;

  return (
    <section className="card page-enter">
      <div className="progress-header">
        <div>
          <p className="eyebrow">Question progress</p>
          <h2>{progress}</h2>
        </div>
        <div className="progress-track" aria-hidden="true">
          <span className="progress-fill" style={{ width: progressPercent }} />
        </div>
      </div>

      <article className="question-card">
        <h3>{question.question}</h3>
        <fieldset className="answers-group">
          <legend className="sr-only">Choose one correct answer</legend>
          {question.options.map((option) => (
            <label
              key={option}
              className={`answer-option ${selectedAnswer === option ? 'selected' : ''}`}
            >
              <input
                type="radio"
                name={`question-${question.id}`}
                value={option}
                checked={selectedAnswer === option}
                onChange={() => onAnswerChange(option)}
              />
              <span>{option}</span>
            </label>
          ))}
        </fieldset>
      </article>

      <button
        type="button"
        className="primary-button"
        onClick={onNext}
        disabled={!selectedAnswer}
      >
        {questionNumber === totalQuestions ? 'See Results' : 'Next Question'}
      </button>
    </section>
  );
}
