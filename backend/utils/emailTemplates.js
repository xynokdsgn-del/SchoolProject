export function formatResultsEmailText({
  studentName,
  grade,
  topic,
  score,
  total,
  percentage,
  mistakes
}) {
  const lines = [
    `Student: ${studentName}`,
    `Grade: ${grade}`,
    `Topic: ${topic}`,
    `Score: ${score}/${total}`,
    `Percentage: ${percentage}%`,
    '',
    'Mistakes:'
  ];

  if (!mistakes.length) {
    lines.push('No mistakes. Great job!');
  } else {
    mistakes.forEach((mistake, index) => {
      lines.push(`${index + 1}. ${mistake.question}`);
      lines.push(`Your answer: ${mistake.userAnswer || 'No answer'}`);
      lines.push(`Correct answer: ${mistake.correctAnswer}`);
      lines.push('');
    });
  }

  return lines.join('\n');
}

export function formatResultsEmailHtml({
  studentName,
  grade,
  topic,
  score,
  total,
  percentage,
  mistakes
}) {
  const mistakesHtml = mistakes.length
    ? mistakes
        .map(
          (mistake) => `
            <li style="margin-bottom:16px;">
              <strong>${escapeHtml(mistake.question)}</strong><br />
              Your answer: ${escapeHtml(mistake.userAnswer || 'No answer')}<br />
              Correct answer: ${escapeHtml(mistake.correctAnswer)}
            </li>
          `
        )
        .join('')
    : '<li>No mistakes. Great job!</li>';

  return `
    <div style="font-family:Arial,sans-serif;background:#111827;color:#f9fafb;padding:24px;">
      <div style="max-width:640px;margin:0 auto;background:rgba(255,255,255,0.08);border-radius:20px;padding:24px;">
        <h2 style="margin-top:0;">Test Results</h2>
        <p><strong>Student:</strong> ${escapeHtml(studentName)}</p>
        <p><strong>Grade:</strong> ${grade}</p>
        <p><strong>Topic:</strong> ${escapeHtml(topic)}</p>
        <p><strong>Score:</strong> ${score}/${total}</p>
        <p><strong>Percentage:</strong> ${percentage}%</p>
        <h3>Mistakes</h3>
        <ol style="padding-left:20px;">${mistakesHtml}</ol>
      </div>
    </div>
  `;
}

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}
