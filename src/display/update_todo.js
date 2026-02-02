import React, {useRef, useState, useEffect} from 'react';
import './css/UpdateTodoModal.css';

const UpdateTodoModal = ({currentToDo, onSave, onClose}) => {
	const [inputValue, setInputValue] = useState("")
	const [isError, setIsError] = useState(false)
	const inputRef = useRef(null)

	useEffect(() => {
		if(currentToDo){
			setInputValue(currentToDo.text)
			inputRef.current?.focus()
		}
	}, [currentToDo])

	const handleSaveClick = () => {
		if(inputValue.trim() === ""){
			setIsError(true)
			return
		}

		if(inputValue === currentToDo.text){
			onClose()
			return
		}

		onSave(inputValue)
	}
  return (
    <div className="modal-overlay">
      <div className="modal-container">
        {/* Title */}
        <h2 className="modal-title">Update todo</h2>

        {/* Input Section */}
        <div className="modal-body">
          <input 
            type="text" 
            className="modal-input" 
			value = {inputValue}
			onChange={(e) => {
				setInputValue(e.target.value)
				setIsError(false)
			}}
            defaultValue="Go to supermarket" 
          />
		  {isError && <p className="error-text" style={{color: 'red'}}>Please enter todo name!!</p>}
        </div>

        {/* Footer Buttons */}
        <div className="modal-footer">
          <button className="btn btn-save" onClick={handleSaveClick}>Save</button>
          <button className="btn btn-secondary" onClick={onClose}>Close</button>
        </div>
      </div>
    </div>
  );
};

export default UpdateTodoModal;