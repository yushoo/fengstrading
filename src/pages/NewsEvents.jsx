import { useState, useEffect } from 'react'
import { fetchAllSheetData } from '../utils/sheetsData'
import './NewsEvents.css'

// "2026-03-18" on its own is read as midnight UTC, which is the day before in US
// time zones, so build sheet dates as local dates instead.
function parseDate(dateStr) {
  const iso = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(dateStr?.trim() ?? '')
  return iso ? new Date(+iso[1], +iso[2] - 1, +iso[3]) : new Date(dateStr)
}

function formatDate(dateStr) {
  if (!dateStr) return ''
  const d = parseDate(dateStr)
  if (isNaN(d)) return dateStr
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

function formatDateRange(start, end) {
  if (!start) return ''
  if (!end || start === end) return formatDate(start)
  return `${formatDate(start)} – ${formatDate(end)}`
}

function getMonthDay(dateStr) {
  if (!dateStr) return { month: '', day: '' }
  const d = parseDate(dateStr)
  if (isNaN(d)) {
    const parts = dateStr.split(' ')
    return { month: parts[0] ?? '', day: parts[1]?.replace(',', '') ?? '' }
  }
  return {
    month: d.toLocaleDateString('en-US', { month: 'short' }),
    day: String(d.getDate()),
  }
}

// A show is past once it's marked "Past" or its last day is over, so finished
// shows move down on their own even if nobody updates the sheet.
function isPastShow(show) {
  if (show['Status'] === 'Past') return true
  if (show['Status'] !== 'Now' && show['Status'] !== 'Upcoming') return false
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  return parseDate(show['End Date'] || show['Start Date']) < today
}

function byStartDate(a, b) {
  const da = parseDate(a['Start Date'])
  const db = parseDate(b['Start Date'])
  if (isNaN(da) && isNaN(db)) return 0
  if (isNaN(da)) return 1
  if (isNaN(db)) return -1
  return da - db
}

function ShowCard({ show, past = false }) {
  const { month, day } = getMonthDay(show['Start Date'])
  return (
    <li className={`ne-show-card${past ? ' ne-show-card-past' : ''}`}>
      <div className="ne-date-block">
        <span className="ne-date-month">{month}</span>
        <span className="ne-date-day">{day}</span>
      </div>
      <div className="ne-show-info">
        <h3 className="ne-show-name">{show['Event']}</h3>
        <div className="ne-show-meta">
          <span className="ne-show-venue">{show['Venue']}</span>
          <span className="ne-show-sep">·</span>
          <span className="ne-show-city">{show['City']}</span>
          {show['Start Date'] && (
            <>
              <span className="ne-show-sep">·</span>
              <span className="ne-show-dates">{formatDateRange(show['Start Date'], show['End Date'])}</span>
            </>
          )}
        </div>
        {show['Notes'] && (
          <p className="ne-show-notes">{show['Notes']}</p>
        )}
      </div>
      <div className="ne-show-tags">
        {(show['Booth'] || show['Booth #']) && (
          <span className="ne-tag ne-tag-booth">Booth {show['Booth'] || show['Booth #']}</span>
        )}
        {!past && (
          <span className={`ne-tag ne-tag-${show['Status'].toLowerCase()}`}>{show['Status']}</span>
        )}
      </div>
    </li>
  )
}

export default function NewsEvents() {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchAllSheetData().then(d => {
      setData(d)
      setLoading(false)
    })
  }, [])

  const shows = data?.shows ?? []
  const updates = (data?.updates ?? []).filter(u => u['Show on Website']?.trim().toLowerCase() === 'yes')

  const activeShows = shows
    .filter(s => (s['Status'] === 'Now' || s['Status'] === 'Upcoming') && !isPastShow(s))
    .sort(byStartDate)
  const pastShows = shows.filter(isPastShow).sort((a, b) => byStartDate(b, a))
  const currentShow = activeShows.find(s => s['Status'] === 'Now')

  return (
    <div className="news-events-page">

      {/* ── Hero ─────────────────────────────────────────────────────────────── */}

      {/* ── Currently At banner ──────────────────────────────────────────────── */}
      {!loading && currentShow && (
        <div className="ne-currently-at">
          <div className="container ne-currently-inner">
            <div className="ne-currently-left">
              <span className="ne-pulse-dot" />
              <div>
                <div className="ne-currently-label">We&apos;re currently at</div>
                <div className="ne-currently-name">{currentShow['Event']}</div>
                <div className="ne-currently-detail">
                  {currentShow['Venue']} &nbsp;·&nbsp; {(currentShow['Booth'] || currentShow['Booth #']) ? `Booth ${currentShow['Booth'] || currentShow['Booth #']} ·` : ''}
                  &nbsp;·&nbsp; {formatDateRange(currentShow['Start Date'], currentShow['End Date'])}
                </div>
              </div>
            </div>
            <a
              className="btn btn-outline ne-directions-btn"
              href={`https://maps.google.com/?q=${encodeURIComponent(currentShow['Venue'] + ' ' + currentShow['City'])}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Get Directions ↗
            </a>
          </div>
        </div>
      )}

      {/* ── Shows ────────────────────────────────────────────────────────────── */}
      <section className="section ne-shows-section">
        <div className="container">
          <div className="section-header">
            <h2>Gem Shows</h2>
            <div className="divider" />
            <p>Our Houston store remains open while we travel to gem and trunk shows across the country</p>
          </div>

          {loading ? (
            <div className="ne-loading">Loading show schedule…</div>
          ) : activeShows.length === 0 ? (
            <p className="ne-empty">No upcoming shows scheduled yet — check back soon!</p>
          ) : (
            <ul className="ne-shows-list">
              {activeShows.map((show, i) => <ShowCard key={i} show={show} />)}
            </ul>
          )}

          {pastShows.length > 0 && (
            <details className="ne-past-shows">
              <summary className="ne-past-summary">
                Past Shows <span className="ne-past-count">{pastShows.length}</span>
              </summary>
              <ul className="ne-shows-list">
                {pastShows.map((show, i) => <ShowCard key={i} show={show} past />)}
              </ul>
            </details>
          )}
        </div>
      </section>

      {/* ── Updates ──────────────────────────────────────────────────────────── */}
      <section className="section ne-updates-section">
        <div className="container">
          <div className="section-header">
            <h2>Updates</h2>
            <div className="divider" />
          </div>

          {loading ? (
            <div className="ne-loading">Loading updates…</div>
          ) : (
            <div className="ne-timeline">
              {updates.map((update, i) => (
                <div key={i} className="ne-timeline-item">
                  <div className="ne-timeline-content">
                    <div className="ne-timeline-meta">
                      <span className={`ne-type-pill ne-type-${(update['Type'] ?? '').toLowerCase()}`}>
                        {update['Type']}
                      </span>
                      <span className="ne-timeline-date">{formatDate(update['Date'])}</span>
                    </div>
                    <h3 className="ne-timeline-title">{update['Title']}</h3>
                    <p className="ne-timeline-body">{update['Body']}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>


    </div>
  )
}
