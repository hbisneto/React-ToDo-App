// react-app/src/ToDoList.js

import { useState, useEffect } from 'react'

const ToDoList = () => {
    const [tasks, setTasks] = useState([])
    const [newTask, setNewTask] = useState('')

    useEffect(() => {
        const savedTasks = localStorage.getItem('tasks')
        if (savedTasks) {
            setTasks(JSON.parse(savedTasks))
        }
    }, [])

    useEffect(() => {
        localStorage.setItem('tasks', JSON.stringify(tasks))
    }, [tasks])

    function handleChange(e) {
        setNewTask(e.target.value)
    }

    function addTask() {
        if (!newTask.trim()) return

        setTasks(prev => [
            ...prev,
            { id: Date.now(), text: newTask }
        ])

        setNewTask('')
    }

    function deleteTask(id) {
        setTasks(prev => prev.filter(task => task.id !== id))
    }

    function handleKeyDown(e) {
        if (e.key === 'Enter') {
            addTask()
        }
    }

    return (
        <div className="container mt-5" style={{ maxWidth: 500 }}>
            <h1 className="mb-4 text-center">📝 To-Do List</h1>

            <div className="input-group mb-3">
                <input
                    type="text"
                    className="form-control"
                    placeholder="Enter a task..."
                    value={newTask}
                    onChange={handleChange}
                    onKeyDown={handleKeyDown}
                />
                <button className="btn btn-primary" onClick={addTask}>
                    Add
                </button>
            </div>

            {tasks.length === 0 && (
                <p className="text-muted text-center">No tasks yet 👀</p>
            )}

            <ul className="list-group">
                {tasks.map(task => (
                    <li
                        key={task.id}
                        className="list-group-item d-flex justify-content-between align-items-center"
                    >
                        <span>{task.text}</span>
                        <button
                            className="btn btn-sm btn-danger"
                            onClick={() => deleteTask(task.id)}
                        >
                            Delete
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    )
}

export default ToDoList
