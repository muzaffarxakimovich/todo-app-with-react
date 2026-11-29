import styles from "./TaskList.module.css"

function Task(props) {
    
    return (
        <div className={`${styles.task} ${styles.container}`}>
            <div className={styles.info}>
                <h3>Learn React</h3>
                <p>Learn useState and useEffect</p>
                <span>Today</span>
            </div>

            <div className={styles.actions}>
                <button className={styles.complete}>Complete</button>
                <button className={styles.edit}>Edit</button>
                <button className={styles.delete}>Delete</button>
            </div>
        </div>
    );
}

export default Task;