import { useState } from "react"
import { UserPlus, Trash2, LogOut } from "lucide-react"
import { useAuth } from "../context/AuthContext"
import { useWorkspace } from "../context/WorkspaceContext"
import { addMember, removeMember } from "../services/workspaceService"
import '../styles/members.css'

function Members() {
    const {user} = useAuth()
    const {current, isOwner, refresh, selectWorkspace} = useWorkspace()
    const [email, setEmail] = useState('')
    const [inviting, setInviting] = useState(false)
    const [error, setError] = useState('')
    const [notice, setNotice] = useState('')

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
        setNotice('')
        setInviting(true)
        try{
            await addMember(current._id, email)
            await refresh()
            setNotice(`${email} was added to the workspace`)
            setEmail('')
        }catch(err){
            setError(err.response?.data?.message || 'could not add member')
        }finally{
            setInviting(false)
        }
    }

    async function handleRemove(member) {
        if(!window.confirm(`Remove ${member.user.username} from ${current.name}?`)) return
        setError('')
        setNotice('')
        try{
            await removeMember(current._id, member.user._id)
            await refresh()
        }catch(err){
            setError(err.response?.data?.message || 'could not remove member')
        }
    }

    async function handleLeave() {
        if(!window.confirm(`Leave ${current.name}?`)) return
        try{
            await removeMember(current._id, user._id)
            selectWorkspace(null)
            await refresh()
        }catch(err){
            setError(err.response?.data?.message || 'could not leave member')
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
        {notice && <div className="form-notice">{notice}</div>}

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
                                title="Remove"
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
    </div>
  )
}

export default Members