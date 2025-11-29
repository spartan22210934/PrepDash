import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/api.js';
import { useToast } from '../context/ToastContext.jsx';
import Modal from '../components/Modal.jsx';
import LoadingSkeleton from '../components/LoadingSkeleton.jsx';
import AddInterview from './AddInterview.jsx';

const Dashboard = () => {
  const [interviews, setInterviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({ role: '', dateFrom: '', dateTo: '', package: '' });
  const [showAddModal, setShowAddModal] = useState(false);
  const [stats, setStats] = useState({
    recentInterviews: 0,
    upcomingMock: null,
    latestScore: null
  });
  const { showToast } = useToast();

  useEffect(() => {
    fetchInterviews();
    fetchStats();
  }, [filters]);

  const fetchInterviews = async () => {
    try {
      const params = new URLSearchParams();
      if (filters.role) params.append('role', filters.role);
      if (filters.dateFrom) params.append('dateFrom', filters.dateFrom);
      if (filters.dateTo) params.append('dateTo', filters.dateTo);
      if (filters.package) params.append('package', filters.package);

      const response = await api.get(`/interviews?${params.toString()}`);
      let filtered = response.data.data;

      if (searchTerm) {
        filtered = filtered.filter(
          (interview) =>
            interview.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
            interview.role.toLowerCase().includes(searchTerm.toLowerCase())
        );
      }

      setInterviews(filtered);
    } catch (error) {
      console.error('Error fetching interviews:', error);
      showToast('Error loading interviews', 'error');
    } finally {
      setLoading(false);
    }
  };

  const fetchStats = async () => {
    try {
      const [interviewsRes, latestScoreRes] = await Promise.all([
        api.get('/interviews'),
        api.get('/tests/latest')
      ]);

      const allInterviews = interviewsRes.data.data;
      const recentCount = allInterviews.filter(
        (i) => new Date(i.date) <= new Date() && i.status === 'completed'
      ).length;

      const upcoming = allInterviews
        .filter((i) => new Date(i.date) > new Date() && i.status === 'upcoming')
        .sort((a, b) => new Date(a.date) - new Date(b.date))[0];

      setStats({
        recentInterviews: recentCount,
        upcomingMock: upcoming,
        latestScore: latestScoreRes.data.data
      });
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  const handleFilterChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const handleInterviewAdded = () => {
    setShowAddModal(false);
    fetchInterviews();
    fetchStats();
    showToast('Interview added successfully!', 'success');
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <LoadingSkeleton type="card" />
        <LoadingSkeleton type="list" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-dark-text-secondary text-sm mb-2">Recent Interviews</p>
              <p className="text-4xl font-bold text-dark-text">{stats.recentInterviews}</p>
            </div>
            <div className="w-16 h-16 rounded-full bg-accent-pink/20 flex items-center justify-center">
              <span className="text-3xl">📊</span>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-dark-text-secondary text-sm mb-2">Upcoming Mock</p>
              <p className="text-xl font-bold text-dark-text mb-2">
                {stats.upcomingMock
                  ? new Date(stats.upcomingMock.date).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric'
                    })
                  : 'No upcoming mocks'}
              </p>
              {stats.upcomingMock && (
                <Link
                  to="/schedule"
                  className="text-accent-teal hover:text-accent-blue text-sm font-medium inline-flex items-center gap-1"
                >
                  View Schedule →
                </Link>
              )}
            </div>
            <div className="w-16 h-16 rounded-full bg-accent-teal/20 flex items-center justify-center">
              <span className="text-3xl">📅</span>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-dark-text-secondary text-sm mb-2">Latest Score</p>
              <p className="text-4xl font-bold text-dark-text">
                {stats.latestScore ? `${stats.latestScore.score}%` : 'N/A'}
              </p>
              {stats.latestScore && (
                <Link
                  to={`/tests/${stats.latestScore._id}`}
                  className="text-accent-teal hover:text-accent-blue text-sm font-medium inline-flex items-center gap-1 mt-2"
                >
                  View Report →
                </Link>
              )}
            </div>
            <div className="w-16 h-16 rounded-full bg-accent-blue/20 flex items-center justify-center">
              <span className="text-3xl">🎯</span>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="card">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-dark-text-secondary mb-2">Role</label>
            <input
              type="text"
              name="role"
              placeholder="Filter by role"
              className="w-full bg-dark-card border border-dark-border rounded-lg px-4 py-2 text-dark-text placeholder-dark-text-secondary focus:outline-none focus:ring-2 focus:ring-accent-blue"
              value={filters.role}
              onChange={handleFilterChange}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-dark-text-secondary mb-2">Date From</label>
            <input
              type="date"
              name="dateFrom"
              className="w-full bg-dark-card border border-dark-border rounded-lg px-4 py-2 text-dark-text focus:outline-none focus:ring-2 focus:ring-accent-blue"
              value={filters.dateFrom}
              onChange={handleFilterChange}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-dark-text-secondary mb-2">Date To</label>
            <input
              type="date"
              name="dateTo"
              className="w-full bg-dark-card border border-dark-border rounded-lg px-4 py-2 text-dark-text focus:outline-none focus:ring-2 focus:ring-accent-blue"
              value={filters.dateTo}
              onChange={handleFilterChange}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-dark-text-secondary mb-2">Package</label>
            <input
              type="text"
              name="package"
              placeholder="Filter by package"
              className="w-full bg-dark-card border border-dark-border rounded-lg px-4 py-2 text-dark-text placeholder-dark-text-secondary focus:outline-none focus:ring-2 focus:ring-accent-blue"
              value={filters.package}
              onChange={handleFilterChange}
            />
          </div>
        </div>
      </div>

      {/* Interviews Section */}
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-dark-text">Interviews</h2>
        <button
          onClick={() => setShowAddModal(true)}
          className="btn-primary flex items-center gap-2"
        >
          <span>+</span>
          <span>Add Interview</span>
        </button>
      </div>

      {/* Interview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {interviews.length === 0 ? (
          <div className="col-span-full card text-center py-12">
            <p className="text-dark-text-secondary mb-4">No interviews found. Add your first interview!</p>
            <button onClick={() => setShowAddModal(true)} className="btn-primary">
              + Add Interview
            </button>
          </div>
        ) : (
          interviews.map((interview) => (
            <Link
              key={interview._id}
              to={`/interviews/${interview._id}`}
              className="card hover:border-accent-pink/50 transition-all group"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-dark-text group-hover:text-accent-pink transition-colors mb-1">
                    {interview.company}
                  </h3>
                  <p className="text-accent-teal font-medium">{interview.role}</p>
                </div>
                <span
                  className={`badge ${
                    interview.status === 'upcoming'
                      ? 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30'
                      : interview.status === 'completed'
                      ? 'bg-green-500/20 text-green-400 border-green-500/30'
                      : 'bg-red-500/20 text-red-400 border-red-500/30'
                  }`}
                >
                  {interview.status}
                </span>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-2 text-dark-text-secondary text-sm">
                  <span>📅</span>
                  <span>{new Date(interview.date).toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                  })}</span>
                </div>

                {interview.package && (
                  <div className="flex items-center gap-2">
                    <span className="badge bg-accent-blue/20 text-accent-blue border-accent-blue/30">
                      {interview.package}
                    </span>
                  </div>
                )}

                {interview.tags && interview.tags.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {interview.tags.map((tag, index) => (
                      <span
                        key={index}
                        className="badge bg-dark-card text-dark-text-secondary border-dark-border"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </Link>
          ))
        )}
      </div>

      {/* Add Interview Modal */}
      <Modal isOpen={showAddModal} onClose={() => setShowAddModal(false)} title="Add New Interview">
        <AddInterview onSuccess={handleInterviewAdded} onCancel={() => setShowAddModal(false)} />
      </Modal>
    </div>
  );
};

export default Dashboard;
