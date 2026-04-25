import {useState, useEffect} from "react";

function TaskInput(){
    const [task,setTask] = useState("");
    const [tasks, setTasks] = useState(() => {
        const savedTasks = localStorage.getItem("tasks");
        return savedTasks ? JSON.parse(savedTasks) : [];
    });

    const [filter, setFilter] = useState("all");
    const filteredTasks = tasks.filter((t)=> {
        if (filter === "completed") return t.completed;
        if (filter === "pending") return !t.completed;
        return true;
    })

    useEffect(() => {
        localStorage.setItem("tasks", JSON.stringify(tasks));
    }, [tasks])

const addTask = () => {
    
    if(task === ""){
        alert("Empty task"); 
    return;
    }
    

    const newTask = {
        text: task,
        completed: false
    }
    setTasks([...tasks, newTask]);
    setTask("");
}

const deleteTask = (indexToDelete) => {
    const updatedTasks = tasks.filter((_, index) => index !== indexToDelete);
    setTasks(updatedTasks);
}

const toggleTask = (indexToToggle) => {
    const updatedTasks = tasks.map((t, index) => {
        if(index === indexToToggle){
            return(
                {...t, 
                    completed: !t.completed
                }
            );
        }
        return t;
    });
    setTasks(updatedTasks);
}

// const totalTasks = tasks.filter((t) => {
//     return true;
// })
const totalTasks = tasks.length;
const pendingTasks = tasks.filter((t)=>!t.completed);
const completedTasks = tasks.filter((t)=> t.completed);

    return (
    <div className="space-y-3">
        <input className="w-full rounded border p-2 focus:border border-blue-800 border-1px"
        type="text"
        placeholder="Enter task..."
        value={task}
        onChange={(e) => setTask(e.target.value)}
        />
        <button className="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600" onClick={addTask}>Add Task</button>
        
        <h3 className="text-center text-xl font-bold">Tasks</h3>
        {tasks.length === 0 ? <span>No tasks yet</span>: (null)}
        {filteredTasks.map((t, index) => (
    
     
          
            <div key={index} className="flex justify-between items-center bg-gray-100 rounded mt-2 pl-2 pr-2">
                <span className={t.completed ? "line-through text-gray-400" : "none"}>{t.text}</span>
                <input type="checkbox" onClick={() => toggleTask(index)} style={{cursor: "pointer"}}/>
                <button onClick={() => deleteTask(index)} className="bg-red-500 p-1 rounded text-white hover:bg-red-800">Delete</button>
            </div>

            
        ))}
        <div className="flex justify-between">
            <button className="bg-blue-400 p-2 rounded text-white hover:bg-blue-600" onClick={() => setFilter("all")}>All{": " + totalTasks}</button>
            <button className="bg-blue-400 p-2 rounded text-white hover:bg-blue-600" onClick={() => setFilter("pending")}>Pending{": " + pendingTasks.length}</button>
            <button className="bg-blue-400 p-2 rounded text-white hover:bg-blue-600" onClick={() => setFilter("completed")}>Completed{": " + completedTasks.length}</button>
        </div>
    </div>
    );

}
export default TaskInput;