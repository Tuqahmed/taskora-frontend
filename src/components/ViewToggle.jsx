import { NavLink } from "react-router";
import { List, Columns3, CalendarDays } from "lucide-react";

function ViewToggle() {
  return (
    <div className="view-toggle">
        <NavLink
            to='/tasks'
            className={({isActive})=>(isActive ? 'view-tab active' : 'view-tab')}
        >
            <List size={16}/> List
        </NavLink>
        <NavLink
            to='/board'
            className={({isActive})=>(isActive ? 'view-tab active' : 'view-tab')}
        >
            <Columns3 size={16}/> Board
        </NavLink>
        <NavLink
            to='/calendar'
            className={({isActive})=>(isActive ? 'view-tab active' : 'view-tab')}
        >
            <CalendarDays size={16}/> Calendar
        </NavLink>
    </div>
  )
}

export default ViewToggle