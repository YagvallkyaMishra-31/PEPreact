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

function StarRating({ value, onChange }) {
  const [hovered, setHovered] = useState(0)

  return (
    <div className="stars">
      {[1, 2, 3, 4, 5].map(n => (
        <button
          key={n}
          type="button"
          className={n <= (hovered || value) ? 'filled' : ''}
          onMouseEnter={() => setHovered(n)}
          onMouseLeave={() => setHovered(0)}
          onClick={() => onChange(n)}
          aria-label={`${n} star`}
        >
          ★
        </button>
      ))}
    </div>
  )
}

export default function Feedback() {
  const [form, setForm] = useState({
    name: '',
    course: '',
    rating: 0,
    teaching: '',
    content: '',
    recommend: '',
    comments: '',
  })
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  function validate() {
    const e = {}
    if (!form.name.trim()) e.name = 'Name is required.'
    if (!form.course || form.course === 'Select a course') e.course = 'Select a course.'
    if (!form.rating) e.rating = 'Please rate the course.'
    if (!form.teaching) e.teaching = 'Select a teaching quality.'
    if (!form.content) e.content = 'Select a content rating.'
    if (!form.recommend) e.recommend = 'Please answer this.'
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
    setForm({ name: '', course: '', rating: 0, teaching: '', content: '', recommend: '', comments: '' })
    setErrors({})
    setSubmitted(false)
  }

  return (
    <div className="page">
      <h2 className="page-title">Course Feedback</h2>
      <p className="page-sub">Your honest feedback helps us improve. Takes about 2 minutes.</p>

      <div className="card">
        {submitted && (
          <div className="success-box">
            Thank you! Your feedback has been recorded.
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label htmlFor="fb-name">Your Name</label>
            <input
              id="fb-name"
              type="text"
              name="name"
              placeholder="e.g. Arjun Mehta"
              value={form.name}
              onChange={handleChange}
              disabled={submitted}
            />
            {errors.name && <p className="error-text">{errors.name}</p>}
          </div>

          <div className="form-group">
            <label htmlFor="fb-course">Course</label>
            <select
              id="fb-course"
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
            <label>Overall Rating</label>
            <StarRating
              value={form.rating}
              onChange={n => {
                setForm(prev => ({ ...prev, rating: n }))
                if (errors.rating) setErrors(prev => ({ ...prev, rating: '' }))
              }}
            />
            {errors.rating && <p className="error-text">{errors.rating}</p>}
          </div>

          <div className="form-group">
            <label>Teaching Quality</label>
            <div className="radio-group">
              {['Excellent', 'Good', 'Average', 'Poor'].map(q => (
                <label key={q} className="radio-option">
                  <input
                    type="radio"
                    name="teaching"
                    value={q}
                    checked={form.teaching === q}
                    onChange={handleChange}
                    disabled={submitted}
                  />
                  {q}
                </label>
              ))}
            </div>
            {errors.teaching && <p className="error-text">{errors.teaching}</p>}
          </div>

          <div className="form-group">
            <label>Course Content</label>
            <div className="radio-group">
              {['Very Relevant', 'Somewhat Relevant', 'Needs Improvement', 'Outdated'].map(q => (
                <label key={q} className="radio-option">
                  <input
                    type="radio"
                    name="content"
                    value={q}
                    checked={form.content === q}
                    onChange={handleChange}
                    disabled={submitted}
                  />
                  {q}
                </label>
              ))}
            </div>
            {errors.content && <p className="error-text">{errors.content}</p>}
          </div>

          <div className="form-group">
            <label>Would you recommend this course to others?</label>
            <div className="radio-group">
              {['Yes', 'Maybe', 'No'].map(r => (
                <label key={r} className="radio-option">
                  <input
                    type="radio"
                    name="recommend"
                    value={r}
                    checked={form.recommend === r}
                    onChange={handleChange}
                    disabled={submitted}
                  />
                  {r}
                </label>
              ))}
            </div>
            {errors.recommend && <p className="error-text">{errors.recommend}</p>}
          </div>

          <div className="form-group">
            <label htmlFor="comments">Anything else you'd like to share? <span style={{ color: '#aaa', fontWeight: 400 }}>(optional)</span></label>
            <textarea
              id="comments"
              name="comments"
              placeholder="Suggestions, compliments, or areas for improvement..."
              value={form.comments}
              onChange={handleChange}
              disabled={submitted}
            />
          </div>

          <hr className="divider" />

          {!submitted
            ? <button type="submit" className="btn-submit">Submit Feedback</button>
            : <button type="button" className="btn-submit" onClick={handleReset} style={{ background: '#555' }}>
                Give Feedback for Another Course
              </button>
          }
        </form>
      </div>
    </div>
  )
}
