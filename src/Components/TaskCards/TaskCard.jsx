import styles from "./TaskCard.module.css"

const TaskCard = (props) => {
    return <>
            <div className={`${styles["stat-card"]} ${styles[props.type]}`}>
                <h2>12</h2>
                <p>Total Tasks</p>
            </div>
    </>
}
export default TaskCard;