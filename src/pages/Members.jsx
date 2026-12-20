import { useState, useEffect } from "react"
import { UserPlus, Trash2, LogOut } from "lucide-react"
import { useAuth } from "../context/AuthContext"
import { useWorkspace } from "../context/WorkspaceContext"
import { addMember, removeMember, updateWorkspace, deleteWorkspace } from "../services/workspaceService"
import '../styles/members.css'
import toast from "react-hot-toast"

function Members() {
    const {user} = useAuth()
    const {current, isOwner, refresh, selectWorkspace} = useWorkspace()
    const [email, setEmail] = useState('')
    const [inviting, setInviting] = useState(false)
    const [error, setError] = useState('')
    const [name, setName] = useState('')

    useEffect(()=>{
        setName(current?.name || '')
    },[current?._id])

    if(!current){
        return(
            <div className="card empty-state">
                <h3>No wokspace selected</h3>
                <p>Pick a workspace from the dropdown at the top to manage its members.</p>
            </div>
        )
    }

    async function handleInvite(event) {
        event.preventDefault()
        setError('')
        setInviting(true)
        try{
            await addMember(current._id, email)
            await refresh()
            toast.success(`${email} was added to the workspace`)
            setEmail('')
        }catch(err){
            toast.error(err.response?.data?.message || 'could not add member')
        }finally{
            setInviting(false)
        }
    }

    async function handleRemove(member) {
        if(!window.confirm(`Remove ${member.user.username} from ${current.name}?`)) return
        setError('')
        try{
            await removeMember(current._id, member.user._id)
            await refresh()
            toast.success('Member removed')
        }catch(err){
            toast.error(err.response?.data?.message || 'could not remove member')
        }
    }

    async function handleLeave() {
        if(!window.confirm(`Leave ${current.name}?`)) return
        try{
            await removeMember(current._id, user._id)
            selectWorkspace(null)
            await refresh()
            toast.success('You left the workspace')
        }catch(err){
            toast.error(err.response?.data?.message || 'could not leave member')
        }
    }

    async function handleRename(event) {
        event.preventDefault()
        setError('')
        try{
            await updateWorkspace(current._id, name)
            await refresh()
            toast.success('Workspace renamed')
        }catch(err){
            toast.error(err.response?.data?.message || 'could not rename')
        }
    }

    async function handleDelete() {
        if(!window.confirm(`Delete ${current.name}?`)) return
        try{
            await deleteWorkspace(current._id)
            selectWorkspace(null)
            await refresh()
            toast.success('Workspace deleted')
        }catch(err){
            toast.error(err.response?.data?.message || 'could not delete workspace')
        }
    }

  return (
    <div>
        <div className="page-header">
            <h2>{current.name}</h2>
            <span className="muted">
                {current.members.length}{' '}
                {current.members.length === 1 ? 'member' : 'members'}
            </span>
        </div>

        {error && <div className="form-error">{error}</div>}

        {isOwner && (
            <form className="card invite-form" onSubmit={handleInvite}>
                <div className="form-group">
                    <label htmlFor="email">Invite by email</label>
                    <input
                        id="email"
                        type="email"
                        placeholder="teammate@example.com"
                        value={email}
                        onChange={(event)=> setEmail(event.target.value)}
                        required
                    />
                </div>
                <button className="btn-primary" type="submit" disabled={inviting}>
                    <UserPlus size={16}/> {inviting ? 'Adding...' : 'Add member'}
                </button>
            </form>
        )}

        <div className="card member-list">
            {current.members.map((member)=> {
                const isSelf = member.user._id === user._id

                return(
                    <div className="member-row" key={member.user._id}>
                        <span className="mini-avatar big">
                            {member.user.username[0].toUpperCase()}
                        </span>

                        <div className="member-info">
                            <p className="member-name">
                                {member.user.username}
                                {isSelf && <span className="muted"> (you)</span>}
                            </p>
                            <p className="member-email">{member.user.email}</p>
                        </div>

                        <span className={member.role === 'owner' ? 'role-pill owner' : 'role-pill'}>
                            {member.role}
                        </span>

                        {isOwner && member.role !== 'owner' && (
                            <button
                                className="icon-btn danger"
                                aria-label="Remove"
                                onClick={()=> handleRemove(member)}
                            >
                                <Trash2 size={16}/>
                            </button>
                        )}

                        {!isOwner && isSelf && (
                            <button className="btn-secondary leave-btn" onClick={handleLeave}>
                                <LogOut size={16}/> Leave
                            </button>
                        )}
                    </div>
                )
            })}
        </div>

        {isOwner && (
            <div className="card settings-card">
                <h3>Workspace settings</h3>

                <form className="rename-form" onSubmit={handleRename}>
                    <div className="form-group">
                        <label htmlFor="ws-name">Name</label>
                        <input
                            id="ws-name"
                            value={name}
                            onChange={(event)=> setName(event.target.value)}
                            required
                        />
                    </div>
                    <button className="btn-primary" type="submit">Rename</button>
                </form>

                <div className="danger-zone">
                    <div>
                        <p className="member-name">Delete workspace</p>
                        <p className="member-email">Removes the workspace and all its tasks for everyone.</p>
                    </div>
                    <button className="btn-danger" onClick={handleDelete}>
                        <Trash2 size={16}/> Delete
                    </button>
                </div>
            </div>
        )}
    </div>
  )
}

export default Members