import type { Task } from "../../types";

function TaskItem(task) {
  return (
    <div>
      <div>
        <div>
          <p>{task.title}</p>
          <p>{task.description}</p>
          <div>
            <p>{task.priority}</p>
            <p>{task.dueDate}</p>
          </div>
        </div>
        <select>
          <option>Completed</option>
          <option>Pending</option>
          <option>In Progress</option>
        </select>
        <button>Delete</button>
      </div>
    </div>
  );
}

export default TaskItem;

// export type TaskStatus = 'pending' | 'in-progress' | 'completed';

// export interface Task {
//   id: string;
//   title: string;
//   description: string;
//   status: TaskStatus;
//   priority: 'low' | 'medium' | 'high';
//   dueDate: string;
// }
