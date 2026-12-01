import { useState } from 'react'
import Header from "./Components/Header/Header.jsx";
import Task from './Components/TaskList/TaskList.jsx';
import Input from './Components/Input/Input.jsx';



function App() {
    const [todos, setTodo] = useState([])
  

  return (
      <>
        <Header todos={todos}/>
        <Task tasks ={todos} setTodo={setTodo} />
        <Input setTodo={setTodo}/>
      </>
  )
}

export default App
