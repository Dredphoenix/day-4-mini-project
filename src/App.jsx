import { useEffect, useState } from "react";

function App() {
  const [task, setTask] = useState("");
  const [todo, setTodo] = useState(() => {
    const saved = localStorage.getItem("todo");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("todo", JSON.stringify(todo));
  }, [todo]);

  const addTodo = () => {
    const value = task.trim();
    if (!value) return;

    setTodo((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        text: value,
        completed: false,
      },
    ]);

    setTask("");
  };

  const toggleTodo = (id) => {
    setTodo((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    );
  };

  const deleteTodo = (id) => {
    setTodo((prev) => prev.filter((t) => t.id !== id));
  };

  const editTodo = (id) => {
    const newTask = prompt("Edit task:");
    if (!newTask.trim()) return;

    setTodo((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, text: newTask.trim() } : t
      )
    );
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-6 rounded-lg shadow-md w-[400px]">

        {/* Add tasks */}
        <div className="flex gap-2 mb-4">
          <input
            type="text"
            value={task}
            className="px-3 py-2 border rounded-lg text-gray-900 font-medium w-full"
            placeholder="Type your task..."
            onChange={(e) => setTask(e.target.value)}
          />
          <button
            className="bg-blue-600 text-white px-4 py-2 rounded font-semibold"
            onClick={addTodo}
          >
            ADD
          </button>
        </div>

        {/* Render Task */}
        <ul className="space-y-3 mt-4">
          {todo.map((item) => (
            <li
              key={item.id}
              className="flex items-center justify-between bg-white shadow-sm border rounded-lg px-4 py-3"
            >
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  className="w-4 h-4 accent-blue-600 cursor-pointer"
                  checked={item.completed}
                  onChange={() => toggleTodo(item.id)}
                />

                <span
                  className={`text-sm font-medium ${
                    item.completed
                      ? "line-through text-gray-400"
                      : "text-gray-700"
                  }`}
                >
                  {item.text}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  className="px-2 py-1 text-sm text-blue-600 hover:bg-blue-100 rounded-md"
                  onClick={() => editTodo(item.id)}
                >
                  Edit
                </button>

                <button
                  className="px-2 py-1 text-sm text-red-600 hover:bg-red-100 rounded-md"
                  onClick={() => deleteTodo(item.id)}
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;
