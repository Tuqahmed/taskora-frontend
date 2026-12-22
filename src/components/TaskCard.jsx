import { Link } from "react-router";
import { Pencil, Trash2 } from "lucide-react";
import PriorityBadge from "./PriorityBadge";
import { useAuth } from "../context/AuthContext";
import { useWorkspace } from "../context/WorkspaceContext";

const statuses = [
    {value: 'pending', label: 'Pending'},
    {value: 'in-progress', label: 'In progress'},
    {value: 'completed', label: 'Completed'},
]

function TaskCard({task, onStatusChange, onDelete}){
    const {user} = useAuth()
    const {isOwner} = useWorkspace()
    const canDelete = !task.workspace || isOwner || task.createdBy?._id === user._id
    const isOverDue = task.dueDate && task.status !== 'completed' && new Date(task.dueDate) < new Date()

    return(
        <div className="task-card">
            <div className="task-main">
                <p className={task.status === 'completed' ? 'task-title done' : 'task-title'}>
                    <Link to={`/tasks/${task._id}`} className="title-link">
                        {task.title}
                    </Link>
                </p>
                {task.description && (
                    <p className="task-desc">{task.description}</p>
                )}
            </div>

            <div className="task-category">
                {task.workspace ? (
                    task.assignedTo ? (
                        <>
                            <span className="mini-avatar">
                                {task.assignedTo.username[0].toUpperCase()}
                            </span>
                            {task.assignedTo.username}
                        </>
                    ) : (
                        <span className="muted">Unassigned</span>
                    )
                ) : task.category ? (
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
                {isOverDue && <span className="sr-only"> (overdue)</span>}
            </div>

            <PriorityBadge priority={task.priority}/>

            <select
                className="status-select"
                aria-label={`Status of ${task.title}`}
                value={task.status}
                onChange={(event) => onStatusChange(task._id, event.target.value)}
            >
                {statuses.map((status) => (
                    <option key={status.value} value={status.value}>
                        {status.label}
                    </option>
                ))}
            </select>

            <div className="task-actions">
                <Link to={`/tasks/${task._id}/edit`} className="icon-btn" aria-label={`Edit ${task.title}`}>
                    <Pencil size={16}/>
                </Link>
                {canDelete && (
                    <button
                        className="icon-btn danger"
                        aria-label={`Delete ${task.title}`}
                        onClick={()=>onDelete(task._id)}
                    >
                        <Trash2 size={16}/>
                    </button>
                )}
            </div>
        </div>
    )
}

export default TaskCard