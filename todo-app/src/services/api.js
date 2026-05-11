import axios from "axios";

const API = axios.create({
    baseURL: "https://demo2.z-bit.ee",
    headers: {
        "Content-Type": "application/json",
    },
});

// Muuda enda kasutaja tokeni vastu
const TOKEN = "P5MNJR6d6IcUbnJrS3zjpw7J1UuMsnxq";

export const getTasks = async () => {
    const response = await API.get("/tasks", {
        headers: {
            Authorization: `Bearer ${TOKEN}`,
        },
    });

    return response.data;
};

export const createTask = async (task) => {
    const response = await API.post(
        "/tasks",
        task,
        {
            headers: {
                Authorization: `Bearer ${TOKEN}`,
            },
        }
    );

    return response.data;
};

export const updateTask = async (id, task) => {
    const response = await API.put(
        `/tasks/${id}`,
        task,
        {
            headers: {
                Authorization: `Bearer ${TOKEN}`,
            },
        }
    );

    return response.data;
};

export const deleteTask = async (id) => {
    await API.delete(`/tasks/${id}`, {
        headers: {
            Authorization: `Bearer ${TOKEN}`,
        },
    });
};