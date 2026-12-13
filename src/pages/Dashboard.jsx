import { useAuth } from "../context/AuthContext"

function Dashboard({  }) {
  const {user, logout} = useAuth()
  return (
    <div style={{padding: 40}}>
      <div className="card">
        <h3>Dashboard coming soon</h3>
      </div>
    </div>
  )
}

export default Dashboard