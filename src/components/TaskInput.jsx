import { useState, useEffect } from "react";

function TaskInput() {
    const [task, setTask] = useState("");
    const [dueDate, setDueDate] = useState("");
    const [tasks, setTasks] = useState(() => {
        const savedTasks = localStorage.getItem("tasks");
        return savedTasks ? JSON.parse(savedTasks) : [];
    });

    const [filter, setFilter] = useState("all");
    const [sortBy, setSortBy] = useState("added");
    const [sortOrder, setSortOrder] = useState("asc");

    useEffect(() => {
        localStorage.setItem("tasks", JSON.stringify(tasks));
    }, [tasks]);

    const addTask = () => {
        if (task.trim() === "") {
            alert("Please enter a task");
            return;
        }

        const newTask = {
            id: Date.now(),
            text: task,
            completed: false,
            createdDate: new Date().toLocaleDateString("en-US", {
                day: "numeric",
                month: "short",
                year: "numeric",
            }),
            dueDate: dueDate || null,
        };
        setTasks([...tasks, newTask]);
        setTask("");
        setDueDate("");
    };

    const deleteTask = (id) => {
        const updatedTasks = tasks.filter((t) => t.id !== id);
        setTasks(updatedTasks);
    };

    const toggleTask = (id) => {
        const updatedTasks = tasks.map((t) =>
            t.id === id ? { ...t, completed: !t.completed } : t
        );
        setTasks(updatedTasks);
    };

    const getFilteredTasks = () => {
        let filtered = tasks;

        if (filter === "completed") {
            filtered = tasks.filter((t) => t.completed);
        } else if (filter === "active") {
            filtered = tasks.filter((t) => !t.completed);
        } else if (filter === "due") {
            filtered = tasks.filter((t) => t.dueDate);
        }

        return filtered.sort((a, b) => {
            let compareValue = 0;
            if (sortBy === "due" && a.dueDate && b.dueDate) {
                compareValue = new Date(a.dueDate) - new Date(b.dueDate);
            } else {
                compareValue = a.id - b.id;
            }
            return sortOrder === "asc" ? compareValue : -compareValue;
        });
    };

    const filteredTasks = getFilteredTasks();

    return (
        <div>

            {/* Input Section */}
            <div className="mb-6 pb-4">
                <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-200">
                    <div className="flex flex-col md:flex-row gap-3 items-center">
                        <input
                            type="text"
                            className="flex-1 w-full px-4 py-2 text-lg border-0 rounded focus:outline-none focus:ring-0 bg-gray-50"
                            placeholder="Add new..."
                            value={task}
                            onChange={(e) => setTask(e.target.value)}
                            onKeyPress={(e) => {
                                if (e.key === "Enter") {
                                    addTask();
                                }
                            }}
                        />
                        <input
                            type="date"
                            className="px-4 py-2 border-0 rounded focus:outline-none focus:ring-0 bg-gray-50 cursor-pointer"
                            value={dueDate}
                            onChange={(e) => setDueDate(e.target.value)}
                            title="Set due date"
                        />
                        <button
                            onClick={addTask}
                            className="px-6 py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors whitespace-nowrap"
                        >
                            Add
                        </button>
                    </div>
                </div>
            </div>

            <hr className="my-6 border-gray-300" />

            {/* Filter and Sort Section */}
            <div className="flex flex-col md:flex-row justify-end items-center mb-6 gap-4 pb-4">
                <div className="flex items-center gap-2">
                    <p className="text-sm text-gray-500">Filter</p>
                    <select
                        value={filter}
                        onChange={(e) => setFilter(e.target.value)}
                        className="px-4 py-2 border border-gray-300 rounded bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
                    >
                        <option value="all">All</option>
                        <option value="completed">Completed</option>
                        <option value="active">Active</option>
                        <option value="due">Has due date</option>
                    </select>
                </div>

                <div className="flex items-center gap-2">
                    <p className="text-sm text-gray-500">Sort</p>
                    <select
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value)}
                        className="px-4 py-2 border border-gray-300 rounded bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
                    >
                        <option value="added">Added date</option>
                        <option value="due">Due date</option>
                    </select>
                </div>

                <button
                    onClick={() => setSortOrder(sortOrder === "asc" ? "desc" : "asc")}
                    className="text-green-500 hover:text-green-700 transition-colors text-lg"
                    title={sortOrder === "asc" ? "Ascending" : "Descending"}
                >
                    {sortOrder === "asc" ? "↑" : "↓"}
                </button>
            </div>

            {/* Task List */}
            <div className="space-y-3">
                {filteredTasks.length === 0 ? (
                    <p className="text-center text-gray-500 py-8">No tasks yet</p>
                ) : (
                    filteredTasks.map((t) => (
                        <div
                            key={t.id}
                            className={`flex flex-col md:flex-row md:items-center gap-3 rounded-lg ${
                                t.completed
                                    ? "bg-gray-100 border border-gray-200"
                                    : "bg-white border border-gray-200"
                            } p-0 transition-all hover:shadow-md`}
                        >
                            {/* Checkbox */}
                            <div className="flex items-center ps-4 pe-3 py-3 md:py-0">
                                <input
                                    type="checkbox"
                                    checked={t.completed}
                                    onChange={() => toggleTask(t.id)}
                                    className="w-5 h-5 cursor-pointer rounded border-gray-300"
                                />
                            </div>

                            {/* Task Text */}
                            <div className="flex-1 px-3 py-2 md:py-0">
                                <p
                                    className={`font-normal text-base ${
                                        t.completed
                                            ? "line-through text-gray-500"
                                            : "text-gray-800"
                                    }`}
                                >
                                    {t.text}
                                </p>
                            </div>

                            {/* Due Date Badge */}
                            {t.dueDate && (
                                <div className="px-4 py-2 mx-3 border border-yellow-400 rounded-full bg-yellow-50 flex items-center gap-2">
                                    <span className="text-yellow-600 text-sm">⏳</span>
                                    <p className="text-sm text-gray-700">
                                        {new Date(t.dueDate).toLocaleDateString("en-US", {
                                            day: "numeric",
                                            month: "short",
                                            year: "numeric",
                                        })}
                                    </p>
                                </div>
                            )}

                            {/* Actions */}
                            <div className="flex flex-col items-end gap-2 ps-3 pe-4 py-2 md:py-0">
                                <div className="flex gap-4">
                                    <button
                                        onClick={() => {
                                            // Edit functionality - can be enhanced
                                            const newText = prompt(
                                                "Edit task:",
                                                t.text
                                            );
                                            if (newText) {
                                                const updatedTasks = tasks.map((task) =>
                                                    task.id === t.id
                                                        ? { ...task, text: newText }
                                                        : task
                                                );
                                                setTasks(updatedTasks);
                                            }
                                        }}
                                        className="text-blue-600 hover:text-blue-800 transition-colors text-lg"
                                        title="Edit todo"
                                    >
                                        ✏️
                                    </button>
                                    <button
                                        onClick={() => deleteTask(t.id)}
                                        className="text-red-600 hover:text-red-800 transition-colors text-lg"
                                        title="Delete todo"
                                    >
                                        🗑️
                                    </button>
                                </div>
                                <div className="text-end text-gray-500 text-xs">
                                    <p title="Created date">
                                        ℹ️ {t.createdDate}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>

            {/* Footer Stats */}
            <div className="mt-8 pt-4 border-t border-gray-200">
                <div className="flex flex-wrap justify-center gap-4">
                    <div className="text-center">
                        <p className="text-gray-600 text-sm">Total Tasks</p>
                        <p className="text-2xl font-bold text-blue-600">
                            {tasks.length}
                        </p>
                    </div>
                    <div className="text-center">
                        <p className="text-gray-600 text-sm">Completed</p>
                        <p className="text-2xl font-bold text-green-600">
                            {tasks.filter((t) => t.completed).length}
                        </p>
                    </div>
                    <div className="text-center">
                        <p className="text-gray-600 text-sm">Active</p>
                        <p className="text-2xl font-bold text-orange-600">
                            {tasks.filter((t) => !t.completed).length}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default TaskInput;