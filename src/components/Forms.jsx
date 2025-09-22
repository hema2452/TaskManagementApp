import React, { useContext, useState } from "react";
import "../css/forms.css";
import { TaskContext } from "../context/taskContent";


const Forms = () => {
  const [status,setStatus]  = useState(null)
  const {tasks,setTasks} = useContext(TaskContext)
  function handleSubmit(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const name = formData.get("name");
    const date = String(formData.get("date"));
    const assigned =  status === "assigned"
    const inprogress = status === "inprogress"
     const formTask ={
      name:name,
      date:date,
      complete:false,
      assigned:assigned,
      inprogress:inprogress
     
     }

    setTasks(prev => [...prev, formTask])
  

    
  }
  return (
    <div>
      <form className="form-group" onSubmit={handleSubmit}>
        <label htmlFor="name">Enter task name</label>
        <input type="text" name="name" id="name" />
        <br />
        <label htmlFor="date">Submission date</label>
        <input type="date" name="date" id="date" />
        <br />
        <label htmlFor="assigned">Assigned</label>
        <input
          type="checkbox"
          name="assigned"
          id="assigned"
          checked = {status === "assigned"}
          onChange ={ () => setStatus("assigned")}
          className="checkbox"
        />
        <br />
        <label htmlFor="inprogress">Inprogress</label>
        <input 
          type="checkbox"
          name="inprogress"
          id="inprogress"
          className="checkbox"
          checked = {status === "inprogress"}
          onChange ={ () => setStatus("inprogress")}
        />

        <br />
        <button>Submit</button>
      </form>
    </div>
  );
};

export default Forms;
