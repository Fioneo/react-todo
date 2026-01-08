import { Plus, Calendar } from "lucide-react";
import { useState } from "react";
const categories = [
  { value: "work", label: "Работа", color: "bg-blue-500" },
  { value: "personal", label: "Личное", color: "bg-purple-500" },
  { value: "shopping", label: "Покупки", color: "bg-green-500" },
  { value: "health", label: "Здоровье", color: "bg-emerald-500" },
  { value: "other", label: "Прочее", color: "bg-gray-500" },
];

const priorities = [
  { value: "low", label: "Низкий", color: "bg-gray-400" },
  { value: "medium", label: "Средний", color: "bg-yellow-500" },
  { value: "high", label: "Высокий", color: "bg-orange-500" },
];
function handleSelect(setter) {
  return (e) => {
    const btn = e.target.closest("button");
    if (!btn) return;
    setter(btn.dataset.value);
  };
}
function TodoInput({ getItem }) {
  const [inputState, setInputState] = useState(false);
  const [value, setInputValue] = useState("");
  const [category, setCategory] = useState(null);
  const [priority, setPriority] = useState(null);
  const [dueDate, setDueDate] = useState(null);
  const [error, setError] = useState(null);
  function onsubmit(e) {
    e.preventDefault();
    if (!value || !category || !priority) {
      setError("Пожалуйста, заполните все поля.");
      return;
    }
    setError(null);
    getItem({ value, category, priority, dueDate });
    setInputValue("");
    setDueDate(null);
    setCategory(null);
    setPriority(null);
  }
  return (
    <div className="flex flex-col p-4 gap-4 bg-white rounded-2xl shadow-lg border border-gray-100">
      <form
        action=""
        className="flex flex-col sm:flex-row gap-3"
        onSubmit={onsubmit}
      >
        <input
          type="text"
          placeholder="Добавить новую задачу..."
          className="min-w-0 flex-1 px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
          value={value}
          onFocus={() => setInputState(true)}
          onChange={(e) => setInputValue(e.target.value)}
        />
        <button
          type="submit"
          className="px-6 py-3 w-full sm:w-auto bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl hover:from-purple-600 hover:to-pink-600 transition-all flex items-center justify-center gap-2 shadow-lg shadow-purple-200"
        >
          <Plus className="w-5 h-5" />
          Добавить
        </button>
      </form>
      {error && <p className="text-red-500 text-sm">{error}</p>}
      {inputState && (
        <div className="flex flex-col gap-4 animate-in fade-in slide-in-from-top-2 duration-200">
          <div className="flex flex-col gap-2 ">
            <span className="text-sm text-gray-700">Категория</span>
            <ul
              className="flex gap-1.5 flex-wrap"
              onClick={handleSelect(setCategory)}
            >
              {categories.map(({ value, label, color }) => (
                <li key={label}>
                  <button
                    type="button"
                    data-value={value}
                    className={`px-4 py-2 rounded-lg text-sm transition-all
                  ${
                    category === value
                      ? `${color} text-white`
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col gap-2">
            <span className="text-sm text-gray-700">Приоритет</span>
            <ul
              className="flex gap-1.5 flex-wrap"
              onClick={handleSelect(setPriority)}
            >
              {priorities.map(({ value, label, color }) => (
                <li key={label}>
                  <button
                    type="button"
                    data-value={value}
                    className={`px-4 py-2 rounded-lg text-sm transition-all
                  ${
                    priority === value
                      ? `${color} text-white`
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col gap-2">
            <span className="text-sm text-gray-700">Срок выполнения</span>
            <div className="relative">
              <input
                type="date"
                className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                value={dueDate || ""}
                onChange={(e) => setDueDate(e.target.value)}
                min={new Date().toISOString().split("T")[0]}
              />
              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
export default TodoInput;
