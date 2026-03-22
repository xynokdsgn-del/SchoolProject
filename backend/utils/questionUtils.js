export function buildGenerationPrompt({ grade, questionCount, topic }) {
  return [
    `Generate ${questionCount} serious school-level test questions for topic: ${topic}.`,
    `Target grade: ${grade}.`,
    'Questions must be meaningful, exam-level, and not trivial.',
    'Each question must include exactly 4 answer options and exactly 1 correct answer.',
    'Return ONLY valid JSON in this format:',
    '[',
    '{ "question": "...", "options": ["...","...","...","..."], "correctAnswer": "..." }',
    ']'
  ].join('\n');
}

export function ensureQuestionsShape(value, expectedCount) {
  if (!Array.isArray(value) || value.length !== expectedCount) {
    throw new Error('Invalid question array.');
  }

  return value.map((item, index) => {
    const question = String(item?.question || '').trim();
    const options = Array.isArray(item?.options) ? item.options.map((option) => String(option || '').trim()) : [];
    const correctAnswer = String(item?.correctAnswer || '').trim();

    if (!question) {
      throw new Error(`Question ${index + 1} is missing text.`);
    }

    if (options.length !== 4 || options.some((option) => !option)) {
      throw new Error(`Question ${index + 1} must have 4 non-empty options.`);
    }

    if (!correctAnswer || !options.includes(correctAnswer)) {
      throw new Error(`Question ${index + 1} has an invalid correct answer.`);
    }

    return {
      id: `q-${index + 1}`,
      question,
      options,
      correctAnswer
    };
  });
}
