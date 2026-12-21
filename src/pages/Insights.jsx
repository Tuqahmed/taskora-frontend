import { useEffect, useState } from "react"
import { getTasks } from "../services/taskService"
import { useWorkspace } from "../context/WorkspaceContext"
import '../styles/insights.css'

const day = 86400000

function countBy(items, getKey) {
    const counts = {}
    for(const item of items){
        const key = getKey(item)
        counts[key] = (counts[key] || 0) + 1
    }
    return counts
}

function startOfWeek(date) {
    const oneDate = new Date(date)
    oneDate.setHours(0,0,0,0)
    const sinceSunday = (oneDate.getDay() + 6) % 7
    oneDate.setDate(oneDate.getDate() - sinceSunday)
    return oneDate
}

function completedPerWeek(tasks, weeks = 8){
    const thisWeek = startOfWeek(new Date())

    const buckets = Array.from({length:weeks}, (_,i)=>{
        const start = new Date(thisWeek)
        start.setDate(start.getDate() - 7 * (weeks - 1 - i))
        return {start, count: 0}
    })

    for(const task of tasks){
        if(!task.completedAt) continue

        const weeksAgo = Math.round((thisWeek - startOfWeek(task.completedAt)) / (7*day))

        if(weeksAgo >= 0 && weeksAgo < weeks){
            buckets[weeks - 1 - weeksAgo].count++
        }
    }
    return buckets
}

const radius = 54
const circumference = 2 * Math.PI * radius

const statuses = [
    {key: 'completed', label: 'Completed', color: 'var(--plum'},
    {key: 'in-progress', label: 'In progress', color: 'var(--rose'},
    {key: 'pending', label: 'Pending', color: 'var(--muted'}
]

const priorities = [
    {key: 'low', label: 'Low', color: 'var(--low'},
    {key: 'medium', label: 'Medium', color: 'var(--medium'},
    {key: 'high', label: 'High', color: 'var(--high'},
    {key: 'urgent', label: 'Urgent', color: 'var(--urgent'}
]

function StatusCart({tasks}) {
    const count = (key)=> tasks.filter((task)=> task.status === key).length
    const total = tasks.length
    const summary = statuses.map((status)=> `${count(status.key)} ${status.label.toLowerCase()}`).join(', ')
    let used = 0

    return(
        <div className="card chart-card">
            <h3>Status</h3>

            <div className="donut-wrap">
                <div className="donut" role="img" aria-label={`Tasks by status: ${summary}`}>
                    <svg viewBox="0 0 140 140">
                        <circle className="donut-bg" cx='70' cy='70' r={radius}/>

                        {statuses.map((status)=> {
                            const value = count(status.key)
                            if(!value) return null

                            const length = (value / total) * circumference
                            const start = used
                            used += length

                            return(
                                <circle
                                    key={status.key}
                                    cx='70'
                                    cy='70'
                                    r={radius}
                                    stroke={status.color}
                                    strokeDasharray={`${length} ${circumference - length}`}
                                    strokeDashoffset={-start}
                                />
                            )
                        })}
                    </svg>

                    <div className="donut-label">
                        <strong>{total}</strong>
                        <span>{total === 1 ? 'task' : 'tasks'}</span>
                    </div>
                </div>

                <ul className="legend">
                    {statuses.map((status)=>(
                        <li key={status.key}>
                            <i style={{background: status.color}}/>
                            {status.label}
                            <b>{count(status.key)}</b>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    )
}

function BarList({title, rows}) {
    const max = Math.max(1, ...rows.map((row)=> row.value))

    return(
        <div className="card chart-card">
            <h3>{title}</h3>

            <ul className="bar-list">
                {rows.map((row)=>(
                    <li key={row.label}>
                        <span className="bar-label" title={row.label}>
                            {row.label}
                        </span>
                        <span className="bar-track">
                            <span
                                className="bar-fill"
                                style={{
                                    width: `${(row.value / max) * 100}%`,
                                    background: row.color
                                }}
                            />
                        </span>
                        <span className="bar-value">{row.value}</span>
                    </li>
                ))}
            </ul>
        </div>
    )
}

function WeeklyChart({tasks}) {
    const weeks = completedPerWeek(tasks)
    const max = Math.max(1, ...weeks.map((week)=> week.count))
    const total = weeks.reduce((sum, week)=> sum + week.count, 0)

    return(
        <div className="card chart-card">
            <h3>Completed per week</h3>
            <p className="chart-sub">
                {total} completed in the last {weeks.length} weeks
            </p>

            <ul className="week-chart">
                {weeks.map((week, i)=>(
                    <li key={i}>
                        <span className="week-count">{week.count}</span>
                        <span className="week-bar-wrap">
                            <span
                                className={week.count ? 'week-bar' : 'week-bar empty'}
                                style={{height: `${(week.count / max) * 100}%`}}
                            />
                        </span>
                        <span className="week-label">
                            {week.start.toLocaleDateString('en-US', {
                                month: 'short',
                                day: 'numeric'
                            })}
                        </span>
                    </li>
                ))}
            </ul>
        </div>
    )
}

function Insights() {
    const {current} = useWorkspace()
    const workspaceId = current?._id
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
            setError(err.response?.data?.message || 'Could not load')
        }finally{
            setLoading(false)
        }
    }

    useEffect(()=>{
        load()
    },[workspaceId])

    const counts = countBy(tasks, (task)=> task.priority)
    const priorityRows = priorities.map((priority)=> ({
        label: priority.label,
        value: counts[priority.key] || 0,
        color: priority.color
    }))

    const groups = {}
    for(const task of tasks){
        const label = current ? task.assignedTo?.username || 'Unassigned' : task.category?.name || 'No category'
        const color = current ? 'var(--plum)' : task.category?.color || 'var(--muted)'

        if(!groups[label]) groups[label] = {label, color, value: 0}
        groups[label].value++
    }
    const groupRows = Object.values(groups).sort((a,b)=> b.value - a.value).slice(0, 8)

  return (
    <div>
        <div className="page-header">
            <h2>Insights</h2>
            <span className="muted">{current ? current.name : 'Personal'}</span>
        </div>

        {error && (
            <div className="form-error" role="alert">
                {error}
            </div>
        )}

        {loading ? (
            <p role="status">Loading...</p>
        ) : tasks.length === 0 ? (
            <div className="card empty-state">
                <h3>No data yet</h3>
                <p>Add a few tasks and your charts will show up here.</p>
            </div>
        ) : (
            <div className="insights-grid">
                <StatusCart tasks={tasks}/>
                <BarList title='By priority' rows={priorityRows}/>
                <BarList title={current ? 'Tasks by member' : 'Tasks by category'} rows={groupRows}/>
                <WeeklyChart tasks={tasks}/>
            </div>
        )}
    </div>
  )
}

export default Insights