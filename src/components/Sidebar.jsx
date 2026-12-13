import { NavLink } from "react-router";
import { LayoutDashboard, ListChecks, Columns3, Tag, LogOut } from 'lucide-react'
import { useAuth } from "../context/AuthContext";
import { logout } from "../services/authService";

const links = [
    {to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard},
    {to: '/tasks', label: 'Tasks', icon: ListChecks},
    {to: '/board', label: 'Board', icon: Columns3},
    {to: '/categories', label: 'Categories', icon: Tag}
]

function Sidebar(){
    const {logout} = useAuth()

    return(
        <aside className="sidebar">
            <div className="sidebar-logo">
                <span className="logo-mark">T</span>
                <span className="logo-text">Taskora</span>
            </div>

            <nav className="sidebar-nav">
                {links.map(({to,label,icon:Icon}) => (
                    <NavLink
                        key={to}
                        to={to}
                        className={({isActive}) =>
                            isActive ? 'nav-link active' : 'nav-link'
                        }
                    >
                        <Icon size={20}/>
                        <span>{label}</span>
                    </NavLink>
                ))}
            </nav>

            <button className="nav-link logout-btn" onClick={logout}>
                <LogOut size={20}/>
                <span>Log out</span>
            </button>
        </aside>
    )
}

export default Sidebar