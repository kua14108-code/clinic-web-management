import { useEffect } from "react";
import { useTasks } from "../context/tasksContext";
import { TaskCard } from "../components/tasks/TaskCard";
import { ImFileEmpty } from "react-icons/im";

export function TasksPage() {
  const { tasks, getTasks } = useTasks();

  useEffect(() => {
    getTasks();
  }, []);

  return (
    <>
      {tasks.length === 0 && (
        <div className="flex justify-center items-center p-10">
          <div className="text-center">
            <ImFileEmpty className="text-6xl text-gray-400 mx-auto my-4" />
            <h2 className="text-2xl font-bold">
              No appointments scheduled
            </h2>
            <p className="text-gray-400 mt-2">
              You don’t have any clinic appointments yet.  
              Please add a new appointment to get started.
            </p>
          </div>
        </div>
      )}

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {tasks.map((appointment) => (
          <TaskCard task={appointment} key={appointment._id} />
        ))}
      </div>
    </>
  );
}
