
import { NavLink } from 'react-router-dom'
import UserTasks from '../components/UserTasks'
import { useContext } from 'react'
import { TaskContext } from '../context/taskContent.jsx'



const Dashboard = () => {

  const {tasks} = useContext(TaskContext)
  return (
    

    <div className="dashboard-container">
        <div className='dashboard-menu'>
            <h1>To do Tasks</h1>
            <NavLink to="form">
              <button>Create Tasks</button>

            </NavLink>


        </div>
      {/* <UserTasks name="Frontend Developement" date="24/09/2025" status="todo"/>
      <UserTasks name="Frontend Developement" date="24/09/2025" status="todo"/>
      <UserTasks name="Frontend Developement" date="24/09/2025" status="todo"/>
      <UserTasks name="Frontend Developement" date="24/09/2025" status="todo"/> */}
      {tasks.map((item) => (
                
          <UserTasks name={item.name} 
                     date={item.date} 
                     complete={item.completed} 
                     assigned={item.assigned}
                     inprogress ={item.inProgress}
          />
    
      ))}



     
    </div>
  )
}

export default Dashboard
