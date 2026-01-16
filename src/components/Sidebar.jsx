export default function Sidebar({ NewProject, projectLists, handleClickOnProject }) {
  return (
    <aside className="w-72 bg-stone-900 text-stone-50 p-8 rounded-r-xl">
      <h2 className="text-xl font-bold mb-4">Your Projects</h2>
      <button 
        onClick={NewProject}
        className="bg-stone-700 hover:bg-stone-600 px-4 py-2 rounded-md mb-6"
      >
        + New Project
      </button>
      <ul className="mt-4">
        {projectLists.map(project => (
          <li key={project.id} className="mb-2">
            <button 
              onClick={() => handleClickOnProject(project.id)}
              className="w-full text-left px-2 py-1 hover:bg-stone-800 rounded"
            >
              {project.name}
            </button>
          </li>
        ))}
      </ul>
    </aside>
  );
}