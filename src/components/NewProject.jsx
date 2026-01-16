import { useRef } from 'react';
import Modal from './Modal.jsx';

export default function NewProject({ cancel, save }) {
  const projectNameRef = useRef();
  const projectDescriptionRef = useRef();
  const dueDateRef = useRef();
  const modalRef = useRef();

  function handleSave(event) {
    event.preventDefault();
    
    const name = projectNameRef.current.value;
    const description = projectDescriptionRef.current.value;
    const dueDate = dueDateRef.current.value;

    if (!name || !description || !dueDate) {
      modalRef.current.open();
      return;
    }

    save({ name, description, dueDate });
  }

  return (
    <>
      <Modal ref={modalRef}>
        <h2>Invalid Input</h2>
        <p>Please fill in all fields.</p>
      </Modal>

      <form className="max-w-lg mx-auto mt-16 p-8">
        <h2 className="text-2xl font-bold mb-8 text-center">Create New Project</h2>
        
        {/* Each field in its own block */}
        <div className="mb-4">
          <label htmlFor="projectName" className="block text-sm font-medium mb-1">
            Project Name
          </label>
          <input 
            type="text" 
            id="projectName" 
            ref={projectNameRef}
            className="w-full p-2 border border-stone-300 rounded bg-stone-200 focus:outline-none focus:border-stone-500"
          />
        </div>

        <div className="mb-4">
          <label htmlFor="projectDescription" className="block text-sm font-medium mb-1">
            Project Description
          </label>
          <textarea 
            id="projectDescription" 
            ref={projectDescriptionRef}
            rows="4"
            className="w-full p-2 border border-stone-300 rounded bg-stone-200 focus:outline-none focus:border-stone-500"
          />
        </div>

        <div className="mb-6">
          <label htmlFor="dueDate" className="block text-sm font-medium mb-1">
            Due Date
          </label>
          <input 
            type="date" 
            id="dueDate" 
            ref={dueDateRef}
            className="w-full p-2 border border-stone-300 rounded bg-stone-200 focus:outline-none focus:border-stone-500"
          />
        </div>

        {/* Buttons side by side */}
        <div className="flex gap-4 justify-end">
          <button 
            type="button" 
            onClick={cancel}
            className="px-6 py-2 text-stone-700 hover:text-stone-900"
          >
            Cancel
          </button>
          <button 
            type="submit" 
            onClick={handleSave}
            className="px-6 py-2 bg-stone-800 text-white rounded hover:bg-stone-700"
          >
            Save
          </button>
        </div>
      </form>
    </>
  );
}