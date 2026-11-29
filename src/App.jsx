import { useState } from 'react'
import Header from "./Components/Header/Header.jsx";
import Task from './Components/TaskList/TaskList.jsx';
import Input from './Components/Input/Input.jsx';


function App() {

  return (
    <>
    <Header />
    <Task />
    <Input/>
    </>
  )
}

export default App
