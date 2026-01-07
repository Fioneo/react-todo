import { ClipboardList } from "lucide-react";
import TodoItem from "./TodoItem";
function TodoList({ todos, deleteItem, toggleTodo, updateTodo }) {
  return todos.length === 0 ? (
    <EmplyList />
  ) : (
    <ul className="flex flex-col gap-2">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          value={todo.value}
          category={todo.category}
          priority={todo.priority}
          deleteItem={deleteItem}
          id={todo.id}
          dueDate={todo.dueDate}
          completed={todo.completed}
          createdAt={todo.createdAt}
          toggleTodo={toggleTodo}
          updateTodo={updateTodo}
        />
      ))}
    </ul>
  );
}
export default TodoList;
function EmplyList() {
  return (
    <div className="flex flex-col py-12 gap-4 bg-white rounded-2xl shadow-lg border border-gray-100 justify-center items-center">
      <ClipboardList className="w-16 h-16 text-gray-300" />
      <span className="text-gray-500">Нет задач для отображения</span>
      <span className="text-gray-400">Создайте свою первую задачу выше</span>
    </div>
  );
}
