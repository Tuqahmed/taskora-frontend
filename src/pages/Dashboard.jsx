import { useEffect, useState } from "react"
import { getTaskStats } from "../services/taskService"
import PriorityBadge from "../components/PriorityBadge"
import { useWorkspace } from "../context/WorkspaceContext"
import '../styles/dashboard.css'
import { DashboardSkeleton } from "../components/Skeletons"

const radius = 54
const circumference = 2 * Math.PI * radius

function Dashboard({  }) {
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [ringReady, setRingReady] = useState(false)

  const {current} = useWorkspace()
  const workspaceId = current?._id

  async function loadStats() {
    setRingReady(false)
    setLoading(true)
    try{
      const data = await getTaskStats(workspaceId)
      setStats(data)
      setError('')
    } catch(err){
            setError(err.response?.data?.message || 'Could not load')
    } finally{
      setLoading(false)
    }
  }

  useEffect(() => {
    loadStats()
  }, [workspaceId])
  useEffect(() => {
    if(!stats) return
    const frame = requestAnimationFrame(()=> setRingReady(true))
    return ()=> cancelAnimationFrame(frame)
  }, [stats])

  if(loading) return <DashboardSkeleton/>
  if(error) return <div className="form-error">{error}</div>

  const target = circumference - (stats.completionRate / 100) * circumference
  const offset = ringReady ? target : circumference

  return (
    <div className="dashboard">
      <div className="stat-grid">
        <div className="stat-card stat-main">
          <p>Total tasks</p>
          <h2>{stats.total}</h2>
        </div>
        <div className="stat-card">
          <p>In progress</p>
          <h2>{stats.inProgress}</h2>
        </div>
        <div className="stat-card">
          <p>Pending</p>
          <h2>{stats.pending}</h2>
        </div>
        <div className="stat-card">
          <p>Completed</p>
          <h2>{stats.completed}</h2>
        </div>
      </div>

      <div className="dashboard-row">
        <div className="card progress-card">
          <h3>Productivity</h3>
          <div className="ring" role="img">
            <svg viewBox="0 0 140 140">
              <circle
                className="ring-bg"
                cx="70"
                cy="70"
                r={radius}
              />
              <circle
                className="ring-fill"
                cx="70"
                cy="70"
                r={radius}
                strokeDasharray={circumference}
                strokeDashoffset={offset}
              />
            </svg>
            <div className="ring-label">
              <strong>{stats.completionRate}%</strong>
              <span>Completed</span>
            </div>
          </div>
          <p className="overdue-note">
            {stats.overdue === 0 ? (
               'Nothing overdue. Nice!'
            ) : (
              <>
                <strong>{stats.overdue}</strong> overdue{" "}
                {stats.overdue === 1 ? 'task' : 'tasks'}
              </>
            )}
          </p>
        </div>

        <div className="card upcoming-card">
          <h3>Upcoming deadlines</h3>
          {stats.upcoming.length === 0 ? (
            <p className="empty-text">No deadlines in the next 7 days.</p>
          ) : (
            <ul className="upcoming-list">
              {stats.upcoming.map((task) => (
                <li key={task._id}>
                  <div>
                    <p className="upcoming-title">{task.title}</p>
                    <p className="upcoming-meta">
                      {task.category && (
                        <>
                          <span
                            className="dot"
                            style={{background: task.category.color}}
                          />
                          {task.category.name} ·{' '}
                        </>
                      )}
                      {new Date(task.dueDate).toLocaleDateString('en-US', {
                        month:'short',
                        day: 'numeric'
                      })}
                    </p>
                  </div>
                  <PriorityBadge priority={task.priority} />
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  )
}

export default Dashboard