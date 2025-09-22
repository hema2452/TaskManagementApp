import React, {createContext,useState} from "react";

export const TaskContext = createContext()


export const TaskProvider = ({children}) => {
    const [tasks,setTasks] = useState( [
        {
            name:"Frontend-development",
            date:"2025-09-22",
            completed:true,
            inProgress:false,
            assigned:false

        },
         {
            name:"Backend-development",
            date:"2025-03-01",
            completed:false,
            inProgress:true,
            assigned:false

        },
         {
            name:"UI/UX development",
            date:"",
            completed:true,
            inProgress:false,
            assigned:false

        }
    ])
return (
    <TaskContext.Provider value = {{tasks,setTasks}}>
        {children}
    </TaskContext.Provider>
)
}
