import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../utils/api.js';
import { useToast } from '../context/ToastContext.jsx';
import LoadingSkeleton from '../components/LoadingSkeleton.jsx';

const InterviewDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [interview, setInterview] = useState(null);
  const [activeTab, setActiveTab] = useState('topics');
  const [loading, setLoading] = useState(true);
  const [questionInput, setQuestionInput] = useState({ question: '', answer: '' });
  const { showToast } = useToast();

  useEffect(() => {
    fetchInterview();
  }, [id]);

  const fetchInterview = async () => {
    try {
      const response = await api.get(`/interviews/${id}`);
      setInterview(response.data.data);
    } catch (error) {
      console.error('Error fetching interview:', error);
      showToast('Error loading interview', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleTopicToggle = async (topicIndex) => {
    const updatedTopics = [...interview.topicsRequired];
    updatedTopics[topicIndex].completed = !updatedTopics[topicIndex].completed;

    try {
      const response = await api.put(`/interviews/${id}`, {
        topicsRequired: updatedTopics
      });
      setInterview(response.data.data);
      showToast('Topic updated', 'success');
    } catch (error) {
      console.error('Error updating topic:', error);
      showToast('Error updating topic', 'error');
    }
  };

  const handleAddQuestion = async (e) => {
    e.preventDefault();
    if (!questionInput.question || !questionInput.answer) return;

    const newQuestion = {
      question: questionInput.question,
      answer: questionInput.answer,
      addedAt: new Date()
    };

    try {
      const response = await api.put(`/interviews/${id}`, {
        pastQuestions: [...(interview.pastQuestions || []), newQuestion]
      });
      setInterview(response.data.data);
      setQuestionInput({ question: '', answer: '' });
      showToast('Question added successfully', 'success');
    } catch (error) {
      console.error('Error adding question:', error);
      showToast('Error adding question', 'error');
    }
  };

  const handleNotesUpdate = async (notes) => {
    try {
      await api.put(`/interviews/${id}`, {
        candidateNotes: notes
      });
      showToast('Notes saved', 'success');
    } catch (error) {
      console.error('Error updating notes:', error);
    }
  };

  if (loading) {
    return <LoadingSkeleton type="card" />;
  }

  if (!interview) {
    return (
      <div className="card text-center py-12">
        <p className="text-dark-text-secondary">Interview not found</p>
      </div>
    );
  }

  const tabs = [
    { id: 'topics', label: 'Topics Required', icon: '✓' },
    { id: 'questions', label: 'Past Questions', icon: '❓' },
    { id: 'notes', label: 'Candidate Notes', icon: '📝' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <button
            onClick={() => navigate(-1)}
            className="text-dark-text-secondary hover:text-accent-pink mb-4 inline-flex items-center gap-2 transition-colors"
          >
            ← Back
          </button>
          <h1 className="text-3xl font-bold text-dark-text">
            {interview.company} - {interview.role}
          </h1>
          <p className="text-dark-text-secondary mt-2">
            {new Date(interview.date).toLocaleDateString('en-US', {
              weekday: 'long',
              year: 'numeric',
              month: 'long',
              day: 'numeric',
              hour: '2-digit',
              minute: '2-digit'
            })}
          </p>
        </div>
        <div className="flex gap-2">
          {interview.tags && interview.tags.map((tag, index) => (
            <span key={index} className="badge bg-accent-blue/20 text-accent-blue border-accent-blue/30">
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap gap-4">
        <button className="btn-primary">
          Start Full Mock
        </button>
        <button className="btn-secondary">
          Practice Rounds
        </button>
        <button className="bg-accent-blue hover:bg-blue-600 text-white font-medium px-6 py-2 rounded-lg transition-all duration-200">
          Complete PAQ
        </button>
      </div>

      {/* Tabs */}
      <div className="border-b border-dark-border">
        <nav className="flex space-x-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`${
                activeTab === tab.id
                  ? 'border-accent-pink text-accent-pink'
                  : 'border-transparent text-dark-text-secondary hover:text-dark-text hover:border-dark-border'
              } py-4 px-1 border-b-2 font-medium text-sm transition-colors flex items-center gap-2`}
            >
              <span>{tab.icon}</span>
              <span>{tab.label}</span>
            </button>
          ))}
        </nav>
      </div>

      {/* Tab Content */}
      <div className="card">
        {activeTab === 'topics' && (
          <div>
            <h2 className="text-xl font-semibold mb-6 text-dark-text">Topics Required</h2>
            <div className="space-y-3">
              {(interview.topicsRequired || []).length === 0 ? (
                <p className="text-dark-text-secondary">No topics added yet</p>
              ) : (
                interview.topicsRequired.map((topic, index) => (
                  <div
                    key={index}
                    className={`flex items-center p-4 rounded-lg border transition-all ${
                      topic.completed
                        ? 'bg-green-500/10 border-green-500/30'
                        : 'bg-dark-card border-dark-border'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={topic.completed}
                      onChange={() => handleTopicToggle(index)}
                      className="h-5 w-5 text-accent-pink focus:ring-accent-pink border-dark-border rounded cursor-pointer"
                    />
                    <div className="ml-4 flex-1">
                      <span className={`text-dark-text ${topic.completed ? 'line-through text-dark-text-secondary' : ''}`}>
                        {topic.topic}
                      </span>
                      <span className={`ml-3 badge ${topic.importance === 'Core' ? 'badge-core' : 'badge-optional'}`}>
                        {topic.importance}
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {activeTab === 'questions' && (
          <div>
            <h2 className="text-xl font-semibold mb-6 text-dark-text">Past Questions</h2>
            <div className="space-y-4 mb-6">
              {(interview.pastQuestions || []).length === 0 ? (
                <p className="text-dark-text-secondary">No past questions added yet</p>
              ) : (
                interview.pastQuestions.map((qa, index) => (
                  <div key={index} className="bg-dark-card border border-dark-border rounded-lg p-4">
                    <h3 className="font-semibold text-dark-text mb-2">Q: {qa.question}</h3>
                    <p className="text-dark-text-secondary">A: {qa.answer}</p>
                    <p className="text-xs text-dark-text-secondary mt-2">
                      Added: {new Date(qa.addedAt).toLocaleDateString()}
                    </p>
                  </div>
                ))
              )}
            </div>
            <form onSubmit={handleAddQuestion} className="border-t border-dark-border pt-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-dark-text-secondary mb-2">Question</label>
                <input
                  type="text"
                  value={questionInput.question}
                  onChange={(e) => setQuestionInput({ ...questionInput, question: e.target.value })}
                  className="w-full bg-dark-card border border-dark-border rounded-lg px-4 py-2 text-dark-text focus:outline-none focus:ring-2 focus:ring-accent-blue"
                  placeholder="Enter question"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-dark-text-secondary mb-2">Answer</label>
                <textarea
                  value={questionInput.answer}
                  onChange={(e) => setQuestionInput({ ...questionInput, answer: e.target.value })}
                  className="w-full bg-dark-card border border-dark-border rounded-lg px-4 py-2 text-dark-text focus:outline-none focus:ring-2 focus:ring-accent-blue"
                  rows="3"
                  placeholder="Enter answer"
                  required
                />
              </div>
              <button type="submit" className="btn-primary">
                Add Question
              </button>
            </form>
          </div>
        )}

        {activeTab === 'notes' && (
          <div>
            <h2 className="text-xl font-semibold mb-6 text-dark-text">Candidate Notes</h2>
            <textarea
              className="w-full h-64 bg-dark-card border border-dark-border rounded-lg p-4 text-dark-text focus:outline-none focus:ring-2 focus:ring-accent-blue resize-none"
              value={interview.candidateNotes || ''}
              onChange={(e) => {
                setInterview({ ...interview, candidateNotes: e.target.value });
                handleNotesUpdate(e.target.value);
              }}
              placeholder="Add your notes here..."
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default InterviewDetail;
