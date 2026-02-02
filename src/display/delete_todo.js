import React from 'react';
import './css/DeleteTodoModal.css';

const DeleteTodoModal = ({onConfirm, onClose}) => {
  return (
    <div className="modal-overlay">
      <div className="modal-container">
        {/* Title */}
        <h2 className="modal-title">Delete this todo</h2>

        {/* Warning Message */}
        <div className="modal-content">
          <p className="modal-text">Are you sure you want to delete this todo?</p>
          <p className="modal-text">This action cannot be undone.</p>
        </div>

        {/* Action Buttons */}
        <div className="modal-footer">
          <button className="btn btn-danger" onClick={onConfirm}>Delete</button>
          <button className="btn btn-secondary"  onClick={onClose}>Cancel</button>
        </div>
      </div>
    </div>
  );
};

export default DeleteTodoModal;