import { useRef } from 'react';

export default function ProjectDetails({ project, handleDeleteProject, handleAddingTask, handleDeletingTask }) {
  const taskNameRef = useRef();

  function addingTasks(event) {
    event.preventDefault();
    handleAddingTask(project.id, taskNameRef.current.value);
    taskNameRef.current.value = '';
  }

  return (
    <section className="max-w-2xl mt-16">
      {/* Header with title and delete button */}
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold">{project.name}</h2>
        <button 
          onClick={() => handleDeleteProject(project.id)}
          className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
        >
          Delete Project
        </button>
      </div>

      {/* Due date */}
      <p className="text-stone-500 mb-4">{project.dueDate}</p>

      {/* Description */}
      <p className="mb-8 text-stone-700 whitespace-pre-wrap">{project.description}</p>

      <hr className="border-stone-300 mb-8" />

      {/* Tasks Section */}
      <h3 className="text-xl font-bold mb-4">Tasks</h3>

      {/* Add task input */}
      <div className="flex gap-4 mb-6">
        <input 
          type="text" 
          ref={taskNameRef}
          placeholder="Enter task name"
          className="flex-1 p-2 border border-stone-300 rounded bg-stone-200 focus:outline-none focus:border-stone-500"
        />
        <button 
          onClick={addingTasks}
          className="px-4 py-2 bg-stone-800 text-white rounded hover:bg-stone-700"
        >
          Add Task
        </button>
      </div>

      {/* Task list */}
      {project.tasks.length === 0 ? (
        <p className="text-stone-500 italic">No tasks added yet.</p>
      ) : (
        <ul className="bg-stone-100 rounded p-4">
          {project.tasks.map(task => (
            <li key={task.name} className="flex justify-between items-center py-2 border-b border-stone-200 last:border-b-0">
              <span>{task.name}</span>
              <button 
                onClick={() => handleDeletingTask(project.id, task.name)}
                className="text-red-500 hover:text-red-700"
              >
                Clear
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}