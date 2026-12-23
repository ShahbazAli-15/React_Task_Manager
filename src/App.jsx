import './App.css'
import { useState, useEffect } from "react"

function App() {
  const [task, setTask] = useState("")
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("tasks")

    return savedTasks ? JSON.parse(savedTasks) : []
  })
  const [filter, setFilter] = useState("all")

  useEffect (() => {
    localStorage.setItem("tasks", JSON.stringify(tasks))
  }, [tasks])

  function handleAddTask() {
    if (task.trim() === "") {
      alert("Please enter a task!")
      return
    }

    const isDuplicate = tasks.some(
      (item) => item.text.toLowerCase() === task.trim().toLowerCase()
    )
    if (isDuplicate) {
      alert("This task already exists!")
      return
    }

    setTasks([
      ...tasks,
      {
        id: Date.now(),
        text: task,
        completed: false
      }
    ])
    setTask("")
  }

  function handleDeleteTask(index) {
    const udpdatedTasks = tasks.filter((_, i) => i !== index)

    setTasks(udpdatedTasks)
  }

  function handleEditTask(id) {
    const selectedTask = tasks.find((item) => item.id === id)
    const newText = prompt("Edit your task:", selectedTask.text)

    if (newText === null || newText.trim() === "") {
      return
    }
    const isDuplicate = tasks.some(
      (item) =>
        item.id !== id &&
        item.text.toLowerCase() === newText.trim().toLowerCase()
    )
    if (isDuplicate) {
      alert("This task already exists!")
      return
    }
    setTasks(
      tasks.map((item) =>
        item.id === id
          ? { ...item, text: newText.trim() }
          : item
      )
    )
  }

  function handleClearAll() {
    if (window.confirm("Are you sure you want to delete all tasks")) {
      setTasks([])
    }
  }

  function handleToggleTask(id) {
    setTasks(
      tasks.map((item) =>
        item.id === id
          ? { ...item, completed: !item.completed }
          : item
      )
    )
  }

  const completedTasks = tasks.filter(
    (item) => item.completed
  ).length

  const pendingTasks = tasks.filter(
    (item) => !item.completed
  ).length

  const filteredTasks = tasks.filter((item) => {
    if (filter === "completed") {
      return item.completed
    }
    if (filter === "pending") {
      return !item.completed
    }

    return true
  })
  
  return (
    <div className='container'>
      <>
        <div className='header'>
          <h1>My Task Manger</h1>
          <p>Manage your daily tasks easily.</p>
        </div>

        <div className='stats-container'>
          <div className='stat-card'>
            <h3>{tasks.length}</h3>
            <p>Total Tasks</p>
          </div>
          <div className='stat-card'>
            <h3>{completedTasks}</h3>
            <p>Completed</p>
          </div>
          <div className='stat-card'>
            <h3>{pendingTasks}</h3>
            <p>Pending</p>
          </div>
        </div>

        <div className='task-input-container'>
          <input
            type="text"
            placeholder="Enter a task"
            value={task}
            onChange={(event) => setTask(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                handleAddTask()
              }
            }}
          />

          <button onClick={handleAddTask}>Add Task</button>
        </div>

        <div className='filter-container'>
          <button 
            onClick={() => setFilter("all")}
            style={{
              backgroundColor: filter === "all" ? "#2563eb" : "lightgray",
              color: filter === "all" ? "white" : "black"
            }}
          >
            All
          </button>

          <button 
            onClick={() => setFilter("pending")}
            style={{
              backgroundColor: filter === "pending" ? "#2563eb" : "lightgray",
              color: filter === "pending" ? "white" : "black"
            }}
          >
            Pending
          </button>

          <button 
            onClick={() => setFilter("completed")}
            style={{
              backgroundColor: filter === "completed" ? "#2563eb" : "lightgray",
              color: filter === "completed" ? "white" : "black"
            }}
          >
            Completed
          </button>
        </div>

        <button className='clear-all-btn' onClick={handleClearAll}>
          Clear All Tasks
        </button>

        <ul>
          {filteredTasks.length === 0 ? (
            <p>
              {tasks.length === 0
                ? "No tasks added yet!"
                : "No tasks found!"}
            </p>
          ) : (
            filteredTasks.map((item, index) => (
              <li key={item.id}>
                <input
                  type="checkbox"
                  checked={item.completed}
                  onChange={() => handleToggleTask(item.id)}
                />
            
                <span
                  style={{
                    textDecoration: item.completed ? "line-through" : "none",
                    color: item.completed ? "gray" : "black"
                  }}
                >
                  {item.text}
                </span>

                <button onClick={() => handleEditTask(item.id)}>
                  Edit
                </button>

                <button onClick={() => handleDeleteTask(index)}>
                  Delete
                </button>
              </li>
            ))
          )}
        </ul>
      </>

    </div>
  )
}

export default App
