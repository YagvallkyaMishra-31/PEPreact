import { NavLink } from 'react-router-dom'

export default function Navbar() {
  return (
    <nav>
      <span className="brand">Student Portal</span>
      <NavLink to="/" end className={({ isActive }) => isActive ? 'active' : ''}>
        Home
      </NavLink>
      <NavLink to="/enrollment" className={({ isActive }) => isActive ? 'active' : ''}>
        Enrollment
      </NavLink>
      <NavLink to="/feedback" className={({ isActive }) => isActive ? 'active' : ''}>
        Feedback
      </NavLink>
      <NavLink to="/attendance" className={({ isActive }) => isActive ? 'active' : ''}>
        Attendance
      </NavLink>
    </nav>
  )
}
