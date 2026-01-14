import { useRef } from 'react';
import Modal from './Modal.jsx';

export default function NewProject({ cancel, save }) {
  const projectNameRef = useRef();
  const projectDescriptionRef = useRef();
  const dueDateRef = useRef();
  const modalRef = useRef();  // Ref for the modal

  function handleSave(event) {
    event.preventDefault();
    
    const name = projectNameRef.current.value;
    const description = projectDescriptionRef.current.value;
    const dueDate = dueDateRef.current.value;

    // Validation: check if any field is empty
    if (!name || !description || !dueDate) {
      modalRef.current.open();  // Open the modal
      return;  // Stop here, don't save
    }

    // All fields filled, save the project
    save({ name, description, dueDate });
  }

  return (
    <>
      <Modal ref={modalRef}>
        <h2>Invalid Input</h2>
        <p>Please fill in all fields.</p>
      </Modal>

      <form>
        <h2>Create New Project</h2>
        
        <label htmlFor="projectName">Project Name:</label>
        <input type="text" id="projectName" ref={projectNameRef} />

        <label htmlFor="projectDescription">Project Description:</label>
        <textarea id="projectDescription" ref={projectDescriptionRef} />

        <label htmlFor="dueDate">Due Date:</label>
        <input type="date" id="dueDate" ref={dueDateRef} />

        <button type="button" onClick={cancel}>Cancel</button>
        <button type="submit" onClick={handleSave}>Save</button>
      </form>
    </>
  );
}