import { useAuth } from '../context/AuthContext'
import WorkspaceSwitcher from './WorkspaceSwitcher'
import { Moon, Sun } from 'lucide-react'
import useTheme from '../services/useTheme'

function Navbar() {
  const {user} = useAuth()
  const {theme, toggleTheme} = useTheme()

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
        <button
          className='theme-btn'
          onClick={toggleTheme}
          aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          {theme === 'dark' ? <Sun size={18}/> : <Moon size={18}/>}
        </button>
        <WorkspaceSwitcher/>
        <div className='avatar'>{user.username[0].toUpperCase()}</div>
      </div>
    </header>
  )
}

export default Navbar