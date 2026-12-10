import { useState } from 'react'; 
import TaskCountCoutext from './TaskCount'; 
import NavBar from './Components/NavBar'; 
import MainTask from './Components/MainTask'; 
import TaskListCountext from './ListTaskContext'; 
import TaskDisplay from './Components/TaskDisplay'; 

function App() { 
  const [count, setCount] = useState(0); 
  const [task, SetTask] = useState([]); 

  return ( 
    <TaskCountCoutext.Provider value={{ count, setCount }}> 
      {/* Note: In React Context v19, use .Provider if you're on v18 or below */}
      <TaskListCountext.Provider value={{ task, SetTask }}> 
        <NavBar /> 
        {/* Fixed height classes here */}
        <div className="bg-blue-800 min-h-screen h-auto"> 
          <MainTask /> 
          <TaskDisplay /> 
        </div> 
      </TaskListCountext.Provider> 
    </TaskCountCoutext.Provider> 
  ); 
} 

export default App;
