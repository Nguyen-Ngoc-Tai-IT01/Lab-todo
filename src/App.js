import React, { useState } from "react";
import { FaTrash, FaPen } from "react-icons/fa"; // Import icon
import "./App.css";
import CreateTodoModal from "./display/create_todo";
import DeleteTodoModal from "./display/delete_todo";
import UpdateTodoModal from "./display/update_todo";

const TodoApp = () => {
  const [dataset, setDataset] = useState([
    { id: 1, text: "Go to supermarket", status: "inprogress" },
    { id: 2, text: "Do my homework", status: "done" },
    { id: 3, text: "Play game", status: "inprogress" },
    { id: 4, text: "Read novel", status: "inprogress" },
  ]);

  const [showModal, setShowModal] = useState(null);
  const [search, setSearch] = useState("");
  const [deleteToDo, setDeleteToDo] = useState(null);
  const [todoToUpdate, setTodoToUpdate] = useState(null);
  const [activeFilter, setActiveFilter] = useState("All");

  // create
  const handleAddToDo = (textToDo) => {
    const newToDo = {
      id: Date.now(),
      text: textToDo,
      status: "inprogress",
    };

    setDataset([...dataset, newToDo]);
    setShowModal(null);
  };

  //   search
//   const filterToDo = dataset.filter((item) => {
//     const itemText = item.text.toLowerCase();
//     const searchText = search.toLowerCase();

//     return itemText.includes(searchText);
//   });

  // delete ToDo
  const handleClickToDo = (todo) => {
    setDeleteToDo(todo);
    setShowModal("delete");
  };

  const handleConfirmDelelte = () => {
    if (deleteToDo) {
      const newToDo = dataset.filter((item) => item.id !== deleteToDo.id);
      setDataset(newToDo);
    }

    setShowModal(null);
    setDeleteToDo(null);
  };

  // update
  const handleEditClick = (todo) => {
    setTodoToUpdate(todo);
    setShowModal("update");
  };

  const handleSaveUpdate = (newText) => {
    const updateList = dataset.map((item) => {
      if (item.id === todoToUpdate.id) {
        return { ...item, text: newText };
      }
      return item;
    });
    setDataset(updateList);
    setShowModal(null);
    setTodoToUpdate(null);
  };

  // đóng tất cả
  const closeModal = () => {
    setShowModal(null);
    setDeleteToDo(null);
    setTodoToUpdate(null);
  };

  // lọc dữ liệu
  const filterToDo = dataset.filter((item) => {
	const itemText = item.text.toLowerCase()
	const searchText = search.toLowerCase()
	const matchesSearch = itemText.includes(searchText)

	let matchesState = true

	if(activeFilter === "Done"){
		matchesState = item.status === "done"
	}else if (activeFilter === "In-progress"){
		matchesState = item.status === "inprogress"
	}

	return matchesSearch && matchesState
  })
  return (
    <div className="todo-wrapper">
      <div className="todo-container">
        {/* Header Section */}
        <h1 className="todo-title">TODO</h1>

        {/* Input Section */}
        <div className="todo-input-group">
          <input
            type="text"
            className="todo-input"
            placeholder="Input search key"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button
            className="btn btn-create"
            onClick={() => setShowModal("create")}
          >
            Create
          </button>
        </div>

        {showModal === "create" && (
          <CreateTodoModal
            onCreateNew={handleAddToDo}
            onClose={() => setShowModal(false)}
          />
        )}

        {/* Filter Section */}
        <div className="todo-filters">
          <button
            className={`btn-filter ${activeFilter === "All" ? "btn-filter--active" : ""} `}
            onClick={() => setActiveFilter("All")}
          >
            All
          </button>
          <button
            className={`btn-filter ${activeFilter === "Done" ? "btn-filter--active" : ""} `}
			onClick={() => setActiveFilter('Done')}
          >
            Done
          </button>
          <button
            className={`btn-filter ${activeFilter === "In-progress" ? "btn-filter--active" : ""} `}
			onClick={() => setActiveFilter('In-progress')}
          >
            In-progress
          </button>
        </div>

        {/* List Section */}
        <div className="todo-list">
          {filterToDo.map((item) => {
            return (
              <div className="todo-item" key={item.id}>
                <span className="todo-text">{item.text}</span>
                <div className="todo-actions">
                  <button
                    className="btn-icon btn-delete"
                    onClick={() => handleClickToDo(item)}
                  >
                    <FaTrash />
                  </button>
                  <button
                    className="btn-icon btn-edit"
                    onClick={() => handleEditClick(item)}
                  >
                    <FaPen />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
        {showModal === "delete" && (
          <DeleteTodoModal
            onConfirm={handleConfirmDelelte}
            onClose={closeModal}
          />
        )}
        {showModal === "update" && (
          <UpdateTodoModal
            currentToDo={todoToUpdate}
            onSave={handleSaveUpdate}
            onClose={closeModal}
          />
        )}
      </div>
    </div>
  );
};

export default TodoApp;
