import { useState } from 'react'
import './Contact.css'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('idle') // idle | sending | sent | error

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  // Netlify Forms receives this. The field names must match public/__forms.html,
  // which is what Netlify reads at deploy time to know the form exists.
  async function handleSubmit(e) {
    e.preventDefault()
    const body = new URLSearchParams(new FormData(e.target)).toString()
    setStatus('sending')
    try {
      const res = await fetch('/__forms.html', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body,
      })
      if (!res.ok) throw new Error(`Form submission failed: ${res.status}`)
      setStatus('sent')
      setForm({ name: '', email: '', message: '' })
    } catch (err) {
      console.error(err)
      setStatus('error')
    }
  }

  return (
    <>
      <section className="page-header">
        <div className="container">
          <h1>Contact Us</h1>
          <div className="divider" style={{ margin: '0.75rem auto 1rem' }} />
          <p>We&apos;d love to hear from you.</p>
        </div>
      </section>

      <section className="section">
        <div className="container contact-layout">

          {/* Info */}
          <div className="contact-info">
            <h2>Visit or Reach Out</h2>
            <div className="divider" style={{ margin: '0.75rem 0 1.5rem' }} />

            <div className="info-block">
              <h4>📍 Address</h4>
              <p>6610 Harwin Dr. #118, Houston, TX 77036</p>
            </div>

            <div className="info-block">
              <h4>📞 Phone</h4>
              <p><a href="tel:7133399632">(713) 339-9632</a></p>
            </div>

            <div className="info-block">
              <h4>✉️ Email</h4>
              <p><a href="mailto:info@b2bead.com">info@b2bead.com</a></p>
            </div>

            <div className="info-block">
              <h4>🌐 Website</h4>
              <p><a href="https://www.b2bead.com" target="_blank" rel="noreferrer">www.b2bead.com</a></p>
            </div>

            <div className="info-block">
              <h4>🕐 Hours</h4>
              <p>Mon – Fri: 10am – 5pm</p>
              <p>Sat: 11am – 5pm</p>
              <p>Sun: Closed</p>
            </div>
          </div>

          {/* Form */}
          <div className="contact-form-wrapper">
            <h2>Send a Message</h2>
            <div className="divider" style={{ margin: '0.75rem 0 1.5rem' }} />

            {status === 'sent' ? (
              <div className="success-msg" role="status">
                <p>✅ Thank you! We&apos;ll get back to you soon.</p>
              </div>
            ) : (
              <form className="contact-form" name="contact" onSubmit={handleSubmit}>
                <input type="hidden" name="form-name" value="contact" />
                <input type="hidden" name="subject" value="New message from b2bead.com" />
                {/* Spam trap: people never see this field, bots fill it in */}
                <p hidden>
                  <label>Leave this empty: <input name="bot-field" tabIndex={-1} autoComplete="off" /></label>
                </p>
                <div className="form-group">
                  <label htmlFor="name">Your Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Jane Smith"
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="jane@example.com"
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="message">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    rows={6}
                    placeholder="Tell us what you're looking for..."
                    required
                  />
                </div>
                {status === 'error' && (
                  <p className="error-msg" role="alert">
                    Sorry, your message didn&apos;t send. Please try again, call us
                    at <a href="tel:7133399632">(713) 339-9632</a>, or
                    email <a href="mailto:info@b2bead.com">info@b2bead.com</a>.
                  </p>
                )}
                <button type="submit" className="btn btn-primary submit-btn" disabled={status === 'sending'}>
                  {status === 'sending' ? 'Sending…' : 'Send Message'}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
