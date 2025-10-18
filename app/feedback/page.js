'use client';
import React, { useState } from 'react';

const ReviewPage = () => {
  const [reviews, setReviews] = useState([
    { id: 1, name: 'Christy', review: 'A wonderful experience! cold coffee is awesome.' },
    { id: 2, name: 'Joee', review: 'Very professional and friendly staff. big fan of croissant.' },
  ]);
  const [newReview, setNewReview] = useState('');
  const [reviewerName, setReviewerName] = useState('');

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (newReview.trim() && reviewerName.trim()) {
      setReviews([
        ...reviews,
        { id: Date.now(), name: reviewerName, review: newReview },
      ]);
      setNewReview('');
      setReviewerName('');
    }
  };
  return (
    <div className="review-container">
      <h1>Customer Reviews</h1>
      <div className="reviews-list">
        {reviews.map((review) => (
          <div key={review.id} className="review-card">
            <p>"{review.review}"</p>
            <h4>- {review.name}</h4>
          </div>
        ))}
      </div>

      <div className="review-form">
        <h2>Leave a Review</h2>
        <form onSubmit={handleReviewSubmit}>
          <input
            type="text"
            placeholder="Your Name"
            value={reviewerName}
            onChange={(e) => setReviewerName(e.target.value)}
            required
          />
          <textarea
            placeholder="Write your review here..."
            value={newReview}
            onChange={(e) => setNewReview(e.target.value)}
            required
          ></textarea>
          <button type="submit">Submit Review</button>
        </form>
      </div>

      {/* Scoped CSS using grid for the form */}
      <style jsx>{`
        .review-container {
          max-width: 800px;
          margin: 0 auto;
          padding: 2rem;
          font-family: Arial, sans-serif;
        }

        h1, h2 {
          text-align: center;
          color: #333;
        }

        .reviews-list {
          margin-bottom: 2rem;
        }

        .review-card {
          background-color: #f9f9f9;
          border-left: 4px solid #4caf50;
          padding: 1rem;
          margin-bottom: 1rem;
        }

        .review-form {
          background-color: #f1f1f1;
          padding: 2rem;
          border-radius: 8px;
        }

        .review-form form {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1rem;
        }

        .review-form input,
        .review-form textarea {
          padding: 0.75rem;
          border: 1px solid #ccc;
          border-radius: 4px;
          font-size: 1rem;
          width: 100%;
        }

        .review-form textarea {
          resize: vertical;
          min-height: 100px;
        }

        .review-form button {
          background-color: #4caf50;
          color: white;
          border: none;
          padding: 0.75rem;
          border-radius: 4px;
          cursor: pointer;
          font-size: 1rem;
          transition: background-color 0.3s;
        }

        .review-form button:hover {
          background-color: #45a049;
        }
      `}</style>
    </div>
  );
};

export default ReviewPage;
