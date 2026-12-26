import { useEffect, useRef, useState } from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import { Clipboard } from '@capacitor/clipboard'
import { Share } from '@capacitor/share'
import { Capacitor } from '@capacitor/core'
import { useStore } from '../lib/store'
import { getMeta, setMeta } from '../lib/db'
import { capabilitiesFor } from '../lib/capabilities'
import { todayKey } from '../lib/dates'
import { useT } from '../lib/i18n'
import { displayExerciseName } from '../lib/i18n/catalog'
import {
  generate,
  modes,
  parseAnswer,
  revised,
  type Draft,
  type Request,
  type Mode,
} from '../lib/ai'
import { Loader } from '../components/ui'
import './ai.css'

type Review = { date: string; mode: Mode; answer: string; applied: string[]; done: boolean }
type State = {
  draft: Draft
  request?: Request
  answer: string
  history: Review[]
  schedule?: string
}
export function AiCoach() {
  const { ready, profile } = useStore()
  if (!ready || !profile) return <Loader />
  if (!capabilitiesFor(profile).canImportExport) return <Navigate to="/" replace />
  return <Panel key={profile.id} storage={'ai:' + profile.id} />
}

function Panel({ storage }: { storage: string }) {
  const s = useStore()
  const { t, locale } = useT()
  const navigate = useNavigate()
  const origin = useLocation().state as { target?: string; schedule?: string } | null
  const [state, set] = useState<State>()
  const [message, say] = useState('')
  const [busy, lock] = useState(false)
  const [code, renew] = useState(() => crypto.randomUUID().slice(0, 8))
  const preview = useRef<HTMLTextAreaElement>(null)
  const [selected, select] = useState<number[]>([])
  const field = useRef<HTMLTextAreaElement>(null)
  const today = todayKey()
  useEffect(() => {
    let alive = true
    void getMeta<State>(storage)
      .then((old) => {
        if (alive)
          set(
            old ?? {
              draft: {
                mode: 'weekly',
                days: 35,
                goal: '',
                limits: '',
                question: '',
                target: '',
              },
              history: [],
              answer: '',
            },
          )
      })
      .catch(() => say(t('ai.failed')))
    return () => {
      alive = false
    }
  }, [storage, today, t])
  if (!state) return message ? <p>{message}</p> : <Loader />
  const st = state
  const { draft: d, request: q, answer, history } = st
  function update(p: Partial<State>) {
    const next = { ...st, ...p }
    set(next)
    say('')
    void setMeta(storage, next).catch(() => say(t('ai.failed')))
  }
  function edit(p: Partial<Draft>) {
    update({ draft: { ...d, ...p } })
  }
  const choices =
    d.mode === 'exercise'
      ? s.exercises
          .filter((e) => !e.is_archived)
          .map((e) => ({ id: e.id, name: displayExerciseName(e, locale) }))
      : d.mode === 'review'
        ? s.plans
        : d.mode === 'adapt'
          ? s.templates.filter((r) => !r.locked && !r.assigned_by)
          : null
  const valid =
    (!choices || choices.some((c) => c.id === d.target)) &&
    (d.mode !== 'ask' || !!d.question.trim())
  const request = q ?? generate(s, d, locale, code)
  const enabled = valid && (!['review', 'adapt'].includes(d.mode) || request.slots.length > 0)
  async function send(share = false) {
    update({
      request,
      schedule: q
        ? st.schedule
        : d.mode === 'adapt' && origin?.target === d.target
          ? origin.schedule
          : undefined,
    })
    renew(crypto.randomUUID().slice(0, 8))
    window.scrollTo(0, 0)
    try {
      if (share) await Share.share({ text: request.prompt })
      else if (Capacitor.isNativePlatform()) await Clipboard.write({ string: request.prompt })
      else await navigator.clipboard.writeText(request.prompt)
    } catch {
      say(t('ai.manual'))
      const details = preview.current?.closest('details')
      if (details) details.open = true
      preview.current?.focus()
      preview.current?.select()
    }
  }
  function receive(text: string) {
    select([])
    update({ answer: text })
  }
  async function paste() {
    try {
      const value = Capacitor.isNativePlatform()
        ? await Clipboard.read()
        : { type: 'text/plain', value: await navigator.clipboard.readText() }
      if (!value.value.trim() || value.type !== 'text/plain' || value.value === request.prompt)
        throw Error()
      receive(value.value)
    } catch {
      field.current?.focus()
      say(t('ai.manual'))
    }
  }
  let parsed: ReturnType<typeof parseAnswer> | undefined
  if (q && answer.trim())
    try {
      const result = parseAnswer(answer, q)
      revised(result.changes, s.templateItems, s.templates, '')
      parsed = result
    } catch {
      /* Plain text remains useful as a saved review. */
    }
  const program = parsed?.program
  const temporary = request.mode === 'adapt'
  const changes = parsed?.changes ?? []
  const chosen = changes.filter((_, i) => selected.includes(i))
  const labels = changes.map(({ item, sets, kg, reps }) =>
    [
      s.templates.find((r) => r.id === item.template_id)?.name,
      s.exercises.find((e) => e.id === item.exercise_id)?.name,
      sets !== undefined ? t('ai.sets') + ' ' + item.planned_sets + ' → ' + sets : '',
      reps !== undefined
        ? [item.target_reps_min ?? item.target_reps ?? '–', item.target_reps_max]
            .filter((v, i, a) => v != null && a.indexOf(v) === i)
            .join('–') +
          ' → ' +
          reps +
          ' ' +
          t('ai.reps')
        : '',
      kg !== undefined ? (item.target_weight_kg ?? '–') + ' → ' + kg + ' kg' : '',
    ]
      .filter(Boolean)
      .join(' · '),
  )
  const active = s.sessions.some((x) => x.status === 'in_progress')
  async function save(apply: boolean) {
    if (!q || busy) return
    lock(true)
    try {
      if (apply) {
        if (temporary) {
          if (q.date !== today || active) throw Error()
          await s.startSession({
            templateId: q.target,
            adjustments: chosen,
            scheduleItemId: st.schedule,
            plannedDate: today,
          })
        } else await s.applyCoach(chosen, program)
      }
      const applied = apply
        ? program
          ? [program.name]
          : labels.filter((_, i) => selected.includes(i))
        : []
      update({
        request: undefined,
        answer: '',
        draft: { ...d, question: '' },
        history: [{ mode: q.mode, date: today, answer, applied, done: false }, ...history],
      })
      select([])
      say(t('ai.saved'))
      if (apply && temporary) void navigate('/workout')
    } catch {
      say(t('ai.invalid'))
    } finally {
      lock(false)
    }
  }
  return (
    <div className="ai stack">
      <div className="row row--between">
        <h1>{t('ai.title')}</h1>
        <button className="btn" onClick={() => void navigate('/')}>
          {t('nav.today')}
        </button>
      </div>
      {message && <strong role="status">{message}</strong>}
      {!q ? (
        <section className="card stack">
          <label>
            {t('ai.topic')}
            <select
              className="input"
              value={d.mode}
              onChange={(e) =>
                edit({
                  mode: e.target.value as Mode,
                  target: e.target.value === 'adapt' ? (origin?.target ?? '') : '',
                })
              }
            >
              {modes.map((m) => (
                <option key={m} value={m}>
                  {t(('ai.' + m) as `ai.${Mode}`)}
                </option>
              ))}
            </select>
          </label>
          {choices && (
            <label>
              {t('ai.choose')}
              <select
                className="input"
                value={d.target}
                onChange={(e) => edit({ target: e.target.value })}
              >
                <option value="">—</option>
                {choices.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </label>
          )}
          {(['goal', 'limits'] as const).map((k) => (
            <label key={k}>
              {t(`ai.${k}`)}
              <input
                className="input"
                value={d[k]}
                onChange={(e) => edit({ [k]: e.target.value })}
              />
            </label>
          ))}
          <div className="row">
            <label>
              {t('ai.days')}
              <select
                className="input"
                value={d.days}
                onChange={(e) => edit({ days: +e.target.value })}
              >
                {[7, 14, 28, 35, 56, 90].map((n) => (
                  <option key={n}>{n}</option>
                ))}
              </select>
            </label>
          </div>
          <details>
            <summary>{t('ai.readiness')} · 1–5</summary>
            <div className="ai-readiness">
              {(['energy', 'sleep', 'stress', 'soreness'] as const).map((k) => (
                <label key={k}>
                  {t(`ai.${k}`)}
                  <select
                    className="input"
                    value={d.readiness?.[today]?.[k] ?? ''}
                    onChange={(e) =>
                      edit({
                        readiness: {
                          ...d.readiness,
                          [today]: { ...d.readiness?.[today], [k]: e.target.value },
                        },
                      })
                    }
                  >
                    <option value="">—</option>
                    {[1, 2, 3, 4, 5].map((n) => (
                      <option key={n}>{n}</option>
                    ))}
                  </select>
                </label>
              ))}
            </div>
          </details>
          <label>
            {t('ai.question')}
            <textarea
              className="input"
              rows={2}
              value={d.question}
              onChange={(e) => edit({ question: e.target.value })}
            />
          </label>
          <small className="muted">{t('ai.privacy')}</small>
        </section>
      ) : (
        <section className="card stack">
          <strong>{t(`ai.${q.mode}`)}</strong>
          <span>{t('ai.next')}</span>
          <button className="btn btn--primary" disabled={busy} onClick={() => void paste()}>
            {t('ai.paste')}
          </button>
          <textarea
            className="input"
            aria-label={t('ai.answer')}
            placeholder={t('ai.answer')}
            rows={5}
            ref={field}
            value={answer}
            disabled={busy}
            onChange={(e) => receive(e.target.value)}
          />
          {answer.trim() && (
            <>
              {!parsed && <small>{t('ai.invalid')}</small>}
              {program && (
                <>
                  <strong>{program.name}</strong>
                  {program.days.map((day, i) => (
                    <div key={i}>
                      <b>{day.name}</b>
                      {day.items.map((a, j) => (
                        <p key={j}>
                          {a.exercise.name} · {t('ai.sets')} {a.sets} ·{' '}
                          {[
                            a.reps && a.reps + ' ' + t('ai.reps'),
                            a.kg != null && a.kg + ' kg',
                            a.seconds && a.seconds + ' s',
                            a.meters && a.meters + ' m',
                          ]
                            .filter(Boolean)
                            .join(' · ')}
                        </p>
                      ))}
                    </div>
                  ))}
                </>
              )}
              {changes.length > 0 && <small>{t('ai.warning')}</small>}
              {changes.map((a, i) => (
                <label className="row" key={i}>
                  <input
                    type="checkbox"
                    checked={selected.includes(i)}
                    onChange={(e) =>
                      select(e.target.checked ? [...selected, i] : selected.filter((j) => i !== j))
                    }
                  />
                  <span>
                    {labels[i]}
                    <br />
                    <small>{a.reason}</small>
                  </span>
                </label>
              ))}
              {temporary && active && <small>{t('ai.active')}</small>}
              {(program || changes.length > 0) && (
                <button
                  className="btn btn--primary"
                  disabled={
                    busy ||
                    (!program && !chosen.length) ||
                    (temporary && (active || q.date !== today))
                  }
                  onClick={() => void save(true)}
                >
                  {t(program ? 'ai.import' : temporary ? 'ai.start' : 'ai.apply')}
                </button>
              )}
              <button className="btn" disabled={busy} onClick={() => void save(false)}>
                {t('ai.save')}
              </button>
              <button className="btn" disabled={busy} onClick={() => receive('')}>
                {t('ai.discard')}
              </button>
            </>
          )}
          {!answer.trim() && (
            <button className="btn" onClick={() => update({ request: undefined })}>
              {t('ai.edit')}
            </button>
          )}
        </section>
      )}
      {!answer.trim() && (
        <>
          <div className="row">
            <button className="btn btn--primary" disabled={!enabled} onClick={() => void send()}>
              {t('ai.copy')}
            </button>
            {(Capacitor.isNativePlatform() || typeof navigator.share === 'function') && (
              <button className="btn" disabled={!enabled} onClick={() => void send(true)}>
                {t('ai.share')}
              </button>
            )}
          </div>
          <details>
            <summary>{t('ai.preview')}</summary>
            <textarea
              ref={preview}
              className="input"
              aria-label={t('ai.preview')}
              rows={8}
              readOnly
              value={request.prompt}
              onFocus={(e) => e.target.select()}
            />
          </details>
        </>
      )}
      {history.length > 0 && <h2>{t('ai.history')}</h2>}
      {history.map((h, i) => (
        <details className="card" key={history.length - i}>
          <summary>
            {h.date} · {t(`ai.${h.mode}`)} {h.done ? '✓' : ''}
          </summary>
          <p>{h.answer}</p>
          {h.applied.length > 0 && (
            <p>
              {t('ai.applied')} · {h.applied.join('\n')}
            </p>
          )}
          <label className="row">
            <input
              type="checkbox"
              checked={h.done}
              onChange={() =>
                update({ history: history.map((x) => (h === x ? { ...x, done: !x.done } : x)) })
              }
            />
            {t('ai.done')}
          </label>
          <button
            className="btn"
            onClick={() => update({ history: history.filter((x) => x !== h) })}
          >
            {t('ai.remove')}
          </button>
        </details>
      ))}
    </div>
  )
}
