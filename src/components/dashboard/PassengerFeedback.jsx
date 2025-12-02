import React, { useState } from 'react';
import './PassengerFeedback.css';

const PassengerFeedback = () => {
  const [feedbacks, setFeedbacks] = useState([
    {
      id: 1,
      passenger: 'John Doe',
      rating: 4,
      comment: 'Great service! The train was on time.',
      date: '2023-10-01'
    },
    {
      id: 2,
      passenger: 'Jane Smith',
      rating: 5,
      comment: 'Excellent experience overall.',
      date: '2023-10-02'
    },
    {
      id: 3,
      passenger: 'Bob Johnson',
      rating: 3,
      comment: 'Train was clean but slightly delayed.',
      date: '2023-10-03'
    }
  ]);

  const [newFeedback, setNewFeedback] = useState({
    passenger: '',
    rating: 5,
    comment: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewFeedback(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (newFeedback.passenger && newFeedback.comment) {
      const feedback = {
        id: feedbacks.length + 1,
        ...newFeedback,
        date: new Date().toISOString().split('T')[0]
      };
      setFeedbacks(prev => [feedback, ...prev]);
      setNewFeedback({
        passenger: '',
        rating: 5,
        comment: ''
      });
    }
  };

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <span key={i} className={i < rating ? 'star filled' : 'star'}>
        ★
      </span>
    ));
  };

  return (
    <div className="passenger-feedback">
      <h2>Passenger Feedback</h2>

      <div className="feedback-form">
        <h3>Submit Feedback</h3>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="passenger">Name:</label>
            <input
              type="text"
              id="passenger"
              name="passenger"
              value={newFeedback.passenger}
              onChange={handleInputChange}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="rating">Rating:</label>
            <select
              id="rating"
              name="rating"
              value={newFeedback.rating}
              onChange={handleInputChange}
            >
              <option value={1}>1 Star</option>
              <option value={2}>2 Stars</option>
              <option value={3}>3 Stars</option>
              <option value={4}>4 Stars</option>
              <option value={5}>5 Stars</option>
            </select>
          </div>
          <div className="form-group">
            <label htmlFor="comment">Comment:</label>
            <textarea
              id="comment"
              name="comment"
              value={newFeedback.comment}
              onChange={handleInputChange}
              rows="4"
              required
            ></textarea>
          </div>
          <button type="submit" className="submit-btn">Submit Feedback</button>
        </form>
      </div>

      <div className="feedback-list">
        <h3>Recent Feedback</h3>
        {feedbacks.map(feedback => (
          <div key={feedback.id} className="feedback-item">
            <div className="feedback-header">
              <span className="passenger-name">{feedback.passenger}</span>
              <div className="rating">{renderStars(feedback.rating)}</div>
              <span className="date">{feedback.date}</span>
            </div>
            <p className="comment">{feedback.comment}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PassengerFeedback;
