import { useContext } from "react";

import TodoContext from "../context/TodoContext";
import { FaEdit, FaTrash } from "react-icons/fa";
const Card = ({ todo }) => {

  const { removeTodo, editTodo } = useContext(TodoContext)

  const handleRemove = (id) => {
    removeTodo(id)
  }

  const handleEdit = (todo) => {
    editTodo(todo)
  }


  return (
    <div className="relative p-5 border  border-slate-200 rounded-md shadow-md">
      <h1 className="text-2xl font-semibold my-4">{todo.title}</h1>
      <p className="text-sm text-gray-600">{todo.description}</p>
      <div className="absolute top-4 right-4 flex space-x-4">
        <button onClick={() => handleEdit(todo)} className="text-green-500">
          <FaEdit />
        </button>
        <button onClick={() => handleRemove(todo.id)} className="text-red-500">
          <FaTrash />
        </button>
      </div>
    </div>
  );
};

export default Card;
