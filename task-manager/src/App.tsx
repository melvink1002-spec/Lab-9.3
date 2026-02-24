import { useState } from 'react'
import  TaskList from '../src/components/TaskList'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <ul>
        <TaskList>
          </TaskList>
      </ul>
    </>
  )
}

export default App
