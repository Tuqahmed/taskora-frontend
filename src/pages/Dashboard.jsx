import { useAuth } from "../context/AuthContext"

function Dashboard({  }) {
  const {user, logout} = useAuth()
  return (
    <div style={{padding: 40}}>
      <div className="card">
        <h1>Hi, {user.username}!</h1>
        <button
          className="btn-primary"
          style={{width: 'auto', padding: '10px 24px', marginTop: 16}}
          onClick={logout}
        >
          Log out
        </button>
      </div>
    </div>
  )
}

export default Dashboard