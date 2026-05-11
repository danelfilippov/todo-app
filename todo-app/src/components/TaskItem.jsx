import { useState } from "react";

function TaskItem({ task, onDelete, onToggle, onEdit }) {
    const [isEditing, setIsEditing] = useState(false);
    const [editText, setEditText] = useState(task.title);

    const handleSave = async () => {
        await onEdit(task.id, {
            ...task,
            title: editText,
        });

        setIsEditing(false);
    };

    return (
        <div className="task-item">
            <input
                type="checkbox"
                checked={task.completed}
                onChange={() => onToggle(task)}
            />

            {isEditing ? (
                <input
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                />
            ) : (
                <span className={task.completed ? "done" : ""}>
          {task.title}
        </span>
            )}

            <div className="buttons">
                {isEditing ? (
                    <button onClick={handleSave}>Salvesta</button>
                ) : (
                    <button onClick={() => setIsEditing(true)}>
                        Muuda
                    </button>
                )}

                <button onClick={() => onDelete(task.id)}>
                    Kustuta
                </button>
            </div>
        </div>
    );
}

export default TaskItem;