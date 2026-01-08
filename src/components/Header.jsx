import { ListTodo, CircleCheck, Circle } from "lucide-react";

function Header({ activeTodos, allTodos, completedTodos }) {
  return (
    <div className="flex flex-col gap-5">
      <div className="flex gap-3 items-center">
        <div className="w-10 h-10 md:w-12 md:h-12 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
          <ListTodo className="w-5 h-5 md:w-6 md:h-6 text-white" />
        </div>
        <h1 className="text-2xl md:text-3xl lg:text-4xl">Мои задачи</h1>
      </div>
      <ul className="grid grid-cols-1 min-[400px]:grid-cols-2 md:grid-cols-3 gap-4">
        <li className="bg-white p-4 flex flex-col gap-1 rounded-2xl shadow-sm border border-gray-100">
          <div className="flex gap-2 text-gray-600 items-center">
            <ListTodo className="w-4 h-4" />
            <span className="text-sm">Всего</span>
          </div>
          <span className="text-2xl">{allTodos}</span>
        </li>
        <li className="bg-white p-4 flex flex-col gap-1 rounded-2xl  shadow-sm border border-gray-100">
          <div className="flex gap-2 text-blue-600 items-center">
            <Circle className="w-4 h-4" />
            <span className="text-sm ">Активных</span>
          </div>
          <span className="text-2xl text-blue-600">{activeTodos}</span>
        </li>
        <li className="bg-white p-4 flex flex-col gap-1 rounded-2xl  shadow-sm border border-gray-100">
          <div className="flex gap-2 text-green-600 items-center">
            <CircleCheck className="w-4 h-4" />
            <span className="text-sm ">Завершено</span>
          </div>
          <span className="text-2xl text-green-600">{completedTodos}</span>
        </li>
      </ul>
    </div>
  );
}
export default Header;
