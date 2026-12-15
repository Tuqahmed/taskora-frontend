import { useAuth } from '../context/AuthContext'
import WorkspaceSwitcher from './WorkspaceSwitcher'

function Navbar() {
  const {user} = useAuth()

  return (
    <header className='navbar'>
      <div>
        <p className='navbar-date'>
          {new Date().toLocaleDateString('en-US', {
            weekday: 'long',
            month: 'long',
            day: 'numeric'
          })}
        </p>
        <h2>Hi, {user.username}</h2>
      </div>

      <div className='navbar-right'>
        <WorkspaceSwitcher/>
        <div className='avatar'>{user.username[0].toUpperCase()}</div>
      </div>
    </header>
  )
}

export default Navbar