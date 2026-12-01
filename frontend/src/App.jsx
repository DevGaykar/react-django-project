
// import { useEffect, useState } from 'react';
// import api from './services/api';
// import './App.css';

// function App() {
//   const [tasks, setTasks] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState('');

//   useEffect(() => {
//     api.get('tasks/')
//       .then(response => {
//         setTasks(response.data);
//       })
//       .catch(error => {
//         console.error(error);
//         setError('Unable to load tasks. Please try again.');
//       })
//       .finally(() => {
//         setLoading(false);
//       });
//   }, []);

//   const completedTasks = tasks.filter(task => task.completed).length;
//   const pendingTasks = tasks.length - completedTasks;

//   return (
//     <div className="app">
//       <header className="navbar">
//         <div className="logo">
//           <span className="logo-icon">✓</span>
//           TaskFlow
//         </div>
//         <span className="nav-label">My Workspace</span>
//       </header>

//       <main className="container">

//         <section className="welcome">
//           <div>
//             <p className="subtitle">YOUR PERSONAL WORKSPACE</p>
//             <h1>My Tasks</h1>
//             <p className="description">
//               Stay organized. Get things done.
//             </p>
//           </div>

//           <div className="date-badge">
//             ✨ Stay productive
//           </div>
//         </section>

//         <section className="stats">

//           <div className="stat-card">
//             <div className="stat-icon purple">📋</div>
//             <div>
//               <p>Total Tasks</p>
//               <h2>{tasks.length}</h2>
//             </div>
//           </div>

//           <div className="stat-card">
//             <div className="stat-icon green">✓</div>
//             <div>
//               <p>Completed</p>
//               <h2>{completedTasks}</h2>
//             </div>
//           </div>

//           <div className="stat-card">
//             <div className="stat-icon orange">◷</div>
//             <div>
//               <p>Pending</p>
//               <h2>{pendingTasks}</h2>
//             </div>
//           </div>

//         </section>

//         <section className="task-section">

//           <div className="section-heading">
//             <div>
//               <h2>All Tasks</h2>
//               <p>Manage your daily activities</p>
//             </div>

//             <span className="task-count">
//               {tasks.length} Tasks
//             </span>
//           </div>

//           {loading ? (
//             <div className="message">
//               Loading your tasks...
//             </div>
//           ) : error ? (
//             <div className="message error">
//               {error}
//             </div>
//           ) : tasks.length === 0 ? (
//             <div className="empty-state">
//               <div className="empty-icon">📝</div>
//               <h3>No tasks yet!</h3>
//               <p>Your tasks will appear here once you create them.</p>
//             </div>
//           ) : (
//             <div className="task-list">
//               {tasks.map(task => (
//                 <div className="task-card" key={task.id}>

//                   <div className="task-left">
//                     <div className={`task-check ${task.completed ? 'done' : ''}`}>
//                       {task.completed ? '✓' : ''}
//                     </div>

//                     <div>
//                       <h3 className={task.completed ? 'completed-title' : ''}>
//                         {task.title}
//                       </h3>
//                       <span className="task-id">
//                         Task #{task.id}
//                       </span>
//                     </div>
//                   </div>

//                   <span className={`status ${task.completed ? 'completed' : 'pending'}`}>
//                     {task.completed ? 'Completed' : 'Pending'}
//                   </span>

//                 </div>
//               ))}
//             </div>
//           )}

//         </section>

//         <footer>
//           Made with ❤️ using React & Django REST Framework
//         </footer>

//       </main>
//     </div>
//   );
// }

// export default App;

import { useEffect, useState } from "react";
import api from "./services/api";

function App() {

    const [tasks, setTasks] = useState([]);

    useEffect(() => {

        api.get("tasks/")
            .then(response => {
                setTasks(response.data);
            })
            .catch(error => {
                console.error(error);
            });

    }, []);

    return (
        <div>
            <h1>My Tasks</h1>

            {tasks.map(task => (
                <div key={task.id}>
                    {task.title}
                </div>
            ))}

        </div>
    );
}

export default App;