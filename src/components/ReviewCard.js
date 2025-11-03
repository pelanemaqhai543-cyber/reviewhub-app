import React from 'react';

const ReviewCard = ({ review, onEdit, onDelete, isOwner = false }) => {
  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <i 
        key={index}
        className={`fas fa-star ${index < rating ? 'text-warning' : 'text-secondary'}`}
      ></i>
    ));
  };

  return (
    <div className={`card mb-3 ${isOwner ? 'user-review' : 'review-card'}`}>
      <div className="card-body">
        <div className="d-flex justify-content-between align-items-start">
          <div>
            <h6 className="card-title mb-1">{review.userName}</h6>
            <div className="rating-stars mb-2">
              {renderStars(review.rating)}
            </div>
          </div>
          <small className="text-muted">
            {new Date(review.createdAt).toLocaleDateString()}
          </small>
        </div>
        <p className="card-text">{review.comment}</p>
        {isOwner && (
          <div className="mt-2">
            <button 
              className="btn btn-sm btn-outline-primary me-2"
              onClick={() => onEdit(review)}
            >
              <i className="fas fa-edit me-1"></i>Edit
            </button>
            <button 
              className="btn btn-sm btn-outline-danger"
              onClick={() => onDelete(review.id)}
            >
              <i className="fas fa-trash me-1"></i>Delete
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ReviewCard;