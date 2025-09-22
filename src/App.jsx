import Dashboard from "./pages/Dashboard"
import "./css/dashboard.css"
import { Route, Routes } from "react-router-dom"
import TaskForm from "./pages/TaskForm"
import { TaskProvider } from "./context/taskContent.jsx"


function App() {


  return (
      <TaskProvider>
           <Routes>
                <Route path="" element={<Dashboard/>}/>
                <Route path="form" element ={<TaskForm/>}/>
              </Routes>

      </TaskProvider>
  )
}

export default App
