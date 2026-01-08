import { Search, SlidersHorizontal } from "lucide-react";
import { useRef, useEffect } from "react";
const options = [
  { value: "newest", label: "Сначала новые" },
  { value: "oldest", label: "Сначала старые" },
  { value: "priority", label: "По приоритету" },
  { value: "dueDate", label: "По сроку" },
];
function FilterBar({
  open,
  setOpen,
  filter,
  setFilter,
  sortBy,
  setSortBy,
  setSearchQuery,
}) {
  const ref = useRef(null);

  const selectedLabel = options.find((o) => o.value === sortBy)?.label;

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [setOpen]);

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 flex flex-col md:flex-row items-stretch md:items-center gap-4">
      <div className="relative flex-1 w-full">
        <input
          type="text"
          placeholder="Поиск задач..."
          className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-purple-500 min-w-[120px]"
          onInput={(e) => setSearchQuery(e.target.value)}
        />
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
      </div>

      <ul className="flex gap-1 bg-gray-100 p-1 rounded-lg w-fit flex-row">
        <li>
          <button
            onClick={() => setFilter("all")}
            className={`px-3 sm:px-4 py-2 rounded-md text-sm transition-all ${
              filter === "all"
                ? "bg-white text-gray-900 shadow-sm"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            Все
          </button>
        </li>
        <li>
          <button
            onClick={() => setFilter("active")}
            className={`px-3 sm:px-4 py-2 rounded-md text-sm transition-all ${
              filter === "active"
                ? "bg-white text-gray-900 shadow-sm"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            Активные
          </button>
        </li>
        <li>
          <button
            onClick={() => setFilter("completed")}
            className={`px-3 sm:px-4 py-2 rounded-md text-sm transition-all ${
              filter === "completed"
                ? "bg-white text-gray-900 shadow-sm"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            Завершённые
          </button>
        </li>
      </ul>

      <div
        ref={ref}
        className="relative w-fit  bg-gray-100 rounded-lg px-3 py-3 "
      >
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          className="w-full  px-3  rounded-lg text-sm text-gray-700 flex items-center justify-between gap-2 "
        >
          <SlidersHorizontal className="w-4 h-4 text-gray-500" />
          <span>{selectedLabel}</span>
          <svg
            className="w-4 h-4 text-gray-500"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </button>

        {open && (
          <ul className="absolute z-10 mt-2 w-full bg-white border border-gray-200 rounded-lg shadow-lg">
            {options.map((option) => (
              <li
                key={option.value}
                onClick={() => {
                  setSortBy(option.value);
                  setOpen(false);
                }}
                className="px-3 py-2 text-sm hover:bg-gray-100 cursor-pointer"
              >
                {option.label}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default FilterBar;
