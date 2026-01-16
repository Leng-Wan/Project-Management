import {useState} from 'react';
import Sidebar from './components/Sidebar.jsx';
import ProjectDetails from './components/ProjectDetails.jsx';
import NewProject from './components/NewProject.jsx';
function App() {
  const [selectedProjectID, setSelectedProjectID] = useState(undefined);
  const [projects, setProjects] = useState([])

  function handleCreatingNewProject()
  {
    setSelectedProjectID(null)
  }
  function handleCancelNewProject()
  {
    setSelectedProjectID(undefined)
  }

  function handleSaveNewProject({name, description, dueDate})
  {
    setProjects( prevProjects => [...prevProjects,
      {
        id: Math.random(),
        name,
        description,
        dueDate,
        tasks:[]
      }
    ])
  setSelectedProjectID(undefined)  
}

function handleClickOnProject(projectID)
{
    setSelectedProjectID(projectID)
}

function handleDeleteProject(projectID)
{
    setProjects(prevProjects => prevProjects.filter(proj => proj.id !== projectID))
    setSelectedProjectID(undefined)
}

function handleAddingTask(projectID, taskName)
{
    setProjects (prevProjects => prevProjects.map(proj => {
      if(proj.id === projectID)
      {
        return {...proj, tasks: [...proj.tasks, {name: taskName}]}
      }
      return proj
    }))
}

function handleDeletingTask(projectID, taskName)
{
  setProjects (prevProjects => prevProjects.map(proj => {
    if(proj.id === projectID)
    {
      return {...proj, tasks: proj.tasks.filter(task => task.name !== taskName)}
    }
    return proj
  }))
}
  let content;
  if(selectedProjectID === undefined)
  {
     content =<p>Select a project</p>
  }
  else if (selectedProjectID === null)
  {
    content =<NewProject cancel = {handleCancelNewProject} save = {handleSaveNewProject} />
  }
  else 
  {
    content =<ProjectDetails project ={projects.find(proj => proj.id === selectedProjectID)} handleDeleteProject={handleDeleteProject}  
    handleAddingTask={handleAddingTask} handleDeletingTask={handleDeletingTask} />
  }
  return (
    <main className="h-screen flex gap-8">
      {/* <h1 className="my-8 text-center text-5xl font-bold">Project Management</h1> */}
      <Sidebar NewProject={handleCreatingNewProject} handleClickOnProject={handleClickOnProject} projectLists={projects} />
      <div className="flex-1 p-8">
        {content}
      </div>
    </main>
  );
}

export default App;
