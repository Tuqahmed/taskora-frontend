import { useEffect, useState } from "react"
import { Link } from "react-router"
import { Plus, Search } from "lucide-react"
import { getTasks, updateTask, deleteTask } from "../services/taskService"
import { getCategories } from "../services/categoryService"
import TaskList from "../components/TaskList"
import ViewToggle from "../components/ViewToggle"
import { useWorkspace } from "../context/WorkspaceContext"
import '../styles/kanban.css'
import '../styles/tasks.css'
import toast from "react-hot-toast"
import { TaskListSkeleton } from "../components/Skeletons"
import Pagination from "../components/Pagination"

const page_size = 10

function Tasks() {
    const [tasks, setTasks] = useState([])
    const [categories, setCategories] = useState([])
    const [search, setSearch] = useState('')
    const [filters, setFilters] = useState({
        status: '',
        priority: '',
        category: '',
        assignedTo: ''
    })
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')
    const [page, setPage] = useState(1)

    const {current} = useWorkspace()
    const workspaceId = current?._id

    useEffect(() => {
        setFilters((filter)=> ({...filter, category:'', assignedTo: ''}))
    },[workspaceId])

    async function fetchTasks() {
        try{
            const params = {}
            if(search.trim()) params.search = search.trim()
            if(filters.status) params.status = filters.status
            if(filters.priority) params.priority = filters.priority
            if(filters.category) params.category = filters.category
            if(workspaceId) params.workspace = workspaceId
            if(workspaceId && filters.assignedTo) params.assignedTo = filters.assignedTo

            const data = await getTasks(params)

            setTasks(data)
            setError('')
        }catch(err){
            setError(err.response?.data?.message || 'could not load')
        }finally{
            setLoading(false)
        }
    }

    useEffect(()=>{
        const timer = setTimeout(()=>{
            fetchTasks()
        }, 300)
        return()=> clearTimeout(timer)
    },[search, filters, workspaceId])

    function handleFilterChange(event){
        setFilters({ ...filters, [event.target.name]: event.target.value });
    }

    async function handleStatusChange(id, status){
        try{
            const updated = await updateTask(id, {status})
            setTasks(tasks.map((task)=> (task._id === id ? updated : task)));
            toast.success('Status updated')
        } catch(err){
            toast.error(err.response?.data?.message || 'could not update')
        }
    }

    async function handleDelete(id) {
        if(!window.confirm("Delete this task?")) return
        try{
            await deleteTask(id)
            setTasks(tasks.filter((task)=>task._id !== id))
            toast.success('Task deleted')
        }catch(err){
            toast.error(err.response?.data?.message || 'could not delete')
        }
    }

    useEffect(()=>{
        setPage(1)
    },[search, filters, workspaceId])

    const totalPages = Math.max(1, Math.ceil(tasks.length / page_size))
    const currentPage = Math.min(page, totalPages)
    const visibleTasks = tasks.slice(
        (currentPage - 1) * page_size,
        currentPage * page_size
    )

    function changePage(newPage){
        setPage(newPage)
        window.scrollTo({top: 0, behavior: 'smooth'})
    }

  return (
    <div>
        <div className="page-header">
            <div className="header-left">
                <h2>Your tasks</h2>
                <ViewToggle/>
            </div>
            <Link to='/tasks/new' className="btn-add">
                <Plus size={18}/> Add task
            </Link>
        </div>

        <div className="toolbar">
            <div className="search-box">
                <Search size={18}/>
                <input
                    placeholder="Search tasks..."
                    value={search}
                    onChange={(event)=>setSearch(event.target.value)}
                />
            </div>

            <select name="status" value={filters.status} onChange={handleFilterChange}>
                <option value=''>All statuses</option>
                <option value='pending'>Pending</option>
                <option value='in-progress'>In progress</option>
                <option value='completed'>Completed</option>
            </select>

            <select name="priority" value={filters.priority} onChange={handleFilterChange}>
                <option value=''>All priorities</option>
                <option value='low'>Low</option>
                <option value='medium'>Medium</option>
                <option value='high'>High</option>
                <option value='urgent'>Urgent</option>
            </select>

            {!current && (
                <select name="category" value={filters.category} onChange={handleFilterChange}>
                    <option value=''>All categories</option>
                    {categories.map((category) => (
                        <option key={category._id} value={category._id}>{category.name}</option>
                    ))}
                </select>
            )}

            {current && (
                <select
                    name="assignedTo"
                    value={filters.assignedTo}
                    onChange={handleFilterChange}
                >
                    <option value=''>Everyone's tasks</option>
                    <option value='me'>Assigned to me</option>
                </select>
            )}
        </div>

        {loading ? (
            <TaskListSkeleton/>
        ) : (
            <>
                <TaskList tasks={visibleTasks} onStatusChange={handleStatusChange} onDelete={handleDelete}/>
                <Pagination
                    page={currentPage}
                    totalPages={totalPages}
                    totalItems={tasks.length}
                    pageSize={page_size}
                    onPageChange={changePage}
                />
            </>
        )}
    </div>
  )
}

export default Tasks