import {useRef} from 'react'
export default function NewProject({cancel, save})
{
    const projectNameRef = useRef()
    const projectDescriptionRef = useRef()
    const dueDateRef = useRef()

    function handleSave(event)
    {
        event.preventDefault()
        save({
            name: projectNameRef.current.value,
            description: projectDescriptionRef.current.value,
            dueDate: dueDateRef.current.value
        })
    }

    return(
        <form>
            <h2>Create New Project</h2>
            <label htmlFor="projectName">Project Name:</label>
            <input type="text" placeholder="Project Name" id="projectName" name="projectName" ref={projectNameRef} />
            
            <label htmlFor="projectDescription">Project Description:</label>
            <textarea placeholder="Project Description" rows="4" cols="50" id="projectDescription" name="projectDescription" ref={projectDescriptionRef}/>

            <label htmlFor="dueDate">Due Date:</label>
            <input type="date" id="dueDate" name="dueDate" ref={dueDateRef}/>

            <button type="button" onClick={cancel}>Cancel</button>
            <button type="submit" onClick={handleSave}>Save</button>
        </form>
    )
}