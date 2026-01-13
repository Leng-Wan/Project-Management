import {useState} from 'react';
import Sidebar from './components/Sidebar.jsx';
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
    content =<ProjectDetails />
  }
  return (
    <>
      <h1 className="my-8 text-center text-5xl font-bold">Project Management</h1>
      <Sidebar NewProject={handleCreatingNewProject} projectLists={projects} />
      {content}
    </>
  );
}

export default App;
