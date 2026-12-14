import TaskCard from "./TaskCard"

function TaskList({tasks, onStatusChange, onDelete}) {
    if(tasks.length === 0){
        return(
            <div className="card empty-state">
                <h3>No tasks found</h3>
                <p>Try changing your filters, or add a new task.</p>
            </div>
        )
    }

  return (
    <div className="task-list">
        {tasks.map((task) => (
            <TaskCard
                key={task._id}
                task={task}
                onStatusChange={onStatusChange}
                onDelete={onDelete}
            />
        ))}
    </div>
  )
}

export default TaskList