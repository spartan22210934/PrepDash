import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import api from '../utils/api.js';
import LoadingSkeleton from '../components/LoadingSkeleton.jsx';

const TestResult = () => {
  const { id } = useParams();
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchResult();
  }, [id]);

  const fetchResult = async () => {
    try {
      const response = await api.get(`/tests/${id}`);
      setResult(response.data.data);
    } catch (error) {
      console.error('Error fetching test result:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <LoadingSkeleton type="card" />;
  }

  if (!result) {
    return (
      <div className="card text-center py-12">
        <p className="text-dark-text-secondary">Test result not found</p>
      </div>
    );
  }

  const timeSpentMinutes = Math.floor(result.timeSpent / 60);
  const timeSpentSeconds = result.timeSpent % 60;

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-dark-text">Test Results</h1>

      {/* Score Breakdown */}
      <div className="card">
        <h2 className="text-2xl font-semibold mb-6 text-dark-text">Score Breakdown</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="text-center p-6 bg-gradient-to-br from-accent-blue/20 to-accent-blue/10 rounded-xl border border-accent-blue/30">
            <p className="text-sm text-dark-text-secondary mb-2">Total Score</p>
            <p className="text-4xl font-bold text-accent-blue">{result.score}%</p>
          </div>
          <div className="text-center p-6 bg-gradient-to-br from-green-500/20 to-green-500/10 rounded-xl border border-green-500/30">
            <p className="text-sm text-dark-text-secondary mb-2">Correct Answers</p>
            <p className="text-4xl font-bold text-green-400">
              {result.correctAnswers}/{result.totalQuestions}
            </p>
          </div>
          <div className="text-center p-6 bg-gradient-to-br from-accent-teal/20 to-accent-teal/10 rounded-xl border border-accent-teal/30">
            <p className="text-sm text-dark-text-secondary mb-2">Time Spent</p>
            <p className="text-4xl font-bold text-accent-teal">
              {timeSpentMinutes}m {timeSpentSeconds}s
            </p>
          </div>
          <div className="text-center p-6 bg-gradient-to-br from-accent-pink/20 to-accent-pink/10 rounded-xl border border-accent-pink/30">
            <p className="text-sm text-dark-text-secondary mb-2">Test Type</p>
            <p className="text-2xl font-bold text-accent-pink capitalize">{result.testType}</p>
          </div>
        </div>
      </div>

      {/* Performance Analysis */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Strengths */}
        <div className="card">
          <h2 className="text-xl font-semibold mb-4 text-green-400 flex items-center gap-2">
            <span>💪</span>
            <span>Strengths</span>
          </h2>
          {result.strengths && result.strengths.length > 0 ? (
            <div className="space-y-3">
              {result.strengths.map((strength, index) => (
                <div key={index} className="bg-green-500/10 border border-green-500/30 rounded-lg p-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-dark-text font-medium">{strength.topic}</span>
                    <span className="text-green-400 font-bold">{strength.score}%</span>
                  </div>
                  <div className="w-full bg-dark-card rounded-full h-2">
                    <div
                      className="bg-green-400 h-2 rounded-full transition-all duration-500"
                      style={{ width: `${strength.score}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-dark-text-secondary">No strengths identified</p>
          )}
        </div>

        {/* Weaknesses */}
        <div className="card">
          <h2 className="text-xl font-semibold mb-4 text-red-400 flex items-center gap-2">
            <span>⚠️</span>
            <span>Weaknesses</span>
          </h2>
          {result.weaknesses && result.weaknesses.length > 0 ? (
            <div className="space-y-3">
              {result.weaknesses.map((weakness, index) => (
                <div key={index} className="bg-red-500/10 border border-red-500/30 rounded-lg p-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-dark-text font-medium">{weakness.topic}</span>
                    <span className="text-red-400 font-bold">{weakness.score}%</span>
                  </div>
                  <div className="w-full bg-dark-card rounded-full h-2">
                    <div
                      className="bg-red-400 h-2 rounded-full transition-all duration-500"
                      style={{ width: `${weakness.score || 10}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-dark-text-secondary">No weaknesses identified</p>
          )}
        </div>
      </div>

      {/* Recommended Learning Path */}
      {result.recommendedLearningPath && result.recommendedLearningPath.length > 0 && (
        <div className="card">
          <h2 className="text-2xl font-semibold mb-6 text-dark-text flex items-center gap-2">
            <span>📚</span>
            <span>Recommended Learning Path</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {result.recommendedLearningPath.map((item, index) => (
              <div
                key={index}
                className="bg-dark-card border-l-4 border-accent-blue rounded-lg p-4 hover:border-accent-pink transition-colors"
              >
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-semibold text-dark-text">{item.topic}</h3>
                  <span className={`badge ${
                    item.priority === 'high'
                      ? 'bg-red-500/20 text-red-400 border-red-500/30'
                      : item.priority === 'medium'
                      ? 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30'
                      : 'bg-green-500/20 text-green-400 border-green-500/30'
                  }`}>
                    {item.priority} priority
                  </span>
                </div>
                {item.resources && item.resources.length > 0 && (
                  <ul className="mt-3 space-y-1">
                    {item.resources.map((resource, rIndex) => (
                      <li key={rIndex} className="text-sm text-accent-teal flex items-center gap-2">
                        <span>→</span>
                        <span>{resource}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Answer Review */}
      <div className="card">
        <h2 className="text-2xl font-semibold mb-6 text-dark-text">Answer Review</h2>
        <div className="space-y-4">
          {result.answers && result.answers.length > 0 ? (
            result.answers.map((answer, index) => (
              <div
                key={index}
                className={`p-4 rounded-lg border-2 ${
                  answer.isCorrect
                    ? 'bg-green-500/10 border-green-500/30'
                    : 'bg-red-500/10 border-red-500/30'
                }`}
              >
                <div className="flex items-start justify-between mb-3">
                  <span className="font-medium text-dark-text">Question {index + 1}</span>
                  <span
                    className={`badge ${
                      answer.isCorrect
                        ? 'bg-green-500/20 text-green-400 border-green-500/30'
                        : 'bg-red-500/20 text-red-400 border-red-500/30'
                    }`}
                  >
                    {answer.isCorrect ? '✓ Correct' : '✗ Incorrect'}
                  </span>
                </div>
                <div className="space-y-2 text-sm">
                  <p>
                    <span className="text-dark-text-secondary">Your Answer:</span>{' '}
                    <span className={answer.isCorrect ? 'text-green-400' : 'text-red-400'}>
                      {answer.selectedAnswer || 'Not answered'}
                    </span>
                  </p>
                  {!answer.isCorrect && (
                    <p>
                      <span className="text-dark-text-secondary">Correct Answer:</span>{' '}
                      <span className="text-green-400">{answer.correctAnswer}</span>
                    </p>
                  )}
                </div>
              </div>
            ))
          ) : (
            <p className="text-dark-text-secondary">No answer details available</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default TestResult;
