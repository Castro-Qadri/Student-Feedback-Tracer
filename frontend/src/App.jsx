import { useState, useEffect } from 'react';
import axios from 'axios';

const API_URL = 'http://localhost:5000/api/feedback';

function App() {
    // State management using React hooks
    const [formData, setFormData] = useState({
        name: '',
        message: ''
    });
    const [feedbacks, setFeedbacks] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    // Fetch all feedback when component mounts
    useEffect(() => {
        fetchFeedbacks();
    }, []);

    // Fetch feedback from backend
    const fetchFeedbacks = async () => {
        try {
            setLoading(true);
            const response = await axios.get(API_URL);
            setFeedbacks(response.data.data);
            setError('');
        } catch (err) {
            console.error('Error fetching feedback:', err);
            setError('Failed to load feedback. Please ensure the backend server is running.');
        } finally {
            setLoading(false);
        }
    };

    // Handle input changes
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    // Handle form submission
    const handleSubmit = async (e) => {
        e.preventDefault();

        // Validation
        if (!formData.name.trim() || !formData.message.trim()) {
            setError('Please fill in all fields');
            return;
        }

        try {
            setLoading(true);
            setError('');

            // Send POST request to backend
            const response = await axios.post(API_URL, formData);

            // Show success message
            setSuccess('Feedback submitted successfully! 🎉');

            // Clear form
            setFormData({ name: '', message: '' });

            // Refresh feedback list
            await fetchFeedbacks();

            // Clear success message after 3 seconds
            setTimeout(() => setSuccess(''), 3000);
        } catch (err) {
            console.error('Error submitting feedback:', err);
            setError(err.response?.data?.message || 'Failed to submit feedback. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    // Format date for display
    const formatDate = (dateString) => {
        const options = {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        };
        return new Date(dateString).toLocaleDateString('en-US', options);
    };

    return (
        <div className="app">
            {/* Header */}
            <header className="header">
                <div className="container">
                    <h1 className="title">
                        <span className="icon">💬</span>
                        Student Feedback Tracker
                    </h1>
                    <p className="subtitle">Share your thoughts and experiences with us</p>
                </div>
            </header>

            {/* Main Content */}
            <main className="main-content">
                <div className="container">

                    {/* Feedback Form */}
                    <section className="form-section">
                        <div className="card form-card">
                            <h2 className="section-title">Submit Your Feedback</h2>

                            {/* Error Message */}
                            {error && (
                                <div className="alert alert-error">
                                    <span className="alert-icon">⚠️</span>
                                    {error}
                                </div>
                            )}

                            {/* Success Message */}
                            {success && (
                                <div className="alert alert-success">
                                    <span className="alert-icon">✅</span>
                                    {success}
                                </div>
                            )}

                            <form onSubmit={handleSubmit} className="feedback-form">
                                <div className="form-group">
                                    <label htmlFor="name" className="form-label">
                                        Your Name
                                    </label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        placeholder="Enter your name"
                                        className="form-input"
                                        disabled={loading}
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="message" className="form-label">
                                        Your Message
                                    </label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        placeholder="Share your feedback..."
                                        rows="5"
                                        className="form-textarea"
                                        disabled={loading}
                                    />
                                </div>

                                <button
                                    type="submit"
                                    className="submit-btn"
                                    disabled={loading}
                                >
                                    {loading ? (
                                        <>
                                            <span className="spinner"></span>
                                            Submitting...
                                        </>
                                    ) : (
                                        <>
                                            <span className="btn-icon">📤</span>
                                            Submit Feedback
                                        </>
                                    )}
                                </button>
                            </form>
                        </div>
                    </section>

                    {/* Feedback List */}
                    <section className="feedback-section">
                        <h2 className="section-title">
                            Recent Feedback
                            <span className="badge">{feedbacks.length}</span>
                        </h2>

                        {loading && feedbacks.length === 0 ? (
                            <div className="loading-container">
                                <div className="spinner-large"></div>
                                <p>Loading feedback...</p>
                            </div>
                        ) : feedbacks.length === 0 ? (
                            <div className="empty-state">
                                <span className="empty-icon">📭</span>
                                <h3>No feedback yet</h3>
                                <p>Be the first to share your thoughts!</p>
                            </div>
                        ) : (
                            <div className="feedback-grid">
                                {feedbacks.map((feedback, index) => (
                                    <div
                                        key={feedback._id}
                                        className="feedback-card"
                                        style={{ animationDelay: `${index * 0.1}s` }}
                                    >
                                        <div className="feedback-header">
                                            <div className="avatar">
                                                {feedback.name.charAt(0).toUpperCase()}
                                            </div>
                                            <div className="feedback-meta">
                                                <h3 className="feedback-name">{feedback.name}</h3>
                                                <p className="feedback-date">{formatDate(feedback.createdAt)}</p>
                                            </div>
                                        </div>
                                        <p className="feedback-message">{feedback.message}</p>
                                    </div>
                                ))}
                            </div>
                        )}
                    </section>
                </div>
            </main>

            {/* Footer */}
            <footer className="footer">
                <div className="container">
                    <p>&copy; 2025 Student Feedback Tracker. Built with MERN Stack.</p>
                </div>
            </footer>
        </div>
    );
}

export default App;
