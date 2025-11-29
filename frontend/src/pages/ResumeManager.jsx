import { useState, useEffect, useRef } from 'react';
import api from '../utils/api.js';
import { useToast } from '../context/ToastContext.jsx';
import LoadingSkeleton from '../components/LoadingSkeleton.jsx';
import Modal from '../components/Modal.jsx';

const ResumeManager = () => {
  const [resumes, setResumes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [dragActive, setDragActive] = useState(false);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const fileInputRef = useRef(null);
  const { showToast } = useToast();

  useEffect(() => {
    fetchResumes();
  }, []);

  const fetchResumes = async () => {
    try {
      const response = await api.get('/resumes');
      setResumes(response.data.data);
    } catch (error) {
      console.error('Error fetching resumes:', error);
      showToast('Error loading resumes', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      await uploadFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileSelect = async (e) => {
    if (e.target.files && e.target.files[0]) {
      await uploadFile(e.target.files[0]);
    }
  };

  const uploadFile = async (file) => {
    const formData = new FormData();
    formData.append('resume', file);

    try {
      const response = await api.post('/resumes/upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });
      setResumes([response.data.data, ...resumes]);
      showToast('Resume uploaded successfully!', 'success');
    } catch (error) {
      console.error('Error uploading resume:', error);
      showToast('Error uploading resume. Please try again.', 'error');
    }
  };

  const handleAISuggestions = async (resumeId) => {
    const mockSuggestions = [
      {
        originalText: 'Worked on various projects',
        suggestedText: 'Led development of scalable web applications serving 10K+ users',
        reason: 'More specific and impactful with quantifiable results',
        applied: false
      },
      {
        originalText: 'Good at coding',
        suggestedText: 'Proficient in full-stack development with expertise in React, Node.js, and MongoDB',
        reason: 'More professional and specific',
        applied: false
      }
    ];

    try {
      await api.post(`/resumes/${resumeId}/suggestions`, {
        suggestions: mockSuggestions
      });
      fetchResumes();
      showToast('AI suggestions generated!', 'success');
    } catch (error) {
      console.error('Error adding suggestions:', error);
      showToast('Error generating suggestions', 'error');
    }
  };

  const handleApplySuggestion = async (resumeId, suggestionId) => {
    try {
      await api.put(`/resumes/${resumeId}/suggestions/${suggestionId}`);
      fetchResumes();
      showToast('Suggestion applied successfully!', 'success');
    } catch (error) {
      console.error('Error applying suggestion:', error);
      showToast('Error applying suggestion', 'error');
    }
  };

  if (loading) {
    return <LoadingSkeleton type="list" />;
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-dark-text">Resume Manager</h1>
        <button
          onClick={() => setShowCreateModal(true)}
          className="btn-primary"
        >
          Create New Resume
        </button>
      </div>

      {/* Upload Area */}
      <div
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        className={`border-2 border-dashed rounded-xl p-12 text-center transition-all ${
          dragActive
            ? 'border-accent-pink bg-accent-pink/10'
            : 'border-dark-border bg-dark-card hover:border-accent-teal'
        }`}
      >
        <div className="max-w-md mx-auto">
          <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-accent-teal/20 flex items-center justify-center">
            <span className="text-4xl">📄</span>
          </div>
          <p className="text-dark-text text-lg mb-2">
            Drag and drop your resume here
          </p>
          <p className="text-dark-text-secondary mb-4">or</p>
          <button
            onClick={() => fileInputRef.current?.click()}
            className="btn-secondary"
          >
            Browse Files
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept=".pdf,.doc,.docx"
            onChange={handleFileSelect}
            className="hidden"
          />
          <p className="text-xs text-dark-text-secondary mt-4">
            Supports PDF, DOC, DOCX (Max 5MB)
          </p>
        </div>
      </div>

      {/* LinkedIn Import */}
      <div className="card">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold text-dark-text mb-2">LinkedIn Import</h2>
            <p className="text-dark-text-secondary text-sm">
              Import your LinkedIn profile to create a resume automatically
            </p>
          </div>
          <button className="btn-outline flex items-center gap-2">
            <span>🔗</span>
            <span>Import from LinkedIn</span>
          </button>
        </div>
      </div>

      {/* Resumes List */}
      <div className="space-y-6">
        {resumes.length === 0 ? (
          <div className="card text-center py-12">
            <p className="text-dark-text-secondary mb-4">No resumes uploaded yet.</p>
            <button onClick={() => fileInputRef.current?.click()} className="btn-primary">
              Upload Your First Resume
            </button>
          </div>
        ) : (
          resumes.map((resume) => (
            <div key={resume._id} className="card">
              <div className="flex justify-between items-start mb-6">
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-dark-text mb-2">{resume.fileName}</h3>
                  <p className="text-dark-text-secondary text-sm">
                    Uploaded: {new Date(resume.createdAt).toLocaleDateString('en-US', {
                      month: 'long',
                      day: 'numeric',
                      year: 'numeric'
                    })}
                  </p>
                </div>
                <button
                  onClick={() => handleAISuggestions(resume._id)}
                  className="bg-accent-blue hover:bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-all"
                >
                  Get AI Suggestions
                </button>
              </div>

              {/* Progress Tracker */}
              <div className="mb-6">
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-dark-text-secondary">Completion Progress</span>
                  <span className="text-dark-text font-medium">{resume.progress}%</span>
                </div>
                <div className="w-full bg-dark-card rounded-full h-3 overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-accent-pink to-accent-teal h-3 rounded-full transition-all duration-500"
                    style={{ width: `${resume.progress}%` }}
                  ></div>
                </div>
                <div className="flex justify-between mt-2 text-xs text-dark-text-secondary">
                  <span>Basic Info</span>
                  <span>Experience</span>
                  <span>Skills</span>
                  <span>Review</span>
                </div>
              </div>

              {/* Resume Preview Placeholder */}
              <div className="bg-dark-card border border-dark-border rounded-lg p-8 mb-6 text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-accent-blue/20 flex items-center justify-center">
                  <span className="text-3xl">📋</span>
                </div>
                <p className="text-dark-text-secondary">Resume Preview</p>
                <p className="text-xs text-dark-text-secondary mt-2">{resume.fileName}</p>
              </div>

              {/* AI Suggestions */}
              {resume.aiSuggestions && resume.aiSuggestions.length > 0 && (
                <div className="border-t border-dark-border pt-6">
                  <h4 className="font-semibold text-dark-text mb-4 flex items-center gap-2">
                    <span>✨</span>
                    <span>AI Suggestions</span>
                  </h4>
                  <div className="space-y-4">
                    {resume.aiSuggestions.map((suggestion, index) => (
                      <div
                        key={index}
                        className={`p-4 rounded-lg border ${
                          suggestion.applied
                            ? 'bg-green-500/10 border-green-500/30'
                            : 'bg-accent-pink/10 border-accent-pink/30'
                        }`}
                      >
                        <div className="mb-3">
                          <p className="text-sm text-dark-text-secondary mb-1">
                            <strong className="text-dark-text">Original:</strong> {suggestion.originalText}
                          </p>
                          <p className="text-sm text-dark-text mb-1">
                            <strong>Suggested:</strong> {suggestion.suggestedText}
                          </p>
                          <p className="text-xs text-accent-teal mt-2">{suggestion.reason}</p>
                        </div>
                        {!suggestion.applied ? (
                          <button
                            onClick={() => handleApplySuggestion(resume._id, suggestion._id)}
                            className="btn-primary text-sm"
                          >
                            Apply Suggestion
                          </button>
                        ) : (
                          <span className="inline-flex items-center gap-2 text-green-400 text-sm font-medium">
                            <span>✓</span>
                            <span>Applied</span>
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))
        )}
      </div>

      {/* Create New Resume Modal */}
      <Modal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        title="Create New Resume"
      >
        <div className="space-y-4">
          <p className="text-dark-text-secondary">
            Start building your resume from scratch. You can add sections, customize formatting, and export when ready.
          </p>
          <div className="flex gap-4">
            <button
              onClick={() => setShowCreateModal(false)}
              className="flex-1 btn-outline"
            >
              Cancel
            </button>
            <button
              onClick={() => {
                setShowCreateModal(false);
                showToast('Resume builder coming soon!', 'info');
              }}
              className="flex-1 btn-primary"
            >
              Create Resume
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default ResumeManager;
