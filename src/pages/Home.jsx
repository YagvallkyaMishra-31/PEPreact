import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <div className="home">
      <h1>Student Portal</h1>
      <p>A simple place to manage your course enrollment, share feedback, and mark attendance. Pick a section to get started.</p>

      <div className="home-cards">
        <Link to="/enrollment" className="home-card">
          <div className="icon">📋</div>
          <h3>Enrollment</h3>
          <p>Register for a new course this semester</p>
        </Link>

        <Link to="/feedback" className="home-card">
          <div className="icon">💬</div>
          <h3>Feedback</h3>
          <p>Share your thoughts on a course or instructor</p>
        </Link>

        <Link to="/attendance" className="home-card">
          <div className="icon">✅</div>
          <h3>Attendance</h3>
          <p>Mark your presence for today's classes</p>
        </Link>
      </div>
    </div>
  )
}
