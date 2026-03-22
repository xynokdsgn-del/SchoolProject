export function calculateResults(questions, answers) {
  if (!questions.length) {
    return {
      score: 0,
      total: 0,
      percentage: 0,
      mistakes: []
    };
  }

  const mistakes = [];
  let score = 0;

  questions.forEach((question, index) => {
    const userAnswer = answers[index] || '';

    if (userAnswer === question.correctAnswer) {
      score += 1;
      return;
    }

    mistakes.push({
      question: question.question,
      userAnswer,
      correctAnswer: question.correctAnswer
    });
  });

  return {
    score,
    total: questions.length,
    percentage: Math.round((score / questions.length) * 100),
    mistakes
  };
}
