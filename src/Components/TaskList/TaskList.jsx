import { useState } from "react";
import styles from "./TaskList.module.css"

function Task(props) {
    let todos = props.tasks
    const deleteItem = (id) => props.setTodo(perv => perv.filter(el=> el.id != id))
    
    return (<>
            {todos.map(el => {
            return (
                <div className={`${styles.task} ${styles.container}`} key={el.id}>
                    <div className={styles.info}>
                        <h3>{el.task_title}</h3>
                        <p>{el.description}</p>
                        {/* <span>Today</span> */}
                    </div>

                    <div className={styles.actions}>
                        <button className={styles.complete}>Complete</button>
                        <button className={styles.edit}>Edit</button>
                        <button className={styles.delete} onClick={()=>deleteItem(el.id)}>Delete</button>
                    </div>
                </div>)
            })}
    </>)
}

export default Task;