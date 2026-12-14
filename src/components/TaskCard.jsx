import PriorityBadge from "./PriorityBadge";

const statuses = [
    {value: 'pending', label: 'Pending'},
    {value: 'in-progress', label: 'In progress'},
    {value: 'completed', label: 'Completed'},
]

function TaskCard({task, onStatusChange}){
    const isOverDue = task.dueDate && task.status !== 'completed' && new Date(task.dueDate) < new Date()

    return(
        <div className="task-card">
            <div className="task-main">
                <p className={task.status === 'completed' ? 'task-title done' : 'task-title'}>{task.title}</p>
                {task.description && (
                    <p className="task-desc">{task.description}</p>
                )}
            </div>

            <div className="task-category">
                {task.category ? (
                    <>
                        <span className="dot" style={{background: task.category.color}}/>
                        {task.category.name}
                    </>
                ) : (
                    <span className="muted">No category</span>
                )}
            </div>

            <div className={isOverDue ? 'task-date overdue' : 'task-date'}>
                {task.dueDate
                    ? new Date(task.dueDate).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric'
                    })
                    : 'no date'}
            </div>

            <PriorityBadge priority={task.priority}/>

            <select
                className="status-select"
                value={task.status}
                onChange={(event) => onStatusChange(task._id, event.target.value)}
            >
                {statuses.map((status) => (
                    <option key={status.value} value={status.value}>
                        {status.label}
                    </option>
                ))}
            </select>
        </div>
    )
}

export default TaskCard