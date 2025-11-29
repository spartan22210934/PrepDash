import { useState, useEffect } from 'react';
import api from '../utils/api.js';
import { useToast } from '../context/ToastContext.jsx';
import LoadingSkeleton from '../components/LoadingSkeleton.jsx';

const Curriculum = () => {
  const [modules, setModules] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expandedModules, setExpandedModules] = useState({});
  const { showToast } = useToast();

  useEffect(() => {
    fetchCurriculum();
  }, []);

  const fetchCurriculum = async () => {
    try {
      const response = await api.get('/curriculum');
      setModules(response.data.data);
      // Expand first module by default
      if (response.data.data.length > 0) {
        setExpandedModules({ [response.data.data[0]._id]: true });
      }
    } catch (error) {
      console.error('Error fetching curriculum:', error);
      showToast('Error loading curriculum', 'error');
    } finally {
      setLoading(false);
    }
  };

  const toggleModule = (moduleId) => {
    setExpandedModules((prev) => ({
      ...prev,
      [moduleId]: !prev[moduleId]
    }));
  };

  const handleVideoComplete = async (moduleId, videoId) => {
    try {
      await api.put(`/curriculum/${moduleId}/progress`, { videoId });
      fetchCurriculum();
      showToast('Progress updated!', 'success');
    } catch (error) {
      console.error('Error updating progress:', error);
      showToast('Error updating progress', 'error');
    }
  };

  if (loading) {
    return <LoadingSkeleton type="list" />;
  }

  const getDifficultyColor = (difficulty) => {
    switch (difficulty?.toLowerCase()) {
      case 'easy':
        return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'medium':
        return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
      case 'hard':
        return 'bg-red-500/20 text-red-400 border-red-500/30';
      default:
        return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-dark-text">Course Curriculum</h1>

      <div className="space-y-4">
        {modules.length === 0 ? (
          <div className="card text-center py-12">
            <p className="text-dark-text-secondary">No curriculum modules available.</p>
          </div>
        ) : (
          modules.map((module) => (
            <div key={module._id} className="card">
              <div
                className="flex justify-between items-start cursor-pointer"
                onClick={() => toggleModule(module._id)}
              >
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h2 className="text-2xl font-semibold text-dark-text">{module.moduleName}</h2>
                    <span className="badge bg-accent-pink/20 text-accent-pink border-accent-pink/30">
                      {module.completedVideos || 0}/{module.totalVideos || 0} Completed
                    </span>
                  </div>
                  {module.description && (
                    <p className="text-dark-text-secondary">{module.description}</p>
                  )}
                </div>
                <div className="flex items-center gap-4">
                  {/* Progress Circle */}
                  <div className="relative w-20 h-20">
                    <svg className="transform -rotate-90 w-20 h-20">
                      <circle
                        cx="40"
                        cy="40"
                        r="36"
                        stroke="currentColor"
                        strokeWidth="8"
                        fill="none"
                        className="text-dark-card"
                      />
                      <circle
                        cx="40"
                        cy="40"
                        r="36"
                        stroke="currentColor"
                        strokeWidth="8"
                        fill="none"
                        strokeDasharray={`${2 * Math.PI * 36}`}
                        strokeDashoffset={`${2 * Math.PI * 36 * (1 - (module.progress || 0) / 100)}`}
                        className="text-accent-teal transition-all duration-500"
                      />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-lg font-bold text-dark-text">{Math.round(module.progress || 0)}%</span>
                    </div>
                  </div>
                  <button className="text-dark-text-secondary hover:text-accent-pink transition-colors">
                    <svg
                      className={`w-6 h-6 transform transition-transform ${
                        expandedModules[module._id] ? 'rotate-180' : ''
                      }`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Expandable Content */}
              {expandedModules[module._id] && (
                <div className="mt-6 pt-6 border-t border-dark-border space-y-3 animate-slide-up">
                  {module.videoLinks && module.videoLinks.length > 0 ? (
                    module.videoLinks.map((video, index) => {
                      const isCompleted = module.completedVideos?.includes(video._id || index);
                      const difficulty = video.difficulty || 'medium';
                      return (
                        <div
                          key={index}
                          className={`flex items-center justify-between p-4 rounded-lg border transition-all ${
                            isCompleted
                              ? 'bg-green-500/10 border-green-500/30'
                              : 'bg-dark-card border-dark-border hover:border-accent-blue'
                          }`}
                        >
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <h3 className="font-medium text-dark-text">{video.title}</h3>
                              <span className={`badge ${getDifficultyColor(difficulty)}`}>
                                {difficulty}
                              </span>
                              {isCompleted && (
                                <span className="text-green-400 text-sm">✓</span>
                              )}
                            </div>
                            {video.duration && (
                              <p className="text-sm text-dark-text-secondary">
                                Duration: {Math.floor(video.duration / 60)}:
                                {String(video.duration % 60).padStart(2, '0')}
                              </p>
                            )}
                          </div>
                          <div className="flex gap-2">
                            {video.url && (
                              <a
                                href={video.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="bg-accent-blue hover:bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-all"
                              >
                                Watch Video
                              </a>
                            )}
                            <button
                              onClick={() => handleVideoComplete(module._id, video._id || index)}
                              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                                isCompleted
                                  ? 'bg-green-600 text-white'
                                  : 'bg-dark-surface border border-dark-border text-dark-text hover:bg-dark-card'
                              }`}
                            >
                              {isCompleted ? '✓ Completed' : 'Mark Complete'}
                            </button>
                          </div>
                        </div>
                      );
                    })
                  ) : (
                    <p className="text-dark-text-secondary">No videos available for this module.</p>
                  )}
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Curriculum;
