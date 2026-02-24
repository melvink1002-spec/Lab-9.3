import type { TaskFilterProps, TaskStatus, Task } from "../../types"
import TaskList from '../TaskList/TaskList'


export function TaskFilter ({onFilterChange}: TaskFilterProps) {
const currentTaskList: Task[] = [];
const newTaskList: Task[] = [];
// some function here that will take the current task list and filter the 
// properties of the objects in that list to turn it into the new task list that will be fed into TaskList

const taskRender = newTaskList.map((task) => {
    return (
        <TaskItem task={task}/>
    )
})
return (
    <>
    {taskRender}
    </>
)
}

// export interface TaskFilterProps {
//   onFilterChange: (filters: {
//     status?: TaskStatus;
//     priority?: 'low' | 'medium' | 'high';
//   }) => void;
// }


// const dataArray = [item1, item2, item3];
 
// const jsxElements = dataArray.map((itemData) => {
//   // For each item in dataArray, return a JSX element
//   return <MyComponent data={itemData} />;
// });
 
// // Now, jsxElements is an array like:
// // [<MyComponent data={item1} />, <MyComponent data={item2} />, <MyComponent data={item3} />]
 
// // You can render this array directly inside JSX:
// return <ul>{jsxElements}</ul>;