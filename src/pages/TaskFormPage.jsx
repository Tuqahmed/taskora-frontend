import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router"
import { createTask, getTask, updateTask } from "../services/taskService"
import { getCategories } from "../services/categoryService"
import TaskForm from "../components/TaskForm"
import { useWorkspace } from "../context/WorkspaceContext"
import toast from "react-hot-toast"

const empty_form = {
    title: '',
    description: '',
    priority: 'medium',
    status: 'pending',
    dueDate: '',
    category: '',
    assignedTo: ''
}

function TaskFormPage() {
    const {taskId} = useParams()
    console.log(useParams())
    const navigate = useNavigate()
    const {current, workspaces} = useWorkspace()
    const [taskWorkspaceId, setTaskWorkspaceId] = useState(current?._id || null)
    const taskWorkspace = workspaces.find((workspace)=> workspace._id === taskWorkspaceId)
    const [teamTask, setTeamTask] = useState(Boolean(current))
    const isEdit = Boolean(taskId)
    const [categories, setCategories] = useState([])
    const [initialValues, setInitialValues] = useState(isEdit ? null : empty_form)
    const [error, setError] = useState('')

    async function load() {
        try{
            setCategories(await getCategories())

            if(isEdit){
                const task = await getTask(taskId)
                setInitialValues({
                    title: task.title,
                    description: task.description,
                    priority: task.priority,
                    status: task.status,
                    dueDate: task.dueDate ? task.dueDate.slice(0,10) : '',
                    category: task.category?._id || '',
                    assignedTo: task.assignedTo?._id || ''
                })
                setTaskWorkspaceId(task.workspace || null)
            }
        } catch(err){
            setError(err.response?.data?.message || 'could not load')
        }
    }

    useEffect(()=>{
        load()
    }, [taskId, isEdit])

    async function handleSubmit(data){
        if(isEdit){
            await updateTask(taskId, data)
            toast.success('Task updated')
            navigate(`/tasks/${taskId}`)
        } else{
            await createTask({...data, workspace: current?._id})
            toast.success('Task created')
            navigate('/tasks')
        }
    }

    if(error) return <div className="form-error">{error}</div>
    if(!initialValues) return <p>Loading...</p>

  return (
    <div>
        <div className="page-header">
            <h2>{isEdit ? 'Edit task' : 'New task'}</h2>
        </div>
        <TaskForm
            initialValues={initialValues}
            categories={categories}
            members={taskWorkspace?.members || []}
            showCategory={!taskWorkspaceId}
            showAssignee={Boolean(taskWorkspace)}
            onSubmit={handleSubmit}
            onCancel={()=>navigate(-1)}
            submitLabel={isEdit ? 'save changes' : 'Create task'}
        />
    </div>
  )
}

export default TaskFormPage