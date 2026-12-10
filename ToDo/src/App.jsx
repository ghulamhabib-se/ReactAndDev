import { useState } from "react";
import TaskCountCoutext from "./TaskCount";
import NavBar from "./Components/NavBar";
import MainTask from "./Components/MainTask";
import TaskListCountext from "./ListTaskContext";
import TaskDisplay from "./Components/TaskDisplay";
function App() {
  const [count, setCount] = useState(0);
  const [task, SetTask] = useState([]);

  return (
    <TaskCountCoutext.Provider value={{ count, setCount }}>
      <TaskListCountext value={{task,SetTask}}>

        <NavBar />
        <div className="bg-blue-800 h-lvh">
          <MainTask />
          <TaskDisplay />
        </div>
        
      </TaskListCountext>

    </TaskCountCoutext.Provider>
  );
}

export default App;
