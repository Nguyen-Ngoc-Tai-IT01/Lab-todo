import React, { useState } from "react";
import "./css/CreateTodoModal.css";

const CreateTodoModal = ({onCreateNew, onClose}) => {
  const [create, setCreate] = useState("");

  const handleAppToDo = () => {
	if(create.trim()){

	}

	onCreateNew(create)
	setCreate("")
	onClose()
  }
  return (
    <div className="modal-overlay">
      <div className="modal-container">
        {/* Title */}
        <h2 className="modal-title">Create new todo</h2>

        {/* Body with Input & Error */}
        <div className="modal-body">
          <input
            type="text"
            className="modal-input modal-input--error"
			onChange={(e) => setCreate(e.target.value)}
            placeholder="Enter todo..."
            defaultValue=""
          />
          <span className="modal-error-text">Please enter todo name!!</span>
        </div>

        {/* Footer Buttons */}
        <div className="modal-footer">
          <button className="btn btn-primary" onClick={handleAppToDo}>Create</button>
          <button className="btn btn-secondary" onClick={onClose}>Close</button>
        </div>
      </div>
    </div>
  );
};

export default CreateTodoModal;
