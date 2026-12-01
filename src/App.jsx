import { useState } from 'react'
import Header from "./Components/Header/Header.jsx";
import Task from './Components/TaskList/TaskList.jsx';
import Input from './Components/Input/Input.jsx';



function App() {
  const [todos, setTodo] = useState(JSON.parse(window.localStorage.getItem("todos")) || [])
  window.localStorage.setItem("todos",JSON.stringify([...todos]))
  
  return (
      <>
        <Header todos={todos}/>
        <Task tasks ={todos} setTodo={setTodo} />
        <Input setTodo={setTodo} tasks ={todos}/>
      </>
  )
}

export default App
