import React from "react";
import Forms from "../components/Forms";
import "../css/taskform.css";
import { NavLink } from "react-router-dom";

const TaskForm = () => {
  return (
    <>
      <div className="nav-menu">
        <h2>Create Task</h2>
        <NavLink to="/">
          <button>Dashboard</button>
        </NavLink>
      </div>
      <div className="form-container">
        <Forms />
      </div>
      
    </>
  );
};

export default TaskForm;
