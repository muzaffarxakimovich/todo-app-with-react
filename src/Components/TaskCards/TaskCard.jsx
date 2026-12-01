import styles from "./TaskCard.module.css"

const TaskCard = (props) => {
    return <>
            <div className={`${styles["stat-card"]} ${styles[props.type]}`}>
                <h2>{props.type == "total" ? props.todos.length : props.todos.filter(el => el.status === props.type).length}</h2>
                <p>{props.type == "total" ? "Total" : props.type == "pending" ? "pending" : "completed"}</p>
            </div>
    </>
}
export default TaskCard;