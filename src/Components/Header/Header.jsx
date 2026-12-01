import Button from "../Button/Button"
import TaskCard from "../TaskCards/TaskCard"
import styles from "./Header.module.css"

const Header = (props) =>{
    return <>
        <header className={styles.container}>
            <div className={styles.headerTop}>
                <div>
                    <h2>Welcome, to Test</h2>
                    <Button type="add-task">+ Add Task</Button>
                </div>
                <Button type="logout">Logout</Button>
            </div>
            <div className={styles.stats}>
                <TaskCard type="total" todos={props.todos}/>
                <TaskCard type="pending" todos={props.todos}/>
                <TaskCard type="completed" todos={props.todos}/>
            </div>
        </header>
    </>
}
export default Header