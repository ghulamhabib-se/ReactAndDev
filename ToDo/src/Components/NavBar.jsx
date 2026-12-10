import { useContext } from "react";
import TaskCountCoutext from "../TaskCount";

function NavBar() {
    const { count } = useContext(TaskCountCoutext);

    return (
        <nav className="flex items-center justify-between bg-black px-6 py-4 text-white">
            <h1 className="text-2xl font-bold text-amber-700">To Do</h1>

            <div className="flex items-center gap-2">
                <span className="font-medium">Task</span>
                <span className="rounded-full bg-amber-700 px-3 py-0.5 text-sm font-semibold text-white">
                    {count}
                </span>
            </div>
        </nav>
    );
}

export default NavBar;
