// Chronological history list: every finished and skipped workout, grouped
// by month. Detail review and post-hoc editing live on /history/:id.
import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useStore } from '../lib/store'
import type { SessionDoc } from '../types/db'
import { formatDateShort, formatMonthLabel } from '../lib/dates'
import { formatDuration, formatWeight } from '../lib/units'
import { sessionVolume } from '../lib/metrics'
import { sessionDurationSeconds } from '../lib/sessionDuration'
import { EmptyState, Loader, StatusBadge } from '../components/ui'
import { displaySessionName, useT } from '../lib/i18n'
import './history.css'
import { ProgressSectionNav } from '../components/SectionNav'

function dayKey(session: SessionDoc): string {
  return session.planned_date ?? session.started_at.slice(0, 10)
}

function durationOf(session: SessionDoc): number | null {
  if (!session.ended_at) return null
  return sessionDurationSeconds(session)
}

export function History() {
  const { t } = useT()
  const store = useStore()
  const navigate = useNavigate()
  const units = store.profile?.unit_system ?? 'metric'
  const [query, setQuery] = useState('')

  useEffect(() => {
    const raw = sessionStorage.getItem('herkules:history-scroll')
    if (!raw) return
    const y = Number(raw)
    if (Number.isFinite(y)) window.scrollTo(0, y)
  }, [])

  const finished = useMemo(
    () =>
      store.sessions
        .filter((s) => s.status === 'completed' || s.status === 'skipped')
        .sort((a, b) => {
          const key = dayKey(a).localeCompare(dayKey(b))
          return key !== 0 ? -key : b.started_at.localeCompare(a.started_at)
        }),
    [store.sessions],
  )
  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase()
    if (!needle) return finished
    return finished.filter(
      (session) =>
        session.name.toLowerCase().includes(needle) ||
        displaySessionName(session.name).toLowerCase().includes(needle),
    )
  }, [finished, query])

  const groups = useMemo(() => {
    const map = new Map<string, SessionDoc[]>()
    for (const session of visible) {
      const month = dayKey(session).slice(0, 7)
      const list = map.get(month) ?? []
      list.push(session)
      map.set(month, list)
    }
    return [...map.entries()]
  }, [visible])

  if (!store.ready) return <Loader />

  return (
    <div>
      <ProgressSectionNav />
      <div className="page-head">
        <h1>{t('history.title')}</h1>
        <span className="muted">
          {finished.length === 1
            ? t('history.workoutOne', { count: finished.length })
            : t('history.workoutOther', { count: finished.length })}
        </span>
      </div>

      <div className="field">
        <label htmlFor="history-search">{t('history.search')}</label>
        <input
          id="history-search"
          className="input"
          type="search"
          value={query}
          placeholder={t('history.searchPlaceholder')}
          onChange={(event) => setQuery(event.target.value)}
        />
      </div>

      {finished.length === 0 ? (
        <EmptyState
          title={t('history.emptyTitle')}
          hint={t('history.emptyHint')}
        />
      ) : visible.length === 0 ? (
        <EmptyState title={t('history.noMatch')} hint={t('history.search')} />
      ) : (
        groups.map(([month, sessions]) => (
          <section key={month}>
            <div className="section-title">
              {formatMonthLabel(Number(month.slice(0, 4)), Number(month.slice(5, 7)) - 1)}
            </div>
            <div className="stack">
              {sessions.map((session) => {
                const sets = session.session_exercises.reduce(
                  (sum, se) => sum + se.sets.filter((set) => set.completed_at !== null).length,
                  0,
                )
                const duration = durationOf(session)
                const summary =
                  session.status === 'skipped'
                    ? t('status.skipped')
                    : [
                        sets > 0 ? t('history.setsCount', { count: sets }) : null,
                        duration !== null ? formatDuration(duration) : null,
                        session.session_exercises.length > 0
                          ? formatWeight(sessionVolume(session), units)
                          : null,
                      ]
                        .filter(Boolean)
                        .join(' · ')
                return (
                  <button
                    key={session.id}
                    type="button"
                    className="card exercise-card history-row"
                    onClick={() => {
                      sessionStorage.setItem('herkules:history-scroll', String(window.scrollY))
                      void navigate(`/history/${session.id}`)
                    }}
                  >
                    <span className="history-row__title">
                      <strong>{formatDateShort(dayKey(session))}</strong>
                      <span className="history-row__name">{displaySessionName(session.name)}</span>
                      <StatusBadge
                        status={session.status === 'skipped' ? 'skipped' : 'completed'}
                      />
                    </span>
                    <span className="history-row__metrics">{summary}</span>
                  </button>
                )
              })}
            </div>
          </section>
        ))
      )}
    </div>
  )
}
