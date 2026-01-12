export default function Sidebar({ NewProject })
{
    return (
        <aside>
            <h2>Your Projects</h2>
            <button onClick={NewProject}>+ New Project</button>
        </aside>
    )
}