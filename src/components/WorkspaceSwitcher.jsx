import { useState } from "react";
import { Plus, Check, X } from "lucide-react";
import { useWorkspace } from "../context/WorkspaceContext";
import toast from "react-hot-toast";

function WorkspaceSwitcher() {
    const {workspaces, current, selectWorkspace, createWorkspace} = useWorkspace()
    const [creating, setCreating] = useState(false)
    const [name, setName] = useState('')
    const [error, setError] = useState('')

    async function handleCreate(event) {
        event.preventDefault()
        setError('')
        try{
            await createWorkspace(name)
            toast.success('Workspace created')
            setName('')
            setCreating(false)
        }catch(err){
            setError(err.response?.data?.message || 'could not create')
        }
    }

    function cancel(){
        setCreating(false)
        setName('')
        setError('')
    }

    if(creating){
        return(
            <form className="workspace-switcher" onSubmit={handleCreate}>
                <input
                    autoFocus
                    placeholder="Workspace name"
                    value={name}
                    onChange={(event)=> setName(event.target.value)}
                    required
                />
                <button className="workspace-btn" type="submit" aria-label="Create">
                    <Check size={16}/>
                </button>
                <button
                    className="workspace-btn ghost"
                    type="button"
                    aria-label="Cancel"
                    onClick={cancel}
                >
                    <X size={16}/>
                </button>
                {error && <span className="workspace-error">{error}</span>}
            </form>
        )
    }

  return (
    <div className="workspace-switcher">
        <select
            value={current?._id || ''}
            onChange={(event)=> selectWorkspace(event.target.value || null)}
        >
            <option value=''>Personal</option>
            {workspaces.map((workspace)=>(
                <option key={workspace._id} value={workspace._id}>{workspace.name}</option>
            ))}
        </select>
        <button
            className="workspace-btn"
            aria-label="New workspace"
            onClick={()=> setCreating(true)}
        >
            <Plus size={16}/>
        </button>
    </div>
  )
}

export default WorkspaceSwitcher