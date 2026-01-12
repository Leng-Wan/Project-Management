import Sidebar from './components/Sidebar.jsx';
import NewProject from './components/NewProject.jsx';
function App() {
  return (
    <>
      <h1 className="my-8 text-center text-5xl font-bold">Project Management</h1>
      <Sidebar />
      <NewProject />
    </>
  );
}

export default App;
