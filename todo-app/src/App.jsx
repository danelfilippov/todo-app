import { useEffect, useState } from "react";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";

import {
    getTasks,
    createTask,
    updateTask,
    deleteTask,
} from "./services/api";

import "./App.css";

function App() {
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadTasks();
    }, []);

    const loadTasks = async () => {
        try {
            const data = await getTasks();
            setTasks(data);
        } catch (error) {
            console.error("Taskide laadimine ebaõnnestus", error);
        } finally {
            setLoading(false);
        }
    };

    const handleAddTask = async (task) => {
        try {
            const newTask = await createTask(task);
            setTasks((prev) => [...prev, newTask]);
        } catch (error) {
            console.error("Taski lisamine ebaõnnestus", error);
        }
    };


    const handleDeleteTask = async (id) => {
        try {
            await deleteTask(id);

            setTasks((prev) =>
                prev.filter((task) => task.id !== id)
            );
        } catch (error) {
            console.error("Taski kustutamine ebaõnnestus", error);
        }
    };

    const handleToggleTask = async (task) => {
        try {
            const updatedTask = {
                ...task,
                completed: !task.completed,
            };

            await updateTask(task.id, updatedTask);

            setTasks((prev) =>
                prev.map((t) =>
                    t.id === task.id ? updatedTask : t
                )
            );
        } catch (error) {
            console.error("Taski uuendamine ebaõnnestus", error);
        }
    };

    const handleEditTask = async (id, updatedTask) => {
        try {
            await updateTask(id, updatedTask);

            setTasks((prev) =>
                prev.map((task) =>
                    task.id === id ? updatedTask : task
                )
            );
        } catch (error) {
            console.error("Taski muutmine ebaõnnestus", error);
        }
    };

    return (
        <div className="container">
            <h1>Jälle sina v</h1>

            <TaskForm onAdd={handleAddTask} />

            {loading ? (
                <p>Laadimine...</p>
            ) : (
                <TaskList
                    tasks={tasks}
                    onDelete={handleDeleteTask}
                    onToggle={handleToggleTask}
                onEdit={handleEditTask}
                />
                )}
        </div>
    );
}

export default App;