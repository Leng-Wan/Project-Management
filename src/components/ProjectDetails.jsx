import {useState, useRef} from 'react'
export default function ProjectDetails({project, handleDeleteProject, handleAddingTask, handleDeletingTask})
{
    const taskNameRef = useRef()
    function addingTasks(event)
    {
        event.preventDefault()
        handleAddingTask(project.id, taskNameRef.current.value)
        taskNameRef.current.value = ''
    }
    function showingTasks()
    {
        if(project.tasks.length === 0)
        {
            return <p>No tasks added yet.</p>
        }
        return (
            <ul>
                {project.tasks.map(task => (
                    <li key={task.name}>{task.name} <button onClick={() => handleDeletingTask(project.id, task.name)}>Clear</button></li>
                ))}
            </ul>
        )   
    }
    return(
        <section>
            <h2>Project Details</h2>
            <p><strong>Project Name:</strong> {project.name}</p>
            <p><strong>Project Description:</strong> {project.description}</p>
            <p><strong>Due Date:</strong> {project.dueDate}</p>
            <button onClick={() => handleDeleteProject(project.id)}>Delete Project</button>
            <label htmlFor="taskName">New Task:</label>
            <input type="text" id="taskName" name="taskName" ref={taskNameRef} />
            <button onClick={addingTasks}>Add Task</button>
            <h3>Tasks:</h3>
            {showingTasks()}

        </section>
    )
}