import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Enrollment from './pages/Enrollment'
import Feedback from './pages/Feedback'
import Attendance from './pages/Attendance'

export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/enrollment" element={<Enrollment />} />
        <Route path="/feedback" element={<Feedback />} />
        <Route path="/attendance" element={<Attendance />} />
      </Routes>
    </>
  )
}
