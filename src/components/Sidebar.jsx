export default function Sidebar({ NewProject, projectLists, handleClickOnProject})
{
    return (
        <aside>
            <h2>Your Projects</h2>
            <ul>
                {projectLists.map(project => (
                    <li key={project.id}><button onClick={() => handleClickOnProject(project.id)}>{project.name}</button></li>
                ))}
            </ul>
            <button onClick={NewProject}>+ New Project</button>
        </aside>
    )
}