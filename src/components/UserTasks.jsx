import "../css/usertasks.css"


const UserTasks = (props) => {

  const {name,date,status,complete,assigned,inprogress} = props
  console.log(props)
  return (
    <div className='usertasks-container'>
      <div className='to-do-container'>
        <h3>Taskname: {name}</h3>
        <p>Description: Lorem ipsum dolor, sit amet consectetur Lorem ipsum dolor, sit amet consectetur</p>
        <p className="date">{date}</p>
        <p>Status: {assigned === true ? "Todo" : inprogress === true ? "Inprogress" : "Completed"}</p>
        
        <div>
            <button> Complete </button>
        
        </div>



      </div>
      
    </div>
  )
}

export default UserTasks
