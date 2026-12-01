// import "./App.css";
import { useEffect, useState } from "react";
import {
    getTask,
    createTask,
    // updateTask,
    patchTask,
    deleteTask

} from "./services/api";

function App() {

    const [tasks, setTasks] = useState([]);
    const [title, setTitle] = useState("");

    // get data
    const fetchTasks = async ()  => {
        try{
            const response = await getTask();
            setTasks(response.data);
        }catch(error){
            console.error("Error fetching tasks:",error);
        }
    };

    useEffect (()  =>  {
        fetchTasks();
    },[]);

    // create data
    const handleCreate =  async (e) => {
        e.preventDefault();

        if (!title.trim()) return;

        try{
            await createTask({
                title: title,
                complete: false
            });

            setTitle("");
            fetchTasks();
        }catch(error){
            console.error("Error Creating task:",error);
        }
    };

    // update patch
    const handlePatch  = async (task) => {
        try  {
            await patchTask(task.id,{
                completed: !task.completed
            });

            fetchTasks();
        }catch(error){
            console.error("Error updating Task:",error);
        }
    };

    const handleDelete = async (id) => {
        try {
            await deleteTask(id);
            fetchTasks();
        }catch(error){
            console.error("Error  deleting task",error);
        }
    };

return (
        <div style={{ padding: "30px" }}>

            <h1>Task Manager</h1>

            {/* Create Task */}
            <form onSubmit={handleCreate}>

                <input
                    type="text"
                    placeholder="Enter task"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />

                <button type="submit">
                    Add Task
                </button>

            </form>

            <hr />

            {/* Display Tasks */}
            {tasks.map((task) => (

                <div key={task.id}>

                    <span
                        style={{
                            textDecoration: task.completed
                                ? "line-through"
                                : "none"
                        }}
                    >
                        {task.title}
                    </span>

                    <button
                        onClick={() => handlePatch(task)}
                    >
                        {task.completed
                            ? "Mark Pending"
                            : "Complete"}
                    </button>

                    <button
                        onClick={() => handleDelete(task.id)}
                    >
                        Delete
                    </button>

                </div>

            ))}

        </div>
    );

}

export default App;