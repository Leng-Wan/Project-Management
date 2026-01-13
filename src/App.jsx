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
        dueDate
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
    content =<ProjectDetails project ={projects.find(proj => proj.id === selectedProjectID)} handleDeleteProject={handleDeleteProject} />
  }
  return (
    <>
      <h1 className="my-8 text-center text-5xl font-bold">Project Management</h1>
      <Sidebar NewProject={handleCreatingNewProject} handleClickOnProject={handleClickOnProject} projectLists={projects} />
      {content}
    </>
  );
}

export default App;
