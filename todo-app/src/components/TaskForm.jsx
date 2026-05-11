import { useState } from "react";

function TaskForm({ onAdd }) {
    const [title, setTitle] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!title.trim()) return;

        await onAdd({
            title,
            completed: false,
        });

        setTitle("");
    };

    return (
        <form onSubmit={handleSubmit} className="task-form">
            <input
                type="text"
                placeholder="Sisesta uus ülesanne"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
            />

            <button type="submit">Lisa</button>
        </form>
    );
}

export default TaskForm;