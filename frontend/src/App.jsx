import "./App.css";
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
    <div className="page">
        <div className="container">

            <h1 className="heading">My Task Manager</h1>

            <p className="subtitle">
                Stay organized. Get things done.
            </p>

            {/* Create Task */}
            <form onSubmit={handleCreate} className="form">

                <input
                    type="text"
                    placeholder="What needs to be done?"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="input"
                />

                <button type="submit" className="addButton">
                    + Add Task
                </button>

            </form>

            {/* Display Tasks */}
            <div className="taskList">

                <h3 className="sectionTitle">
                    My Tasks ({tasks.length})
                </h3>

                {tasks.length === 0 ? (
                    <p className="empty">
                        No tasks yet. Add your first task!
                    </p>
                ) : (

                    tasks.map((task) => (

                        <div key={task.id} className="taskCard">

                            <span
                                className={`taskText ${
                                    task.completed ? "completed" : ""
                                }`}
                            >
                                {task.title}
                            </span>

                            <div className="actions">

                                <button
                                    onClick={() => handlePatch(task)}
                                    className={`completeButton ${
                                        task.completed
                                            ? "pendingButton"
                                            : "successButton"
                                    }`}
                                >
                                    {task.completed
                                        ? "Pending"
                                        : "Complete"}
                                </button>

                                <button
                                    onClick={() => handleDelete(task.id)}
                                    className="deleteButton"
                                >
                                    Delete
                                </button>

                            </div>

                        </div>

                    ))
                )}

            </div>

        </div>
    </div>
);
}

export default App;