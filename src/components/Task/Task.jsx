import styles from './Task.module.sass'
const handleClick = (data) => {
  console.log(data);
}
export const Task = ({ task }) => {
  return (
    <li onClick={() => handleClick(task.task)} className={task.completed ? styles.completed : null}>Task - {task.task}</li>
  )
}
