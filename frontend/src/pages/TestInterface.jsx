import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../utils/api.js';
import { useToast } from '../context/ToastContext.jsx';

const TestInterface = () => {
  const [questions, setQuestions] = useState([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(3600); // 60 minutes in seconds
  const [testStarted, setTestStarted] = useState(false);
  const navigate = useNavigate();
  const { showToast } = useToast();

  // Mock questions - in production, these would come from the API
  const mockQuestions = [
    {
      id: 1,
      question: 'What is the time complexity of binary search?',
      options: ['O(n)', 'O(log n)', 'O(n log n)', 'O(1)'],
      correct: 'O(log n)'
    },
    {
      id: 2,
      question: 'Which data structure follows LIFO principle?',
      options: ['Queue', 'Stack', 'Array', 'Linked List'],
      correct: 'Stack'
    },
    {
      id: 3,
      question: 'What is the space complexity of merge sort?',
      options: ['O(1)', 'O(n)', 'O(log n)', 'O(n log n)'],
      correct: 'O(n)'
    },
    {
      id: 4,
      question: 'Which algorithm is used for finding shortest path in a graph?',
      options: ['BFS', 'DFS', "Dijkstra's", 'All of the above'],
      correct: "Dijkstra's"
    },
    {
      id: 5,
      question: 'What is the time complexity of quicksort in average case?',
      options: ['O(n)', 'O(n log n)', 'O(n²)', 'O(log n)'],
      correct: 'O(n log n)'
    }
  ];

  useEffect(() => {
    if (testStarted && timeLeft > 0) {
      const timer = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
      return () => clearInterval(timer);
    } else if (testStarted && timeLeft === 0) {
      handleSubmit();
    }
  }, [testStarted, timeLeft]);

  const startTest = () => {
    setQuestions(mockQuestions);
    setTestStarted(true);
  };

  const handleAnswerSelect = (questionId, answer) => {
    setAnswers({ ...answers, [questionId]: answer });
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const handleSubmit = async () => {
    const correctAnswers = questions.filter(
      (q) => answers[q.id] === q.correct
    ).length;

    const score = (correctAnswers / questions.length) * 100;

    const strengths = questions
      .filter((q) => answers[q.id] === q.correct)
      .map((q) => ({ topic: q.question.split(' ')[0], score: 100 }));

    const weaknesses = questions
      .filter((q) => answers[q.id] !== q.correct)
      .map((q) => ({ topic: q.question.split(' ')[0], score: 0 }));

    const testResult = {
      testType: 'aptitude',
      score,
      totalQuestions: questions.length,
      correctAnswers,
      timeSpent: 3600 - timeLeft,
      strengths,
      weaknesses,
      answers: questions.map((q) => ({
        questionId: q.id,
        selectedAnswer: answers[q.id] || '',
        correctAnswer: q.correct,
        isCorrect: answers[q.id] === q.correct
      })),
      recommendedLearningPath: weaknesses.map((w) => ({
        topic: w.topic,
        priority: 'high',
        resources: [`Study ${w.topic}`]
      }))
    };

    try {
      const response = await api.post('/tests', testResult);
      showToast('Test submitted successfully!', 'success');
      navigate(`/tests/${response.data.data._id}`);
    } catch (error) {
      console.error('Error submitting test:', error);
      showToast('Error submitting test', 'error');
    }
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  const progress = questions.length > 0 ? ((currentQuestion + 1) / questions.length) * 100 : 0;
  const answeredCount = Object.keys(answers).length;

  if (!testStarted) {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="card text-center py-12">
          <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-accent-pink/20 flex items-center justify-center">
            <span className="text-5xl">📝</span>
          </div>
          <h1 className="text-3xl font-bold text-dark-text mb-4">Aptitude Test</h1>
          <p className="text-dark-text-secondary mb-6 max-w-md mx-auto">
            This test contains {mockQuestions.length} questions. You have 60 minutes to complete it.
            Answer all questions to the best of your ability.
          </p>
          <div className="flex flex-col gap-4 max-w-md mx-auto mb-6">
            <div className="flex items-center justify-between p-4 bg-dark-card rounded-lg">
              <span className="text-dark-text-secondary">Total Questions</span>
              <span className="text-dark-text font-semibold">{mockQuestions.length}</span>
            </div>
            <div className="flex items-center justify-between p-4 bg-dark-card rounded-lg">
              <span className="text-dark-text-secondary">Time Limit</span>
              <span className="text-dark-text font-semibold">60 minutes</span>
            </div>
            <div className="flex items-center justify-between p-4 bg-dark-card rounded-lg">
              <span className="text-dark-text-secondary">Passing Score</span>
              <span className="text-dark-text font-semibold">60%</span>
            </div>
          </div>
          <button
            onClick={startTest}
            className="btn-primary text-lg px-8 py-3"
          >
            Start Test
          </button>
        </div>
      </div>
    );
  }

  if (questions.length === 0) {
    return <div className="card text-center py-12">Loading questions...</div>;
  }

  const currentQ = questions[currentQuestion];

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Timer and Progress Bar */}
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-4">
            <div className={`text-3xl font-bold ${timeLeft < 300 ? 'text-red-400' : 'text-accent-teal'}`}>
              {formatTime(timeLeft)}
            </div>
            <div className="text-dark-text-secondary">
              Question {currentQuestion + 1} of {questions.length}
            </div>
          </div>
          <div className="text-sm text-dark-text-secondary">
            Answered: {answeredCount}/{questions.length}
          </div>
        </div>
        <div className="w-full bg-dark-card rounded-full h-3 overflow-hidden">
          <div
            className="bg-gradient-to-r from-accent-pink to-accent-teal h-3 rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>

      {/* Question Card */}
      <div className="card">
        <div className="mb-6">
          <span className="badge bg-accent-blue/20 text-accent-blue border-accent-blue/30 mb-4">
            Question {currentQuestion + 1}
          </span>
          <h2 className="text-2xl font-semibold text-dark-text">{currentQ.question}</h2>
        </div>
        <div className="space-y-3">
          {currentQ.options.map((option, index) => (
            <label
              key={index}
              className={`flex items-center p-4 rounded-lg border-2 cursor-pointer transition-all ${
                answers[currentQ.id] === option
                  ? 'border-accent-pink bg-accent-pink/10'
                  : 'border-dark-border bg-dark-card hover:border-accent-blue hover:bg-dark-surface'
              }`}
            >
              <input
                type="radio"
                name={`question-${currentQ.id}`}
                value={option}
                checked={answers[currentQ.id] === option}
                onChange={() => handleAnswerSelect(currentQ.id, option)}
                className="h-5 w-5 text-accent-pink focus:ring-accent-pink border-dark-border cursor-pointer"
              />
              <span className="ml-4 text-dark-text flex-1">{option}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Navigation */}
      <div className="flex justify-between items-center">
        <button
          onClick={handlePrevious}
          disabled={currentQuestion === 0}
          className="btn-outline disabled:opacity-50 disabled:cursor-not-allowed"
        >
          ← Previous
        </button>
        <div className="flex gap-2">
          {questions.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentQuestion(index)}
              className={`w-10 h-10 rounded-lg font-medium transition-all ${
                index === currentQuestion
                  ? 'bg-accent-pink text-white'
                  : answers[questions[index].id]
                  ? 'bg-accent-teal/20 text-accent-teal border border-accent-teal/30'
                  : 'bg-dark-card text-dark-text-secondary border border-dark-border hover:border-accent-blue'
              }`}
            >
              {index + 1}
            </button>
          ))}
        </div>
        {currentQuestion === questions.length - 1 ? (
          <button
            onClick={handleSubmit}
            className="btn-primary"
          >
            Submit Test
          </button>
        ) : (
          <button
            onClick={handleNext}
            className="btn-secondary"
          >
            Next →
          </button>
        )}
      </div>
    </div>
  );
};

export default TestInterface;
