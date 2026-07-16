import { useEffect, useState } from "react";
import "./index.css";

function App() {
  const [taskTitle, setTaskTitle] = useState("");
  const [taskPriority, setTaskPriority] = useState("Medium");
  const [task, setTask] = useState([]);

  useEffect(() => {
    const savedTask = localStorage.getItem("tasks");

    if (savedTask) {
      setTask(JSON.parse(savedTask));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(task));
  }, [task]);

  const handleAddTask = (e) => {
    e.preventDefault();

    if (taskTitle.trim() === "") {
      alert("Please enter a task.");
      return;
    }

    const newTask = {
      id: Date.now(),
      title: taskTitle,
      priority: taskPriority,
      completed: false,
    };

    setTask([...task, newTask]);
    setTaskTitle("");
    setTaskPriority("Medium");
  };

  const deleteTask = (id) => {
    const updatedTasks = task.filter((t) => t.id !== id);
    setTask(updatedTasks);
  };

  const toggleTask = (id) => {
    const updatedTasks = task.map((t) =>
      t.id === id
        ? { ...t, completed: !t.completed }
        : t
    );

    setTask(updatedTasks);
  };

  const highCount = task.filter((t) => t.priority === "High").length;
  const mediumCount = task.filter((t) => t.priority === "Medium").length;
  const lowCount = task.filter((t) => t.priority === "Low").length;

  return (
    <div className="app">
      <div className="container">

        <header className="hero">
          <h1>📋 Task Journal</h1>
          <p className="subtitle">
            Plan smart. Stay focused. Finish strong.
          </p>
        </header>

        <form className="task-form" onSubmit={handleAddTask}>

          <input
            type="text"
            placeholder="✍️ Write your next task..."
            value={taskTitle}
            onChange={(e) => setTaskTitle(e.target.value)}
          />

          <select
            value={taskPriority}
            onChange={(e) => setTaskPriority(e.target.value)}
          >
            <option>High</option>
            <option>Medium</option>
            <option>Low</option>
          </select>

          <button type="submit">
            ➕ Save Task
          </button>

        </form>

        <div className="stats">

          <div className="card">
            <span>📄</span>
            <h3>Total Tasks</h3>
            <p>{task.length}</p>
          </div>

          <div className="card">
            <span>🔴</span>
            <h3>High</h3>
            <p>{highCount}</p>
          </div>

          <div className="card">
            <span>🟠</span>
            <h3>Medium</h3>
            <p>{mediumCount}</p>
          </div>

          <div className="card">
            <span>🟢</span>
            <h3>Low</h3>
            <p>{lowCount}</p>
          </div>

        </div>

        <div className="task-list">

          {task.length === 0 ? (

            <div className="empty">
              <h2>📝</h2>
              <p>Your journal is empty.</p>
              <span>Add your first task and start your productive day.</span>
            </div>

          ) : (

            task.map((t) => (

              <div className="task-card" key={t.id}>

                <div className="task-info">

                  <h3
                    style={{
                      textDecoration: t.completed ? "line-through" : "none",
                      opacity: t.completed ? 0.6 : 1,
                    }}
                  >
                    {t.title}
                  </h3>

                  <span className={`priority ${t.priority.toLowerCase()}`}>
                    {t.priority}
                  </span>

                </div>

                <div className="task-actions">

                  <button
                    className={t.completed ? "completed-btn" : "pending-btn"}
                    onClick={() => toggleTask(t.id)}
                  >
                    {t.completed ? "✅ Completed" : "⏳ Pending"}
                  </button>

                  <button
                    className="delete-btn"
                    onClick={() => deleteTask(t.id)}
                  >
                    🗑 Remove
                  </button>

                </div>

              </div>

            ))

          )}

        </div>

      </div>
    </div>
  );
}

export default App;