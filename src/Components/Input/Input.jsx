import styles from "./Input.module.css";

export default function Input() {
    return (
        <div className={`${styles.modal} ${styles.hidden}`}>
            <h2>Add Task</h2>
            <input type="text" placeholder="Task title" />
            <textarea placeholder="Description"></textarea>
            <button>Save</button>
        </div>
    );
}

// TRY UNTIL U WIN 