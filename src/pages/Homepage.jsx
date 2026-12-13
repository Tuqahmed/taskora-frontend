import { Link } from "react-router"
import '../styles/auth.css'

function Homepage() {
  return (
    <div className="auth-page">
      <div className="card auth-card" style={{ textAlign: 'center'}}>
        <h1>Taskora</h1>
        <p className="auth-subtitle">Plan it. Prioritize it. Get it done.</p>
        <Link to='/sign-up'>
          <button className="btn-primary" style={{ marginBottom: 12}}>
            Get started
          </button>
        </Link>
        <p className="auth-switch">
          Already a member? <Link to='/sign-in'>Log in</Link>
        </p>
      </div>
    </div>
  )
}

export default Homepage