import { lazy, Suspense, useState } from 'react';

import BackgroundFX from './components/BackgroundFX.jsx';
import LoadingScreen from './components/LoadingScreen.jsx';
import Shell from './components/Shell.jsx';
import { generateTest, sendResultsEmail } from './lib/api.js';
import { calculateResults } from './lib/results.js';
import { validateStartForm } from './lib/validation.js';

const HomePage = lazy(() => import('./pages/HomePage.jsx'));
const TestPage = lazy(() => import('./pages/TestPage.jsx'));
const ResultsPage = lazy(() => import('./pages/ResultsPage.jsx'));

const initialForm = {
  fullName: '',
  grade: '8',
  questionCount: '10',
  topic: ''
};

export default function App() {
  const [screen, setScreen] = useState('home');
  const [form, setForm] = useState(initialForm);
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [emailStatus, setEmailStatus] = useState({ state: 'idle', message: '' });

  const results = calculateResults(questions, answers);

  async function handleStartSubmit(event) {
    event.preventDefault();
    setError('');
    setEmailStatus({ state: 'idle', message: '' });

    const validation = validateStartForm(form);

    if (!validation.valid) {
      setError(validation.message);
      return;
    }

    setLoading(true);

    try {
      const response = await generateTest(validation.data);
      setQuestions(response.questions);
      setAnswers(new Array(response.questions.length).fill(''));
      setCurrentIndex(0);
      setScreen('test');
    } catch (requestError) {
      setError(requestError.message || 'Could not generate questions. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  function handleAnswerChange(value) {
    setAnswers((previous) => {
      const next = [...previous];
      next[currentIndex] = value;
      return next;
    });
  }

  function handleNext() {
    if (!answers[currentIndex]) {
      return;
    }

    if (currentIndex === questions.length - 1) {
      setScreen('results');
      return;
    }

    setCurrentIndex((previous) => previous + 1);
  }

  function handleGoHome() {
    setForm(initialForm);
    setQuestions([]);
    setAnswers([]);
    setCurrentIndex(0);
    setError('');
    setLoading(false);
    setEmailStatus({ state: 'idle', message: '' });
    setScreen('home');
  }

  async function handleSendEmail(email) {
    setEmailStatus({ state: 'loading', message: '' });

    try {
      await sendResultsEmail({
        email,
        studentName: form.fullName,
        grade: Number(form.grade),
        topic: form.topic.trim(),
        score: results.score,
        total: results.total,
        percentage: results.percentage,
        mistakes: results.mistakes
      });

      setEmailStatus({ state: 'success', message: 'Results sent successfully.' });
    } catch (requestError) {
      setEmailStatus({
        state: 'error',
        message: requestError.message || 'Could not send email. Please try again.'
      });
    }
  }

  return (
    <div className="app-shell">
      <BackgroundFX />
      <Shell showHomeButton={screen !== 'home'} onHome={handleGoHome}>
        <Suspense fallback={<div className="card muted-card">Loading interface...</div>}>
          {screen === 'home' && (
            <HomePage
              form={form}
              setForm={setForm}
              onSubmit={handleStartSubmit}
              error={error}
            />
          )}

          {screen === 'test' && (
            <TestPage
              question={questions[currentIndex]}
              questionNumber={currentIndex + 1}
              totalQuestions={questions.length}
              selectedAnswer={answers[currentIndex]}
              onAnswerChange={handleAnswerChange}
              onNext={handleNext}
            />
          )}

          {screen === 'results' && (
            <ResultsPage
              studentName={form.fullName}
              grade={form.grade}
              topic={form.topic}
              results={results}
              onSendEmail={handleSendEmail}
              emailStatus={emailStatus}
            />
          )}
        </Suspense>
      </Shell>

      {loading ? <LoadingScreen /> : null}
    </div>
  );
}
