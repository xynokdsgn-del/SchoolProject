const MIN_TOPIC_LENGTH = 2;
const MAX_TOPIC_LENGTH = 120;

export function createValidationError(message) {
  const error = new Error(message);
  error.statusCode = 400;
  error.publicMessage = message;
  return error;
}

export function validateGeneratePayload(body = {}) {
  const fullName = String(body.fullName || '').trim();
  const topic = String(body.topic || '').trim();
  const grade = Number(body.grade);
  const questionCount = Number(body.questionCount);

  if (fullName.length < 2 || fullName.length > 80) {
    return invalid('Please enter your full name.');
  }

  if (!Number.isInteger(grade) || grade < 5 || grade > 11) {
    return invalid('Grade must be a number from 5 to 11.');
  }

  if (!Number.isInteger(questionCount) || questionCount < 5 || questionCount > 20) {
    return invalid('Number of questions must be from 5 to 20.');
  }

  if (topic.length < MIN_TOPIC_LENGTH || topic.length > MAX_TOPIC_LENGTH) {
    return invalid('Topic must be between 2 and 120 characters.');
  }

  return {
    valid: true,
    data: {
      fullName,
      grade,
      questionCount,
      topic
    }
  };
}

export function validateEmailPayload(body = {}) {
  const email = String(body.email || '').trim();
  const studentName = String(body.studentName || '').trim();
  const topic = String(body.topic || '').trim();
  const grade = Number(body.grade);
  const score = Number(body.score);
  const total = Number(body.total);
  const percentage = Number(body.percentage);
  const mistakes = Array.isArray(body.mistakes) ? body.mistakes : [];

  if (!isValidEmail(email)) {
    return invalid('Please enter a valid email address.');
  }

  if (studentName.length < 2 || studentName.length > 80) {
    return invalid('Student name is required.');
  }

  if (!Number.isInteger(grade) || grade < 5 || grade > 11) {
    return invalid('Grade must be a number from 5 to 11.');
  }

  if (!Number.isFinite(score) || !Number.isFinite(total) || total <= 0 || score < 0 || score > total) {
    return invalid('Score information is invalid.');
  }

  if (!Number.isFinite(percentage) || percentage < 0 || percentage > 100) {
    return invalid('Percentage is invalid.');
  }

  if (topic.length < MIN_TOPIC_LENGTH || topic.length > MAX_TOPIC_LENGTH) {
    return invalid('Topic must be between 2 and 120 characters.');
  }

  const normalizedMistakes = mistakes
    .map((mistake) => ({
      question: String(mistake.question || '').trim(),
      userAnswer: String(mistake.userAnswer || '').trim(),
      correctAnswer: String(mistake.correctAnswer || '').trim()
    }))
    .filter((mistake) => mistake.question && mistake.correctAnswer);

  return {
    valid: true,
    data: {
      email,
      studentName,
      grade,
      topic,
      score,
      total,
      percentage,
      mistakes: normalizedMistakes
    }
  };
}

function invalid(message) {
  return {
    valid: false,
    message
  };
}

function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}
