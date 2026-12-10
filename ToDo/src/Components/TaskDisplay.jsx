import { useContext } from "react";
import TaskListCountext from "../ListTaskContext";
import TaskCountCoutext from "../TaskCount";

function TaskDisplay() {
    const { task, SetTask } = useContext(TaskListCountext);
    const { count, setCount } = useContext(TaskCountCoutext);

    function DecrementCount(taskKey) {
        if (count > 0) {
            setCount((prev) => prev - 1);
            const updatedTasks = { ...task };
            delete updatedTasks[taskKey];
            SetTask(updatedTasks);
        }
    }

    return (
        <div className="mx-auto mt-6 w-full max-w-xl rounded-2xl border-2 border-amber-700 p-4 px-4">
            <ul className="w-full space-y-2">
                {Object.entries(task).map(([key, value]) => (
                    <li
                        key={key}
                        className="flex items-center text-2xl text-blue-700 font-bold justify-between rounded border border-gray-300 bg-gray-50 px-4 py-2"
                    >
                        <span>
                            {typeof value === "object" ? JSON.stringify(value) : value}
                        </span>
                        <button
                            onClick={() => DecrementCount(key)}
                            className="w-36 rounded-2xl  border-2 bg-blue-600 px-4 text-center py-2 text-white hover:bg-blue-700"
                        >
                            Completed
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default TaskDisplay;
