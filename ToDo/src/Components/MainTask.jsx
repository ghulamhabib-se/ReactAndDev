import { useRef, useContext } from "react";
import TaskCountCoutext from "../TaskCount";
import TaskListCountext from "../ListTaskContext";

function MainTask() {
    const { count, setCount } = useContext(TaskCountCoutext);
    const { task, SetTask } = useContext(TaskListCountext);
    const inpuRef = useRef();

    function IncrementTaskCount() {
        const tsk = inpuRef.current.value;
        if (!tsk.trim()) return;
        SetTask({ ...task, [count + 1]: tsk });

        setCount(count + 1);
        inpuRef.current.value = "";
    }
    function handleKeyPress(event) {
        if (inpuRef.current.value.trim() !== "" && event.key === "Enter") {
            IncrementTaskCount();
        }
    }
    return (

        <div>
            <h1 className="text-4xl p-4 border-4 border-amber-700 w-full bg-black text-center text-white ">Manage Your Task and Learn React</h1>
            <div className="flex text-4xl mt-10 mx-auto  w-full max-w-xl justify-center gap-2  p-4 px-4   ">

                <input
                    ref={inpuRef}
                    type="text"
                    placeholder="Enter task"
                    className="border border-gray-400 px-3 py-1 rounded"
                    onKeyDown={handleKeyPress}

                />
                <button
                    onClick={IncrementTaskCount}
                    className="bg-amber-700 text-white px-4 py-1 rounded"
                >
                    Add
                </button>
            </div>
        </div>

    );
}
export default MainTask;
