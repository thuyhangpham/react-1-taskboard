import { useState, useEffect } from "react";
import TaskForm from "./components/TaskForm";
import Filter from "./components/Filter";
import ListTask from "./components/ListTask";

const initialTasks = [{ id: "1", title: "Learn React", status: "todo" }];

function App() {
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("myTasks");
    return savedTasks ? JSON.parse(savedTasks) : initialTasks;
  });

  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");

  useEffect(() => {
    localStorage.setItem("myTasks", JSON.stringify(tasks));
  }, [tasks]);

  // add task
  const addTask = (title, status) => {
    const newTask = { id: Date.now().toString(), title, status };
    setTasks([...tasks, newTask]);
  };

  // delete task
  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  // filter and search tasks
  const filteredTasks = tasks.filter((task) => {
    const matchesSearch = task.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesFilter =
      filterStatus === "all" || task.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="app-container">
      <h1>Task Board</h1>
      <TaskForm onAdd={addTask} />
      <hr />
      <Filter
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        filterStatus={filterStatus}
        setFilterStatus={setFilterStatus}
      />
      <ListTask tasks={filteredTasks} onDelete={deleteTask} />
    </div>
  );
}

export default App;
