import { useEffect, useState } from "react"
import { Link, useNavigate, useParams } from "react-router"
import { ArrowLeft, Pencil, Trash2 } from "lucide-react"
import toast from "react-hot-toast"
import { getTask, updateTask, deleteTask } from "../services/taskService"
import { useWorkspace } from "../context/WorkspaceContext"
import PriorityBadge from "../components/PriorityBadge"
import '../styles/details.css'
import { useAuth } from "../context/AuthContext"

const statuses = [
    {value: 'pending', label: 'Pending'},
    {value: 'in-progress', label: 'In progress'},
    {value: 'completed', label: 'Completed'}
]

const status_labels = {
    pending: 'Pending',
    'in-progress': 'In progress',
    completed: 'Completed'
}

function parseDay(value){
    const [year, month, day] = value.slice(0,10).split('-').map(Number)
    return new Date(year, month - 1, day)
}

function dueHint(dueDate, status){
    if(status === 'completed') return null

    const today = new Date()
    today.setHours(0,0,0,0)
    const diff = Math.round((parseDay(dueDate) - today) / 86400000)

    if(diff<0){
        const days = -diff
        return{
            text: `Overdue by ${days} ${days === 1 ? 'day' : 'days'}`,
            overdue: true
        }
    }
    if(diff === 0) return {text: 'Due today', overdue: false}
    if(diff === 1) return {text: 'Due tomorrow', overdue: false}
    return {text: `Due in ${diff} days`, overdue: false}
}

function shortDate(value){
    return new Date(value).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
    })
}

function Detail({label, children}){
    return(
        <div className="detail-row">
            <dt>{label}</dt>
            <dd>{children}</dd>
        </div>
    )
}

function TaskDetails() {
    const {taskId} = useParams()
    const navigate = useNavigate()
    const {workspaces} = useWorkspace()
    const {user} = useAuth()

    const [task, setTask] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    async function load() {
        setLoading(true)
        try{
            setTask(await getTask(taskId))
            setError('')
        }catch(err){
            setError(err.response?.data?.message || 'Could not load')
        }finally{
            setLoading(false)
        }
    }

    useEffect(()=>{
        load()
    },[taskId])

    async function handleStatusChange(event){
        try{
            const updated = await updateTask(task._id, {status: event.target.value})
            setTasks(updated);
            toast.success('Status updated')
        } catch(err){
            toast.error(err.response?.data?.message || 'could not update')
        }
    }

    async function handleDelete() {
        if(!window.confirm("Delete this task?")) return
        try{
            await deleteTask(task._id)
            toast.success('Task deleted')
            navigate('/tasks')
        }catch(err){
            toast.error(err.response?.data?.message || 'could not delete')
        }
    }

    if(loading) return <p role="status">Loading...</p>

    if(error){
        return(
            <div>
                <Link to='/tasks' className="back-link">
                    <ArrowLeft size={16}/> Back to tasks
                </Link>
                <div className="form-error">{error}</div>
            </div>
        )
    }

    const workspace = workspaces.find((ws)=> ws._id === task.workspace)
    const canDelete = !task.workspace || workspace?.owner === user._id || task.createdBy?._id === user._id
    const hint = task.dueDate ? dueHint(task.dueDate, task.status) : null

  return (
    <div>
        <Link to='/tasks' className="back-link">
            <ArrowLeft size={16}/> Back to tasks
        </Link>

        <div className="details-layout">
            <div className="card details-main">
                <div className="details-top">
                    <div className="details-badges">
                        <PriorityBadge priority={task.priority}/>
                        <span className={`status-pill status-${task.status}`}>
                            {status_labels[task.status]}
                        </span>
                    </div>

                    <div className="details-actions">
                        <Link to={`/tasks/${task._id}/edit`} className="btn-edit">
                            <Pencil size={16}/> Edit
                        </Link>
                        {canDelete && (
                            <button className="btn-danger" onClick={handleDelete}>
                                <Trash2 size={16}/> Delete
                            </button>
                        )}
                    </div>
                </div>

                <h2 className="details-title">{task.title}</h2>

                <h3 className="details-heading">Description</h3>
                {task.description ? (
                    <p className="details-desc">{task.description}</p>
                ) : (
                    <p className="details-desc muted">No description</p>
                )}

                <div className="form-group status-change">
                    <label htmlFor="detail-status">Change status</label>
                    <select
                        id="detail-status"
                        value={task.status}
                        onChange={handleStatusChange}
                    >
                        {statuses.map((status)=>(
                            <option key={status.value} value={status.value}>
                                {status.label}
                            </option>
                        ))}
                    </select>
                </div>
            </div>

            <aside className="card details-side">
                <dl>
                    <Detail label='Due date'>
                        {task.dueDate ? (
                            <>
                                {parseDay(task.dueDate).toLocaleDateString('en-US', {
                                    weekday: 'long',
                                    year: 'numeric',
                                    month: 'long',
                                    day: 'numeric'
                                })}
                                {hint && (
                                    <span className={hint.overdue ? 'due-hint overdue' : 'due-hint'}>
                                        {hint.text}
                                    </span>
                                )}
                            </>
                        ): (
                            'No due date'
                        )}
                    </Detail>

                    {task.workspace ? (
                        <>
                            <Detail label='Workspace'>
                                {workspace?.name || 'Team workspace'}
                            </Detail>
                            <Detail label='Assigned to'>
                                {task.assignedTo ? (
                                    <span className="person">
                                        <span className="mini-avatar">
                                            {task.assignedTo.username[0].toUpperCase()}
                                        </span>
                                        {task.assignedTo.username}
                                    </span>
                                ) : (
                                    'Unassigned'
                                )}
                            </Detail>
                        </>
                    ) : (
                        <Detail label='Category'>
                            {task.category ? (
                                <span className="person">
                                    <span
                                        className="dot"
                                        style={{background: task.category.color}}
                                    />
                                    {task.category.name}
                                </span>
                            ) : (
                                'No category'
                            )}
                        </Detail>
                    )}

                    <Detail label='Created'>
                        {task.createdBy?.username || 'Unknown'} · {shortDate(task.createdAt)}
                    </Detail>

                    {task.completedAt && (
                        <Detail label='Completed'>
                            {shortDate(task.completedAt)}
                            {task.completedBy && ` by ${task.completedBy.username}`}
                        </Detail>
                    )}
                </dl>
            </aside>
        </div>
    </div>
  )
}

export default TaskDetails