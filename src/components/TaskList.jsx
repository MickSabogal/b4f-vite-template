import React, { useState } from "react";

export default function TaskList() {
    const [tasks, setTasks] = useState([
        { text: "Exemplo de tarefa", completed: false }
    ]);

    const toggleTask = (index) => {
        const newTasks = [...tasks];
        newTasks[index].completed = !newTasks[index].completed;
        setTasks(newTasks);
    };

    const updateTaskText = (index, newText) => {
        const newTasks = [...tasks];
        newTasks[index].text = newText;
        setTasks(newTasks);
    };

    const addTask = () => {
        setTasks([...tasks, { text: "", completed: false }]);
    };

    const removeTask = (index) => {
        const newTasks = tasks.filter((_, i) => i !== index);
        setTasks(newTasks);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Lista final:", tasks);
    };

    return (
        <div className="max-w-md mx-auto mt-12 bg-gray-50 p-6 rounded-xl shadow-lg">
            <h2 className="text-xl font-semibold text-center mb-4 text-gray-800">
                Lista de Tarefas
            </h2>

            <form onSubmit={handleSubmit}>
                <ul className="space-y-3">
                    {tasks.map((task, index) => (
                        <li
                            key={index}
                            className="flex items-center justify-between bg-white border border-gray-200 p-3 rounded-lg hover:bg-gray-100 transition"
                        >
                            <div className="flex items-center flex-1">
                                <input
                                    type="checkbox"
                                    checked={task.completed}
                                    onChange={() => toggleTask(index)}
                                    className="h-5 w-5 text-blue-600 rounded focus:ring-blue-500"
                                />

                                {task.completed ? (
                                    <span className="ml-3 text-gray-500 line-through">
                                        {task.text}
                                    </span>
                                ) : (
                                    <input
                                        type="text"
                                        value={task.text}
                                        onChange={(e) => updateTaskText(index, e.target.value)}
                                        placeholder="Digite uma tarefa"
                                        className="ml-3 flex-1 border border-gray-300 rounded-md px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                )}
                            </div>

                            <button
                                type="button"
                                onClick={() => removeTask(index)}
                                className="ml-3 bg-red-500 text-white px-3 py-1 rounded-md text-sm hover:bg-red-600 transition"
                            >
                                Remover
                            </button>
                        </li>
                    ))}
                </ul>

                <button
                    type="button"
                    onClick={addTask}
                    className="w-full mt-4 bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 transition"
                >
                    ➕ Adicionar tarefa
                </button>

                <button
                    type="submit"
                    className="w-full mt-2 bg-green-500 text-white px-4 py-2 rounded-md hover:bg-green-600 transition"
                >
                    💾 Salvar lista
                </button>
            </form>
        </div>
    );
}
