import { useState } from 'react';
import api from '../utils/api.js';
import { useToast } from '../context/ToastContext.jsx';

const AddInterview = ({ onSuccess, onCancel }) => {
  const [formData, setFormData] = useState({
    company: '',
    role: '',
    date: '',
    package: '',
    tags: '',
    topicsRequired: []
  });
  const [topicInput, setTopicInput] = useState({ topic: '', importance: 'Core' });
  const { showToast } = useToast();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleAddTopic = () => {
    if (topicInput.topic.trim()) {
      setFormData({
        ...formData,
        topicsRequired: [
          ...formData.topicsRequired,
          { topic: topicInput.topic, importance: topicInput.importance, completed: false }
        ]
      });
      setTopicInput({ topic: '', importance: 'Core' });
    }
  };

  const handleRemoveTopic = (index) => {
    setFormData({
      ...formData,
      topicsRequired: formData.topicsRequired.filter((_, i) => i !== index)
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const interviewData = {
        ...formData,
        tags: formData.tags.split(',').map((tag) => tag.trim()).filter(Boolean),
        date: new Date(formData.date)
      };
      await api.post('/interviews', interviewData);
      showToast('Interview added successfully!', 'success');
      onSuccess();
    } catch (error) {
      console.error('Error creating interview:', error);
      showToast('Error creating interview. Please try again.', 'error');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-dark-text-secondary mb-2">Company *</label>
          <input
            type="text"
            name="company"
            required
            value={formData.company}
            onChange={handleChange}
            className="w-full bg-dark-card border border-dark-border rounded-lg px-4 py-2 text-dark-text focus:outline-none focus:ring-2 focus:ring-accent-blue"
            placeholder="Company name"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-dark-text-secondary mb-2">Role *</label>
          <input
            type="text"
            name="role"
            required
            value={formData.role}
            onChange={handleChange}
            className="w-full bg-dark-card border border-dark-border rounded-lg px-4 py-2 text-dark-text focus:outline-none focus:ring-2 focus:ring-accent-blue"
            placeholder="Job role"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-dark-text-secondary mb-2">Date *</label>
          <input
            type="datetime-local"
            name="date"
            required
            value={formData.date}
            onChange={handleChange}
            className="w-full bg-dark-card border border-dark-border rounded-lg px-4 py-2 text-dark-text focus:outline-none focus:ring-2 focus:ring-accent-blue"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-dark-text-secondary mb-2">Package</label>
          <input
            type="text"
            name="package"
            value={formData.package}
            onChange={handleChange}
            className="w-full bg-dark-card border border-dark-border rounded-lg px-4 py-2 text-dark-text focus:outline-none focus:ring-2 focus:ring-accent-blue"
            placeholder="e.g., 15 LPA"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-dark-text-secondary mb-2">Tags (comma-separated)</label>
        <input
          type="text"
          name="tags"
          value={formData.tags}
          onChange={handleChange}
          placeholder="e.g., On-campus, Technical Round, Frontend"
          className="w-full bg-dark-card border border-dark-border rounded-lg px-4 py-2 text-dark-text placeholder-dark-text-secondary focus:outline-none focus:ring-2 focus:ring-accent-blue"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-dark-text-secondary mb-2">Topics Required</label>
        <div className="flex gap-2 mb-3">
          <input
            type="text"
            value={topicInput.topic}
            onChange={(e) => setTopicInput({ ...topicInput, topic: e.target.value })}
            placeholder="Topic name"
            className="flex-1 bg-dark-card border border-dark-border rounded-lg px-4 py-2 text-dark-text placeholder-dark-text-secondary focus:outline-none focus:ring-2 focus:ring-accent-blue"
          />
          <select
            value={topicInput.importance}
            onChange={(e) => setTopicInput({ ...topicInput, importance: e.target.value })}
            className="bg-dark-card border border-dark-border rounded-lg px-4 py-2 text-dark-text focus:outline-none focus:ring-2 focus:ring-accent-blue"
          >
            <option value="Core">Core</option>
            <option value="Optional">Optional</option>
          </select>
          <button
            type="button"
            onClick={handleAddTopic}
            className="btn-secondary"
          >
            Add
          </button>
        </div>
        <div className="space-y-2">
          {formData.topicsRequired.map((topic, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-dark-card rounded-lg border border-dark-border">
              <span className="text-dark-text">{topic.topic}</span>
              <div className="flex items-center gap-2">
                <span className={topic.importance === 'Core' ? 'badge badge-core' : 'badge badge-optional'}>
                  {topic.importance}
                </span>
                <button
                  type="button"
                  onClick={() => handleRemoveTopic(index)}
                  className="text-red-400 hover:text-red-300"
                >
                  ×
                </button>
              </div>
            </div>
          ))}
          {formData.topicsRequired.length === 0 && (
            <p className="text-dark-text-secondary text-sm">No topics added yet</p>
          )}
        </div>
      </div>

      <div className="flex gap-4 pt-4 border-t border-dark-border">
        <button
          type="button"
          onClick={onCancel}
          className="flex-1 btn-outline"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="flex-1 btn-primary"
        >
          Create Interview
        </button>
      </div>
    </form>
  );
};

export default AddInterview;
