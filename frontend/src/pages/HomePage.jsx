const grades = ['5', '6', '7', '8', '9', '10', '11'];
const counts = ['5', '10', '15', '20'];

export default function HomePage({ form, setForm, onSubmit, error }) {
  function handleChange(event) {
    const { name, value } = event.target;
    setForm((previous) => ({
      ...previous,
      [name]: value
    }));
  }

  return (
    <section className="card page-enter">
      <div className="card-header">
        <div>
          <p className="eyebrow">Start screen</p>
          <h2>Create a school-level test</h2>
        </div>
        <p className="muted small-copy">
          Built to stay lightweight, responsive, and clear on mobile and older devices.
        </p>
      </div>

      <form className="form-grid" onSubmit={onSubmit} noValidate>
        <label className="field">
          <span>Full name</span>
          <input
            type="text"
            name="fullName"
            value={form.fullName}
            onChange={handleChange}
            placeholder="Enter your full name"
            autoComplete="name"
            maxLength={80}
            required
          />
        </label>

        <label className="field">
          <span>Grade</span>
          <select name="grade" value={form.grade} onChange={handleChange}>
            {grades.map((grade) => (
              <option key={grade} value={grade}>
                Grade {grade}
              </option>
            ))}
          </select>
        </label>

        <label className="field">
          <span>Number of questions</span>
          <select name="questionCount" value={form.questionCount} onChange={handleChange}>
            {counts.map((count) => (
              <option key={count} value={count}>
                {count} questions
              </option>
            ))}
          </select>
        </label>

        <label className="field field-wide">
          <span>Topic</span>
          <input
            type="text"
            name="topic"
            value={form.topic}
            onChange={handleChange}
            placeholder="Examples: Quadratic equations, World War I, Photosynthesis"
            maxLength={120}
            required
          />
        </label>

        {error ? <p className="error-banner">{error}</p> : null}

        <button type="submit" className="primary-button field-wide">
          Generate Test
        </button>
      </form>
    </section>
  );
}
