import { Clock, Pen, Trash2, Check, X, Calendar } from "lucide-react";
import { useState } from "react";
const categoryConfig = {
  work: {
    label: "Работа",
    color: "bg-blue-500",
    lightColor: "bg-blue-50",
    textColor: "text-blue-700",
  },
  personal: {
    label: "Личное",
    color: "bg-purple-500",
    lightColor: "bg-purple-50",
    textColor: "text-purple-700",
  },
  shopping: {
    label: "Покупки",
    color: "bg-green-500",
    lightColor: "bg-green-50",
    textColor: "text-green-700",
  },
  health: {
    label: "Здоровье",
    color: "bg-emerald-500",
    lightColor: "bg-emerald-50",
    textColor: "text-emerald-700",
  },
  other: {
    label: "Прочее",
    color: "bg-gray-500",
    lightColor: "bg-gray-50",
    textColor: "text-gray-700",
  },
};

const priorityConfig = {
  low: { label: "Низкий", color: "text-gray-500", bgColor: "bg-gray-100" },
  medium: {
    label: "Средний",
    color: "text-yellow-600",
    bgColor: "bg-yellow-100",
  },
  high: {
    label: "Высокий",
    color: "text-orange-600",
    bgColor: "bg-orange-100",
  },
};

function TodoItem({
  value,
  category,
  priority,
  id,
  deleteItem,
  createdAt,
  dueDate,
  updateTodo,
  completed,
  toggleTodo,
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(value);
  const categoryInfo = categoryConfig[category] ?? categoryConfig.other;
  const priorityInfo = priorityConfig[priority] ?? priorityConfig.low;

  // Normalize dates: props could be Date or ISO strings depending on state/serialization
  const createdAtDate = createdAt ? new Date(createdAt) : new Date();
  const dueDateDate = dueDate ? new Date(dueDate) : null;

  function getTimeAgo(date) {
    const now = new Date();
    const d = date instanceof Date ? date : new Date(date);
    const diffMs = now.getTime() - d.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return "только что";
    if (diffMins < 60) return `${diffMins} мин. назад`;
    if (diffHours < 24) return `${diffHours} ч. назад`;
    if (diffDays === 1) return "вчера";
    if (diffDays < 7) return `${diffDays} дн. назад`;
    return date.toLocaleDateString("ru-RU", { day: "numeric", month: "short" });
  }
  function formatDate(date) {
    const now = new Date();
    const d = date instanceof Date ? date : new Date(date);
    const diffTime = d.getTime() - now.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays < 0) return "Просрочено";
    if (diffDays === 0) return "Сегодня";
    if (diffDays === 1) return "Завтра";
    if (diffDays <= 7) return `Через ${diffDays} дн.`;

    return date.toLocaleDateString("ru-RU", { day: "numeric", month: "short" });
  }
  function handleSaveEdit() {
    if (editValue.trim()) {
      updateTodo(id, { value: editValue.trim() });
      setIsEditing(false);
    }
  }
  function handleCancelEdit() {
    setEditValue(value);
    setIsEditing(false);
  }
  const isOverdue = dueDateDate && !completed && new Date() > dueDateDate;
  return (
    <li className="bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-all group overflow-hidden">
      <div className="p-4">
        <div className="flex items-start gap-3">
          <button
            type="button"
            onClick={() => toggleTodo(id)}
            className={`w-5 h-5 rounded-md border-2 flex items-center justify-center flex-shrink-0 transition-all  ${
              completed
                ? `${categoryInfo.color} border-transparent`
                : "border-gray-300 hover:border-gray-400"
            }`}
          >
            {completed && <Check className="w-3 h-3 text-white" />}
          </button>
          <div className="flex-1 min-w-0 flex flex-col gap-2">
            {isEditing ? (
              <div className="flex flex-col sm:flex-row gap-2 mb-2">
                <input
                  type="text"
                  value={editValue}
                  onChange={(e) => setEditValue(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") handleSaveEdit();
                    if (e.key === "Escape") handleCancelEdit();
                  }}
                  className="flex-1 px-3 py-1 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                  autoFocus
                />
                <div className="flex gap-2">
                  <button
                    onClick={handleSaveEdit}
                    className="px-3 py-1 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors w-fit"
                  >
                    <Check className="w-4 h-4" />
                  </button>
                  <button
                    onClick={handleCancelEdit}
                    className="px-3 py-1 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors w-fit"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ) : (
              <span
                className={`${
                  completed ? "line-through text-gray-500" : "text-gray-900"
                } block truncate`}
              >
                {value}
              </span>
            )}
            <div className="flex flex-wrap gap-2 items-center">
              <span
                className={`px-2 py-1 rounded-md text-xs ${categoryInfo.lightColor} ${categoryInfo.textColor}`}
              >
                {categoryInfo.label}
              </span>
              <span
                className={`px-2 py-1 rounded-md text-xs ${priorityInfo.bgColor} ${priorityInfo.color}`}
              >
                {priorityInfo.label}
              </span>
              {dueDate && (
                <span
                  className={`flex items-center gap-1 px-2 py-1 rounded-md text-xs ${
                    isOverdue
                      ? "bg-red-100 text-red-700"
                      : "bg-gray-100 text-gray-600"
                  }`}
                >
                  <Calendar className="w-3 h-3" />
                  {formatDate(dueDateDate)}
                </span>
              )}

              <span className="flex items-center gap-1 text-xs text-gray-400">
                <Clock className="w-3 h-3" />
                {getTimeAgo(createdAtDate)}
              </span>
            </div>
          </div>
          <div className="flex gap-1 flex-shrink-0 items-start sm:items-center lg:opacity-0 lg:group-hover:opacity-100 transition-opacity">
            <button
              type="button"
              className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
              title="Редактировать"
              onClick={() => setIsEditing(true)}
            >
              <Pen className="w-4 h-4" />
            </button>
            <button
              type="button"
              className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
              title="Удалить"
              onClick={() => deleteItem(id)}
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
      <div className={`h-1 rounded-b-xl ${categoryInfo.color}`}></div>
    </li>
  );
}
export default TodoItem;
