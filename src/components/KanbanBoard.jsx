import { useState } from "react";
import { Link } from "react-router";
import { Pencil } from "lucide-react";
import PriorityBadge from "./PriorityBadge";

const columns = [
    {status: 'pending', label: 'Pending'},
    {status: 'in-progress', label: 'In progress'},
    {status: 'completed', label: 'Completed'}
]

function KanbanBoard({tasks, onStatusChange}) {
    const [dragOver, setDragOver] = useState(null)

    function handleDragStart(event, id){
        event.dataTransfer.setData('text/plain', id)
    }

    function handleDragOver(event, status){
        event.preventDefault()
        setDragOver(null)
    }

    function handleDragLeave(event){
        if(!event.currentTarget.contains(event.relatedTarget)){
            setDragOver(null)
        }
    }

    function handleDrop(event, status){
        event.preventDefault()
        setDragOver(null)
        const id = event.dataTransfer.getData('text/plain')
        const task = tasks.find((oneTask) => oneTask._id === id)
        if(task && task.status !== status){
            onStatusChange(id, status)
        }
    }

  return (
    <div className="board">
        {columns.map((col)=>{
            const columnTasks = tasks.filter((task)=> task.status === col.status)

            return(
                <div
                    key={col.status}
                    className={dragOver === col.status ? 'board-column drag-over' : 'board-column'}
                    onDragOver={(event)=> handleDragOver(event, col.status)}
                    onDragLeave={handleDragLeave}
                    onDrop={(event)=> handleDrop(event, col.status)}
                >
                    <div className="board-column-header">
                        <h3>{col.label}</h3>
                        <span className="count-pill">{columnTasks.length}</span>
                    </div>

                    <div className="board-cards">
                        {columnTasks.length === 0 && (
                            <p className="board-empty">Drop tasks here</p>
                        )}

                        {columnTasks.map((task)=>(
                            <div
                                key={task._id}
                                className="board-card"
                                draggable
                                onDragStart={(event)=> handleDragStart(event, task._id)}
                            >
                                <div className="board-card-top">
                                    <PriorityBadge priority={task.priority}/>
                                    <Link
                                        to={`/tasks/${task._id}/edit`}
                                        className="icon-btn"
                                        aria-label="Edit"
                                    >
                                        <Pencil size={14}/>
                                    </Link>
                                </div>

                                <p className="board-card-title">
                                    <Link to={`/tasks/${task._id}`} className="title-link">
                                        {task.title}
                                    </Link>
                                </p>

                                <div className="board-card-footer">
                                    {task.workspace ? (
                                        task.assignedTo ? (
                                            <span className="board-category">
                                                <span className="mini-avatar">
                                                    {task.assignedTo.username[0].toUpperCase()}
                                                </span>
                                                {task.assignedTo.username}
                                            </span>
                                        ) : (
                                            <span>Unassigned</span>
                                        )
                                    ) : task.category ? (
                                        <span className="board-category">
                                            <span
                                                className="dot"
                                                style={{background: task.category.color}}
                                            />
                                            {task.category.name}
                                        </span>
                                    ) : (
                                        <span/>
                                    )}
                                    {task.dueDate && (
                                        <span className="board-date">
                                            {new Date(task.dueDate).toLocaleDateString('en-US', {
                                                month: 'short',
                                                day: 'numeric'
                                            })}
                                        </span>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )
        })}
    </div>
  )
}

export default KanbanBoard