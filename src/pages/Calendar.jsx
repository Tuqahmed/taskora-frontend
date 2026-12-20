import { useEffect, useState } from "react";
import { Link } from "react-router";
import { ChevronLeft, ChevronRight, Plus } from "lucide-react";
import { getTasks } from "../services/taskService";
import { useWorkspace } from "../context/WorkspaceContext";
import ViewToggle from "../components/ViewToggle";
import '../styles/calendar.css'
import { CalendarSkeleton } from "../components/Skeletons";

const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const pad = (n)=> String(n).padStart(2, '0')
const toKey = (year, month, day)=> `${year}-${pad(month + 1)}-${pad(day)}`

function Calendar() {
    const {current} = useWorkspace()
    const workspaceId = current?._id

    const today = new Date()
    const todayKey = toKey(today.getFullYear(), today.getMonth(), today.getDate())

    const [view, setView] = useState({
        year: today.getFullYear(),
        month: today.getMonth()
    })
    const [tasks, setTasks] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    async function load() {
        setLoading(true)
        try{
            const result = await getTasks({workspace: workspaceId})
            setTasks(result)
            setError('')
        }catch(err){
            setError(err.response?.data?.message || 'could not load')
        }finally{
            setLoading(false)
        }
    }

    useEffect(()=>{
        load()
    },[workspaceId])

    function changeMonth(m){
        const date = new Date(view.year, view.month + m, 1)
        setView({year: date.getFullYear(), month: date.getMonth()})
    }

    function goToday(){
        setView({year: today.getFullYear(), month: today.getMonth()})
    }

    function tasksForDay(dateKey){
        return tasks.filter((task)=> task.dueDate && task.dueDate.slice(0, 10) === dateKey)
    }

    const firstWeekday = new Date(view.year, view.month, 1).getDay()
    const daysInMonth = new Date(view.year, view.month + 1, 0).getDate()
    const cells = []
    for(let i=0; i<firstWeekday; i++) cells.push(null)
    for(let d=1; d<=daysInMonth; d++) cells.push(d)

    const title = new Date(view.year, view.month, 1).toLocaleDateString('en-US',{
        month: 'long',
        year: 'numeric'
    })

  return (
    <div>
        <div className="page-header">
            <div className="header-left">
                <h2>Calendar</h2>
                <ViewToggle/>
            </div>
            <Link to='/tasks/new' className="btn-add">
                <Plus size={18}/> Add task
            </Link>
        </div>

        {error && <div className="form-error">{error}</div>}

        <div className="cal-toolbar">
            <button
                className="cal-nav-btn"
                aria-label="Previous month"
                onClick={()=>changeMonth(-1)}
            >
                <ChevronLeft size={18}/>
            </button>
            <h3 className="cal-title">{title}</h3>
            <button
                className="cal-nav-btn"
                aria-label="Next month"
                onClick={()=>changeMonth(1)}
            >
                <ChevronRight size={18}/>
            </button>
            <button className="cal-today-btn" onClick={goToday}>
                Today
            </button>
        </div>

        {loading ? (
            <CalendarSkeleton/>
        ) : (
            <div className="cal-grid">
                {weekdays.map((day)=> (
                    <div className="cal-weekday" key={day}>
                        {day}
                    </div>
                ))}

                {cells.map((day, index)=>{
                    if(day === null){
                        return <div className="cal-cell empty" key={`blank-${index}`}/>
                    }

                    const cellDate = toKey(view.year, view.month, day)
                    const dayTasks = tasksForDay(cellDate) || []

                    return(
                        <div
                            className={cellDate === todayKey ? 'cal-cell today' : 'cal-cell'}
                            key={cellDate}
                        >
                            <span className="cal-day">{day}</span>

                            {dayTasks.map((task)=>(
                                <Link
                                    key={task._id}
                                    to={`/tasks/${task._id}/edit`}
                                    title={task.title}
                                    className={`cal-chip chip-${task.priority}${task.status === 'completed' ? ' done' : ''}`}
                                >
                                    {task.title}
                                </Link>
                            ))}
                        </div>
                    )
                })}
            </div>
        )}
    </div>
  )
}

export default Calendar