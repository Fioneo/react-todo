import "./App.css";
import Header from "./components/Header";
import TodoInput from "./components/TodoInput";
import FilterBar from "./components/FilterBar";
import TodoList from "./components/TodoList";
import { useState, useEffect } from "react";

function App() {
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem("todos");
    if (!saved) return [];
    try {
      const parsed = JSON.parse(saved);
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      console.error("Failed to parse todos from localStorage:", e);
      return [];
    }
  });
  const [open, setOpen] = useState(false);
  const [filter, setFilter] = useState("all");
  const [sortBy, setSortBy] = useState("newest");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  function getItem({ value, category, priority, dueDate }) {
    setTodos((prev) => [
      ...prev,
      {
        id: Date.now(),
        value,
        category,
        priority,
        completed: false,
        createdAt: Date.now(),
        dueDate: dueDate ? new Date(dueDate).getTime() : null,
      },
    ]);
  }
  function deleteItem(id) {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  }
  function toggleTodo(id) {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  }
  function updateTodo(id, updatedFields) {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, ...updatedFields } : t))
    );
  }
  function getSortandFiltered() {
    let filtered = [...todos];
    if (filter === "active") {
      filtered = filtered.filter((t) => !t.completed);
    }
    if (filter === "completed") {
      filtered = filtered.filter((t) => t.completed);
    }

    if (searchQuery) {
      filtered = filtered.filter((todo) =>
        todo.value.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    const sorted = [...filtered].sort((a, b) => {
      switch (sortBy) {
        case "newest":
          return b.createdAt - a.createdAt;
        case "oldest":
          return a.createdAt - b.createdAt;
        case "priority": {
          const priorityOrder = { high: 3, medium: 2, low: 1 };
          return priorityOrder[b.priority] - priorityOrder[a.priority];
        }
        case "dueDate":
          if (!a.dueDate) return 1;
          if (!b.dueDate) return -1;
          return a.dueDate - b.dueDate;
        default:
          return 0;
      }
    });

    return sorted;
  }
  const allTodos = todos.length;
  const activeTodos = todos.filter((t) => !t.completed).length;
  const completedTodos = todos.filter((t) => t.completed).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50">
      <div className="flex flex-col gap-6 py-6 mx-auto max-w-3xl md:max-w-4xl px-4 sm:px-6">
        <Header
          activeTodos={activeTodos}
          allTodos={allTodos}
          completedTodos={completedTodos}
        />
        <TodoInput getItem={getItem} />
        <FilterBar
          open={open}
          setOpen={setOpen}
          filter={filter}
          setFilter={setFilter}
          sortBy={sortBy}
          setSortBy={setSortBy}
          setSearchQuery={setSearchQuery}
        />
        <TodoList
          todos={getSortandFiltered()}
          deleteItem={deleteItem}
          toggleTodo={toggleTodo}
          updateTodo={updateTodo}
        />
      </div>
    </div>
  );
}

export default App;
