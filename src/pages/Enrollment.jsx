import { useState } from 'react'

const COURSES = [
  'Select a course',
  'Introduction to Computer Science',
  'Data Structures & Algorithms',
  'Database Management Systems',
  'Operating Systems',
  'Web Development',
  'Machine Learning',
  'Computer Networks',
]

const SEMESTERS = ['Select semester', '1st', '2nd', '3rd', '4th', '5th', '6th', '7th', '8th']

export default function Enrollment() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    rollNo: '',
    semester: '',
    course: '',
    mode: '',
    reason: '',
  })
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  function validate() {
    const e = {}
    if (!form.name.trim()) e.name = 'Name is required.'
    if (!form.email.trim()) e.email = 'Email is required.'
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Enter a valid email.'
    if (!form.rollNo.trim()) e.rollNo = 'Roll number is required.'
    if (!form.semester || form.semester === 'Select semester') e.semester = 'Select your semester.'
    if (!form.course || form.course === 'Select a course') e.course = 'Select a course.'
    if (!form.mode) e.mode = 'Choose a mode of study.'
    return e
  }

  function handleChange(e) {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    const e2 = validate()
    if (Object.keys(e2).length) { setErrors(e2); return }
    setSubmitted(true)
  }

  function handleReset() {
    setForm({ name: '', email: '', rollNo: '', semester: '', course: '', mode: '', reason: '' })
    setErrors({})
    setSubmitted(false)
  }

  return (
    <div className="page">
      <h2 className="page-title">Course Enrollment</h2>
      <p className="page-sub">Fill in the details below to register for a course.</p>

      <div className="card">
        {submitted && (
          <div className="success-box">
            Enrollment submitted! We'll confirm via email shortly.
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label htmlFor="name">Full Name</label>
            <input
              id="name"
              type="text"
              name="name"
              placeholder="e.g. Riya Sharma"
              value={form.name}
              onChange={handleChange}
              disabled={submitted}
            />
            {errors.name && <p className="error-text">{errors.name}</p>}
          </div>

          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              id="email"
              type="email"
              name="email"
              placeholder="e.g. riya@college.edu"
              value={form.email}
              onChange={handleChange}
              disabled={submitted}
            />
            {errors.email && <p className="error-text">{errors.email}</p>}
          </div>

          <div className="form-group">
            <label htmlFor="rollNo">Roll Number</label>
            <input
              id="rollNo"
              type="text"
              name="rollNo"
              placeholder="e.g. CS2024-042"
              value={form.rollNo}
              onChange={handleChange}
              disabled={submitted}
            />
            {errors.rollNo && <p className="error-text">{errors.rollNo}</p>}
          </div>

          <div className="form-group">
            <label htmlFor="semester">Semester</label>
            <select
              id="semester"
              name="semester"
              value={form.semester}
              onChange={handleChange}
              disabled={submitted}
            >
              {SEMESTERS.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
            {errors.semester && <p className="error-text">{errors.semester}</p>}
          </div>

          <div className="form-group">
            <label htmlFor="course">Course</label>
            <select
              id="course"
              name="course"
              value={form.course}
              onChange={handleChange}
              disabled={submitted}
            >
              {COURSES.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
            {errors.course && <p className="error-text">{errors.course}</p>}
          </div>

          <div className="form-group">
            <label>Mode of Study</label>
            <div className="radio-group">
              {['In-person', 'Online', 'Hybrid'].map(m => (
                <label key={m} className="radio-option">
                  <input
                    type="radio"
                    name="mode"
                    value={m}
                    checked={form.mode === m}
                    onChange={handleChange}
                    disabled={submitted}
                  />
                  {m}
                </label>
              ))}
            </div>
            {errors.mode && <p className="error-text">{errors.mode}</p>}
          </div>

          <div className="form-group">
            <label htmlFor="reason">Why do you want this course? <span style={{ color: '#aaa', fontWeight: 400 }}>(optional)</span></label>
            <textarea
              id="reason"
              name="reason"
              placeholder="Briefly describe your interest or goal..."
              value={form.reason}
              onChange={handleChange}
              disabled={submitted}
            />
          </div>

          <hr className="divider" />

          {!submitted
            ? <button type="submit" className="btn-submit">Submit Enrollment</button>
            : <button type="button" className="btn-submit" onClick={handleReset} style={{ background: '#555' }}>
                Enroll in Another Course
              </button>
          }
        </form>
      </div>
    </div>
  )
}
