import TasksCard from "@/components/TasksCard";
import { getTasks } from "@/lib/tasks";

const TasksPage = async () => {
  const tasks = await getTasks();
  return (
    <div>
      <h1>Tasks Page</h1>
      <p>Tasks : {tasks.length}</p>
      <div className="grid grid-cols-3 gap-4">
        {tasks.map((task) => (
          <TasksCard key={task.id} task={task}></TasksCard>
        ))}
      </div>
    </div>
  );
};

export default TasksPage;
