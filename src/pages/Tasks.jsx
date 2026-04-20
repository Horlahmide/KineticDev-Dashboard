import React, { useEffect, useState } from "react";
import { useTasks } from "../context/TasksContext";
import "./Tasks.css";

const Tasks = () => {
  const { tasks, addTask, toggleTask, deleteTask } = useTasks();
  const [newTask, setNewTask] = useState("");

  const handleAddTask = (e) => {
    e.preventDefault();
    if (!newTask.trim()) return;
    addTask(newTask.trim());
    setNewTask("");
  };

  return (
    <div className="page-container">
      {/* Header Section */}
      <header className="tasks-header">
        <h2 className="tasks-title-main">Task Manager</h2>
        <p className="tasks-subtitle">Keep track of your current iterations.</p>
      </header>

      {/* Input Section */}
      <section className="card-glass tasks-input-section">
        <form onSubmit={handleAddTask} className="tasks-input-form">
          <div className="input-wrapper">
            <span className="material-symbols-outlined input-icon-left text-primary">
              add_task
            </span>
            <input
              type="text"
              className="input-field input-field-icon tasks-input"
              placeholder="What needs to be done?"
              value={newTask}
              onChange={(e) => setNewTask(e.target.value)}
            />
          </div>
          <button type="submit" className="kinetic-btn">
            Add Task
          </button>
        </form>
      </section>

      {/* Task List Section */}
      <section className="tasks-list-section">
        {tasks.length === 0 ? (
          <div className="card-highest tasks-empty">
            <span className="material-symbols-outlined tasks-empty-icon">
              line_style
            </span>
            <p className="tasks-empty-text">No active tasks</p>
          </div>
        ) : (
          tasks.map((task) => (
            <div
              key={task.id}
              className={`task-item ${task.completed ? "completed" : ""}`}
            >
              <div className="task-content">
                <button
                  onClick={() => toggleTask(task.id)}
                  className={`icon-btn ${task.completed ? "success" : ""}`}
                  title={task.completed ? "Mark incomplete" : "Mark complete"}
                >
                  <span className="material-symbols-outlined tasks-toggle-icon">
                    {task.completed ? "check_circle" : "radio_button_unchecked"}
                  </span>
                </button>
                <div className="task-info">
                  <p
                    className={`tasks-title ${task.completed ? "completed" : ""}`}
                  >
                    {task.title}
                  </p>
                  <p className="task-date">
                    Created at {new Date(task.createdAt).toLocaleTimeString()}
                  </p>
                </div>
              </div>

              <button
                onClick={() => deleteTask(task.id)}
                className="icon-btn danger"
                title="Delete task"
              >
                <span className="material-symbols-outlined">delete</span>
              </button>
            </div>
          ))
        )}
      </section>
    </div>
  );
};

export default Tasks;
