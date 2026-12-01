import { useState } from "react";
import styles from "./Input.module.css";

export default function Input(props) {
    const [task, setTask] = useState({ title: "", description: "" })
    const setInputs = () => {
        if(task.title.trim() == "" || task.description.trim() == "") return
        props.setTodo((perv)=> [...perv, {id:perv.length+1,task_title:task.title, description:task.description, status:"pending"}])
        setTask({title:"", description:""})
    }
    return (
        <div className={`${styles.modal}` /*${styles.hidden}*/}>
            <h2>Add Task</h2>
            <input type="text" placeholder="Task title" value={task.title} onChange={e => setTask(prev => ({
                ...prev,
                title: e.target.value
            }))} />
            <textarea placeholder="Description" value={task.description} onChange={e => setTask(prev => ({
                ...prev,
                description: e.target.value
            }))}></textarea>
            <button onClick={setInputs}>Save</button>
        </div>
    );
}

// TRY UNTIL U WIN 