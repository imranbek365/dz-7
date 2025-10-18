import React, { useState } from "react";

export default function TaskApp() {
  const [task, setTask] = useState("");
  const [level, setLevel] = useState("easy"); // значение по умолчанию
  const [tasks, setTasks] = useState([]);

  const handleAddTask = (e) => {
    e.preventDefault();
    if (!task.trim()) return alert("Введите задачу!");

    setTasks([...tasks, { text: task, level }]);
    setTask("");
    setLevel("easy"); // сбрасываем уровень обратно
  };

  return (
    <div className="p-4 max-w-sm mx-auto">
      <form onSubmit={handleAddTask} className="flex flex-col gap-3">
        <input
          type="text"
          placeholder="Введите задачу"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          className="border p-2 rounded"
        />

        <select
          value={level}
          onChange={(e) => setLevel(e.target.value)}
          className="border p-2 rounded"
        >
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="easy">Easy</option>
        </select>

        <button
          type="submit"
          className="bg-blue-500 text-white rounded p-2 hover:bg-blue-600"
        >
          Добавить задачу
        </button>
      </form>

      <ul className="mt-4 space-y-2">
        {tasks.map((item, index) => (
          <li
            key={index}
            className="flex justify-between items-center border p-2 rounded"
          >
            <span>{item.text}</span>
            <span
              className={`text-sm font-semibold ${
                item.level === "high"
                  ? "text-red-500"
                  : item.level === "medium"
                  ? "text-yellow-500"
                  : "text-green-500"
              }`}
            >
              {item.level}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
