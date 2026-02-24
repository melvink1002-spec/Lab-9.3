import type { TaskListProps } from '../../types'
import TaskItem from '../TaskItem/TaskItem'
import { useState } from 'react'

function TaskList ( {tasks, onStatusChange, onDelete}: TaskListProps) {
const list = tasks.map((t) => {
    return <TaskItem onStatusChange={onStatusChange} onDelete= {onDelete}/>
})

    return (
        <li>
            {list}
        </li>
        
    )
}
export default TaskList

// export interface TaskListProps {
//   tasks: Task[];
//   onStatusChange: (taskId: string, newStatus: TaskStatus) => void;
//   onDelete: (taskId: string) => void;
// }