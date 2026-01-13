export default function NewProject({cancel})
{
    return(
        <form>
            <h2>Create New Project</h2>
            <label htmlFor="projectName">Project Name:</label>
            <input type="text" placeholder="Project Name" id="projectName" name="projectName"/>
            
            <label htmlFor="projectDescription">Project Description:</label>
            <textarea placeholder="Project Description" rows="4" cols="50" id="projectDescription" name="projectDescription"/>

            <label htmlFor="dueDate">Due Date:</label>
            <input type="date" id="dueDate" name="dueDate"/>

            <button type="button" onClick={cancel}>Cancel</button>
            <button type="submit">Save</button>
        </form>
    )
}