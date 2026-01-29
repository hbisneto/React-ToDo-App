import { useState } from 'react'


const ToDoList = () => {

    const [tasks, setTasks] = useState([])
    const [newTask, setNewTask] = useState('')

    function handleChange(event) {
        setNewTask(event.target.value)

    }

    function addTask() {

        if (newTask.trim() !== '') {
            setTasks(t => [...t, newTask])
            setNewTask('')
        }


    }

    function deleteTask(index) {
        const updatedTasks = tasks.filter((_, i) => i !== index)
        setTasks(updatedTasks)
    }
    return (
        <div className="container">
            <h1>To-Do List</h1>
            <input
                type="text"
                placeholder='Enter a task...'
                value={newTask}
                onChange={handleChange}
            />
            <button onClick={addTask} className='add-button'>
                Add
            </button>
            <ol>
                {tasks.map((task, index) =>
                    <li className='list-item' key={index}>
                        <span>{task}</span>
                        <button
                            className='delete-button'
                            onClick={() => deleteTask(index)}
                        >DELETE
                        </button>
                    </li>)}
            </ol>
        </div>
    )
}

export default ToDoList