import data from '../../db/data.json'
import { Task } from '../Task/Task'

const { tasks } = data

export const Tasks = () => {
  return (
    <div>
      <h2>Tasks</h2>
      <ul>
        {
          tasks?.map((el) => <Task key={el.id} task={el} />)
        }
      </ul>
    </div>
  )
}
