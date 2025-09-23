import { useState, useEffect } from "react";
import "./App.css";
import { v4 as uuidv4 } from "uuid";
import Navbar from "./components/Navbar";
import { FaRegEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";

function App() {
  const [todo, setTodo] = useState("");
  const [todos, setTodos] = useState([]);
  const [editIndex, setEditIndex] = useState(null);
  const [showFinished, setShowFinished] = useState(true);
  const [filteredTodo, setfilteredTodo] = useState([]);

  const saveToLs = (updateTodotodo) => {
    localStorage.setItem("Todos-from-react", JSON.stringify(updateTodotodo));
    loadTodosFromLS();
  };

  useEffect(() => {
    loadTodosFromLS();
  }, []);

  const handleChange = (e) => {
    setTodo(e.target.value);
  };

  const loadTodosFromLS = () => {
    const savedTodos = localStorage.getItem("Todos-from-react");
    if (savedTodos) {
      setTodos(JSON.parse(savedTodos));
    }
  };

  const handleClick = () => {
    if (editIndex !== null) {
      let updateTodo = [...todos];
      updateTodo[editIndex].todo = todo;
      setTodos(updateTodo);
      saveToLs(updateTodo);
      setEditIndex(null);
    } else {
      if (todo) {
        const newTodos = [...todos, { id: uuidv4(), todo, isCompleted: false }];
        saveToLs(newTodos);
      }
    }
    setTodo("");
  };

  const handleEdit = (e) => {
    let index = todos.findIndex((item) => {
      return item.id === e.target.name;
    });
    setTodo(todos[index].todo);
    setEditIndex(index);
  };

  const handleCheckbox = (e) => {
    let index = todos.findIndex((item) => {
      return item.id === e.target.name;
    });
    let newTodos = [...todos];
    newTodos[index].isCompleted = !newTodos[index].isCompleted;
    setTodos(newTodos);
    saveToLs(newTodos);
  };

  const handleDelete = (e) => {
    let index = todos.findIndex((item) => {
      return item.id === e.target.name;
    });

    let newTodos = [...todos];
    newTodos.splice(index, 1);
    setTodos(newTodos);
    saveToLs(newTodos);
  };

  const handleFinishedFilter = () => {
    const allTasks = [...todos];
    setfilteredTodo(allTasks);
    const fininshedTasks = allTasks.filter((item) => {
      return item.isCompleted == true;
    });

    showFinished ? setTodos(fininshedTasks) : setTodos(filteredTodo);
    setShowFinished(!showFinished);
  };

  return (
    <>
      <Navbar />
      <div className="md:container md:mx-auto bg-violet-100 my-5 rounded-xl p-5 min-h-[80vh]">
        <h1 className="text-center text-black text-xl font-bold font-serif">
          iTask - Manage your Tasks's in one place.
        </h1>
        <div className="addTodo ">
          <h1 className="text-black text-xl font-bold">Add Task</h1>
          <div className="addContainer flex items-center justify-center gap-8 my-2">
            <input
              className="bg-white h-10 md:w-1/2 p-2 rounded-md md:text-md md:font-bold"
              type="text"
              placeholder="What's your Task?"
              onChange={handleChange}
              value={todo}
            />
            <button
              className="bg-[#A8A3D5] rounded-md text-white md:p-2 md:font-bold hover:cursor-pointer text-sm p-1"
              onClick={handleClick}>
              Add Task
            </button>
          </div>
        </div>

        <div className="todos">
          <h2 className="text-black text-2xl font-bold my-6 underline">
            Your Tasks
          </h2>

          <div className="finished flex items-center gap-2">
            <input
              type="checkbox"
              className="w-4 h-4 text-black border-gray-300 rounded focus:ring-black"
              onChange={handleFinishedFilter}
            />
            <p className=" text-md font-bold text-gray-700">
              Show All Fininsed
            </p>
          </div>

          {todos.length === 0 && (
            <p className="text-center text-xl font-bold text-gray-500">
              No Tasks Found...
            </p>
          )}
          {todos?.map((item, index) => {
            return (
              <div
                key={index}
                className="todo flex gap-4  bg-[#CBDB7D] p-2 my-4 rounded-md items-center justify-between md:w-[75%] mx-auto">
                <div className="flex items-center justify-center gap-4">
                  <input
                    type="checkbox"
                    className="w-4 h-4 text-black border-gray-300 rounded focus:ring-black"
                    value={item.isCompleted}
                    name={item.id}
                    onChange={handleCheckbox}
                    id=""
                    checked={item.isCompleted}
                  />
                  <div
                    className={
                      item.isCompleted
                        ? "line-through text-black font-bold text-x"
                        : "text-black font-bold text-x"
                    }>
                    {item?.todo}
                  </div>
                </div>

                <div className="action-buttons flex gap-2 md:gap-4 md:mx-4">
                  <button
                    className="bg-[#005898] px-2 py-1 md:px-5 md:py-2 rounded-md font-bold text-white hover:cursor-pointer"
                    name={item.id}
                    onClick={handleEdit}>
                    <FaRegEdit name={item.id} onClick={handleEdit} />
                  </button>
                  <button
                    className="bg-[#f74611] px-2 py-1 md:px-5 md:py-2 rounded-md font-bold text-white hover:cursor-pointer"
                    name={item.id}
                    onClick={handleDelete}>
                    <MdDelete onClick={handleDelete} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}

export default App;
