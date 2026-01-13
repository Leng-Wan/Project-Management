export default function Sidebar({ NewProject, projectLists })
{
    return (
        <aside>
            <h2>Your Projects</h2>
            <ul>
                {projectLists.map(project => (
                    <li key={project.id}><button>{project.name}</button></li>
                ))}
            </ul>
            <button onClick={NewProject}>+ New Project</button>
        </aside>
    )
}