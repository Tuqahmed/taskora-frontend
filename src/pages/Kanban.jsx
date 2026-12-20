import { useEffect, useState } from "react"
import { Link } from "react-router"
import { Plus } from "lucide-react"
import { getTasks, updateTask } from "../services/taskService"
import KanbanBoard from "../components/KanbanBoard"
import ViewToggle from "../components/ViewToggle"
import { useWorkspace } from "../context/WorkspaceContext"
import '../styles/kanban.css'
import toast from "react-hot-toast"
import { BoardSkeleton } from "../components/Skeletons"

function Kanban() {
    const [tasks, setTasks] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    const {current} = useWorkspace()
    const workspaceId = current?._id

    async function loadTasks() {
        setLoading(true)
        try{
            setTasks(await getTasks({workspace: workspaceId}))
            setError('')
        }catch(err){
            setError(err.response?.data?.message || 'Could not load')
        }finally{
            setLoading(false)
        }
    }

    useEffect(()=>{
        loadTasks()
    },[workspaceId])

    async function handleStatusChange(id, status){
        const previous = tasks
        setTasks(tasks.map((task)=>(task._id === id ? { ...task, status} : task)))
        try{
            await updateTask(id, {status})
            setError('')
            toast.success('Task moved')
        } catch(err){
            setTasks(previous)
            toast.error(err.response?.data?.message || 'could not move task')
        }
    }

  return (
    <div>
        <div className="page-header">
            <div className="header-left">
                <h2>Board</h2>
                <ViewToggle/>
            </div>
            <Link to='/tasks/new' className="btn-add">
                <Plus size={18}/> Add task
            </Link>
        </div>

        {error && <div className="form-error">{error}</div>}

        {loading ? (
            <BoardSkeleton/>
        ) : (
            <KanbanBoard tasks={tasks} onStatusChange={handleStatusChange}/>
        )}
    </div>
  )
}

export default Kanban