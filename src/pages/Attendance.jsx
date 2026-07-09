import { useState } from 'react'

const INITIAL_SUBJECTS = [
  { id: 1, name: 'Mathematics', status: null },
  { id: 2, name: 'Physics', status: null },
  { id: 3, name: 'English', status: null },
  { id: 4, name: 'Computer Science', status: null },
  { id: 5, name: 'Chemistry', status: null },
]

export default function Attendance() {
  const [studentName, setStudentName] = useState('')
  const [rollNo, setRollNo] = useState('')
  const [date, setDate] = useState(new Date().toISOString().split('T')[0])
  const [subjects, setSubjects] = useState(INITIAL_SUBJECTS)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  function mark(id, status) {
    if (submitted) return
    setSubjects(prev =>
      prev.map(s => s.id === id ? { ...s, status } : s)
    )
  }

  function validate() {
    const e = {}
    if (!studentName.trim()) e.studentName = 'Name is required.'
    if (!rollNo.trim()) e.rollNo = 'Roll number is required.'
    const unmarked = subjects.filter(s => s.status === null)
    if (unmarked.length) e.subjects = `Please mark attendance for: ${unmarked.map(s => s.name).join(', ')}.`
    return e
  }

  function handleSubmit(e) {
    e.preventDefault()
    const e2 = validate()
    if (Object.keys(e2).length) { setErrors(e2); return }
    setSubmitted(true)
  }

  function handleReset() {
    setStudentName('')
    setRollNo('')
    setDate(new Date().toISOString().split('T')[0])
    setSubjects(INITIAL_SUBJECTS)
    setErrors({})
    setSubmitted(false)
  }

  const presentCount = subjects.filter(s => s.status === 'present').length
  const absentCount = subjects.filter(s => s.status === 'absent').length

  return (
    <div className="page">
      <h2 className="page-title">Attendance</h2>
      <p className="page-sub">Mark your presence for each subject for today.</p>

      <div className="card">
        {submitted && (
          <div className="success-box">
            Attendance saved — {presentCount} present, {absentCount} absent.
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label htmlFor="att-name">Student Name</label>
            <input
              id="att-name"
              type="text"
              placeholder="e.g. Priya Nair"
              value={studentName}
              onChange={e => {
                setStudentName(e.target.value)
                if (errors.studentName) setErrors(p => ({ ...p, studentName: '' }))
              }}
              disabled={submitted}
            />
            {errors.studentName && <p className="error-text">{errors.studentName}</p>}
          </div>

          <div className="form-group">
            <label htmlFor="att-roll">Roll Number</label>
            <input
              id="att-roll"
              type="text"
              placeholder="e.g. CS2024-042"
              value={rollNo}
              onChange={e => {
                setRollNo(e.target.value)
                if (errors.rollNo) setErrors(p => ({ ...p, rollNo: '' }))
              }}
              disabled={submitted}
            />
            {errors.rollNo && <p className="error-text">{errors.rollNo}</p>}
          </div>

          <div className="form-group">
            <label htmlFor="att-date">Date</label>
            <input
              id="att-date"
              type="date"
              value={date}
              onChange={e => setDate(e.target.value)}
              disabled={submitted}
            />
          </div>

          <hr className="divider" />

          <label style={{ marginBottom: '10px', display: 'block' }}>Subjects</label>

          <ul className="attendance-list">
            {subjects.map(s => (
              <li key={s.id} className="attendance-item">
                <span className="subject-name">{s.name}</span>
                <div className="attendance-toggle">
                  <button
                    type="button"
                    className={`att-btn present ${s.status === 'present' ? 'selected' : ''}`}
                    onClick={() => mark(s.id, 'present')}
                  >
                    Present
                  </button>
                  <button
                    type="button"
                    className={`att-btn absent ${s.status === 'absent' ? 'selected' : ''}`}
                    onClick={() => mark(s.id, 'absent')}
                  >
                    Absent
                  </button>
                </div>
              </li>
            ))}
          </ul>

          {errors.subjects && <p className="error-text" style={{ marginTop: '10px' }}>{errors.subjects}</p>}

          {(presentCount > 0 || absentCount > 0) && (
            <div className="att-summary">
              ✓ {presentCount} present &nbsp;·&nbsp; ✗ {absentCount} absent &nbsp;·&nbsp; {subjects.length - presentCount - absentCount} pending
            </div>
          )}

          <hr className="divider" />

          {!submitted
            ? <button type="submit" className="btn-submit">Save Attendance</button>
            : <button type="button" className="btn-submit" onClick={handleReset} style={{ background: '#555' }}>
                Mark Attendance Again
              </button>
          }
        </form>
      </div>
    </div>
  )
}
