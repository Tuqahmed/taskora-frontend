import { NavLink } from "react-router";
import { LayoutDashboard, ListChecks, Columns3, Tag, LogOut, CalendarDays, Users, BarChart3 } from 'lucide-react'
import { useAuth } from "../context/AuthContext";
import { logout } from "../services/authService";
import { useWorkspace } from "../context/WorkspaceContext";

const links = [
    {to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard},
    {to: '/tasks', label: 'Tasks', icon: ListChecks},
    {to: '/board', label: 'Board', icon: Columns3},
    {to: '/calendar', label: 'Calendar', icon: CalendarDays},
    {to: '/categories', label: 'Categories', icon: Tag},
    {to: '/insights', label: 'Insights', icon: BarChart3}
]

function Sidebar(){
    const {logout} = useAuth()
    const {current} = useWorkspace()
    const items = current
        ? [...links, {to: '/members', label: 'Team', icon: Users}]
        : links

    return(
        <aside className="sidebar">
            <div className="sidebar-logo">
                <img src="/taskora.png" alt="Taskora logo" className="logo-img"/>
                <span className="logo-text">Taskora</span>
            </div>

            <nav className="sidebar-nav">
                {items.map(({to,label,icon:Icon}) => (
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