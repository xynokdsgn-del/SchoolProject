export function validateStartForm(form) {
  const fullName = form.fullName.trim();
  const topic = form.topic.trim();
  const grade = Number(form.grade);
  const questionCount = Number(form.questionCount);

  if (fullName.length < 2) {
    return invalid('Please enter your full name.');
  }

  if (!Number.isInteger(grade) || grade < 5 || grade > 11) {
    return invalid('Please choose a grade from 5 to 11.');
  }

  if (!Number.isInteger(questionCount) || questionCount < 5 || questionCount > 20) {
    return invalid('Please choose between 5 and 20 questions.');
  }

  if (topic.length < 2) {
    return invalid('Please enter a topic with at least 2 characters.');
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

function invalid(message) {
  return {
    valid: false,
    message
  };
}
