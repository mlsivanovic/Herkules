import { capabilitiesFor } from '../lib/capabilities'
// Training plan editor: name, notes, ordered routines, rotation scheduler.
import { useCallback, useEffect, useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useStore } from '../lib/store'
import { EmptyState, Modal } from '../components/ui'
import { IconGrip, IconPlus, IconTrash } from '../components/Icons'
import { PlanRotationModal } from '../components/PlanRotationModal'
import { validateRequiredName } from '../lib/validation'
import { moveIndex } from '../lib/reorder'
import { usePointerReorder } from '../lib/usePointerReorder'
import { isPoolTemplate, sortPlanTemplates, templatePlanIds } from '../lib/programs/plans'
import { useT } from '../lib/i18n'
import './planEditor.css'
import './routineEditor.css'

export function PlanEditor() {
  const { t } = useT()
  const { id } = useParams()
  const navigate = useNavigate()
  const isNew = id === 'new'
  const store = useStore()
  const { plans, templates, templateItems, planRoutines, ready, reorderPlanDays } = store

  const plan = isNew ? null : plans.find((row) => row.id === id) ?? null
  const members = useMemo(
    () => (plan ? sortPlanTemplates(templates, plan.id, planRoutines) : []),
    [plan, templates, planRoutines],
  )

  const [name, setName] = useState('')
  const [notes, setNotes] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  const [loadedFor, setLoadedFor] = useState<string | null>(null)
  const [announce, setAnnounce] = useState('')
  const [pickerOpen, setPickerOpen] = useState(false)
  const [rotationOpen, setRotationOpen] = useState(false)
  const [deleteOpen, setDeleteOpen] = useState(false)

  useEffect(() => {
    if (plan && loadedFor !== plan.id) {
      setName(plan.name)
      setNotes(plan.notes ?? '')
      setLoadedFor(plan.id)
    }
  }, [plan, loadedFor])

  const moveTo = useCallback(
    (from: number, to: number) => {
      if (!plan) return
      const ordered = moveIndex(members, from, to).map((row) => row.id)
      void reorderPlanDays(plan.id, ordered)
    },
    [members, plan, reorderPlanDays],
  )

  const reorder = usePointerReorder({
    itemCount: members.length,
    onMove: moveTo,
    announce: setAnnounce,
  })

  const addable = useMemo(() => {
    if (!plan) return templates
    const memberIds = new Set(members.map((row) => row.id))
    return templates.filter((row) => !memberIds.has(row.id))
  }, [templates, plan, members])

  if (ready && !isNew && !plan) {
    return <EmptyState title={t('errors.planNotFound')} hint={t('common.mayHaveDeleted')} />
  }

  async function save() {
    const validation = validateRequiredName(name, t('editor.planName'))
    if (validation) {
      setError(validation)
      return
    }
    setBusy(true)
    setError(null)
    try {
      const trimmedNotes = notes.trim() === '' ? null : notes.trim()
      if (isNew) {
        const created = await store.createPlan(name.trim(), trimmedNotes)
        void navigate(`/plans/${created.id}`, { replace: true })
      } else if (plan) {
        await store.updatePlan(plan.id, { name: name.trim(), notes: trimmedNotes })
      }
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : t('errors.savePlan'))
    } finally {
      setBusy(false)
    }
  }

  async function confirmDeletePlan(deleteRoutines: boolean) {
    if (!plan) return
    setBusy(true)
    setError(null)
    try {
      await store.deletePlan(plan.id, { deleteRoutines })
      setDeleteOpen(false)
      void navigate('/routines')
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : t('errors.deletePlan'))
      setDeleteOpen(false)
    } finally {
      setBusy(false)
    }
  }

  async function addRoutine(templateId: string) {
    const other = templates.find((row) => row.id === templateId)
    if (!plan) return
    if (other && !isPoolTemplate(other)) {
      const currentIds = templatePlanIds(other.id, planRoutines, other.plan_id)
      const otherPlanId = currentIds.find((value) => value !== plan.id)
      if (otherPlanId) {
        const current = plans.find((row) => row.id === otherPlanId)
        if (
          !window.confirm(
            current
              ? t('editor.moveHere', { name: other.name, plan: current.name })
              : t('editor.moveHereUnknown', { name: other.name }),
          )
        ) {
          return
        }
      }
    }
    try {
      await store.assignTemplateToPlan(templateId, plan.id)
      setPickerOpen(false)
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : t('errors.addRoutine'))
    }
  }

  async function removeRoutine(templateId: string) {
    if (!plan) return
    try {
      await store.removeTemplateFromPlan(templateId, plan.id)
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : t('errors.removeRoutine'))
    }
  }

  function newRoutine() {
    if (!plan) return
    void navigate(`/routines/new?plan=${plan.id}`)
  }

  return (
    <div>
      <div className="page-head">
        <h1>{isNew ? t('editor.newPlanTitle') : t('editor.editPlanTitle')}</h1>
      </div>

      {plan && name===plan.name && notes===(plan.notes??"") && capabilitiesFor(store.profile).canImportExport && (
        <button type="button" className="btn" onClick={() => void navigate('/ai', { state: { mode: 'review', target: plan.id } })}>
          {t('ai.review')}
        </button>
      )}
      <div className="field">
        <label htmlFor="plan-name">{t('editor.nameLabel')}</label>
        <input
          id="plan-name"
          className="input"
          placeholder={t('editor.planNamePlaceholder')}
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>
      <div className="field">
        <label htmlFor="plan-notes">{t('editor.notes')}</label>
        <textarea
          id="plan-notes"
          className="input"
          rows={2}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
        />
      </div>

      {!isNew && plan ? (
        <>
          <div className="section-title">{t('nav.routines')}</div>
          {members.length === 0 ? (
            <p className="muted">{t('editor.noRoutinesYet')}</p>
          ) : (
            <ol className="plan-days">
              {members.map((template, index) => {
                const count = templateItems.filter((item) => item.template_id === template.id).length
                const dragging = reorder.active?.from === index
                const dropTarget =
                  reorder.active !== null &&
                  reorder.active.over === index &&
                  reorder.active.from !== index
                return (
                  <li
                    key={template.id}
                    ref={reorder.setItemRef(index)}
                    className={`card plan-day${dragging ? ' is-dragging' : ''}${dropTarget ? ' is-drop-target' : ''}`}
                  >
                    <div className="plan-day__grip" {...reorder.getHandleProps(index)}>
                      <button
                        type="button"
                        className="exercise-grip"
                        aria-label={t('editor.reorder', { name: template.name })}
                        {...reorder.getHandleProps(index, { immediate: true })}
                        onKeyDown={(event) => {
                          if (event.key === 'ArrowUp' || (event.altKey && event.key === 'ArrowUp')) {
                            event.preventDefault()
                            reorder.moveBy(index, -1)
                          } else if (
                            event.key === 'ArrowDown' ||
                            (event.altKey && event.key === 'ArrowDown')
                          ) {
                            event.preventDefault()
                            reorder.moveBy(index, 1)
                          }
                        }}
                      >
                        <IconGrip width={16} height={16} />
                      </button>
                    </div>
                    <button
                      type="button"
                      className="plan-day__main"
                      onClick={() => void navigate(`/routines/${template.id}`)}
                    >
                      <span className="plan-day__index">{t('editor.dayN', { n: index + 1 })}</span>
                      <strong>{template.name}</strong>
                      <small className="muted">
                        {count === 1
                          ? t('routines.exerciseOne', { count })
                          : t('routines.exerciseCount', { count })}
                      </small>
                    </button>
                    <button
                      type="button"
                      className="btn btn--ghost btn--small"
                      aria-label={t('editor.removeFromPlan', { name: template.name })}
                      onClick={() => void removeRoutine(template.id)}
                    >
                      <IconTrash width={16} height={16} />
                    </button>
                  </li>
                )
              })}
            </ol>
          )}
          <div className="row row--wrap" style={{ marginTop: '0.85rem' }}>
            <button type="button" className="btn" onClick={() => setPickerOpen(true)}>
              {t('editor.addExisting')}
            </button>
            <button type="button" className="btn" onClick={newRoutine}>
              <IconPlus width={16} height={16} /> {t('routines.newRoutine')}
            </button>
            <button
              type="button"
              className="btn btn--primary"
              disabled={members.length === 0}
              onClick={() => setRotationOpen(true)}
            >
              {t('routines.planRotation')}
            </button>
          </div>
        </>
      ) : (
        <p className="muted">{t('editor.saveFirst')}</p>
      )}

      {error ? (
        <p className="field-error" role="alert">
          {error}
        </p>
      ) : null}

      <div className="visually-hidden" aria-live="polite">
        {announce}
      </div>

      <div className="row row--wrap" style={{ marginTop: '1.1rem' }}>
        <button type="button" className="btn btn--primary" disabled={busy} onClick={() => void save()}>
          {busy ? t('common.saving') : t('editor.savePlan')}
        </button>
        <button type="button" className="btn" onClick={() => void navigate('/routines')}>
          {t('common.back')}
        </button>
        {plan ? (
          <button type="button" className="btn btn--ghost" onClick={() => setDeleteOpen(true)}>
            {t('common.delete')}
          </button>
        ) : null}
      </div>

      {pickerOpen ? (
        <Modal title={t('editor.addToPlan')} onClose={() => setPickerOpen(false)}>
          {addable.length === 0 ? (
            <EmptyState
              title={t('editor.noOtherRoutines')}
              hint={t('editor.noOtherRoutinesHint')}
            />
          ) : (
            <ul className="plan-picker">
              {addable.map((template) => {
                const planNames = templatePlanIds(template.id, planRoutines, template.plan_id)
                  .map((planId) => plans.find((row) => row.id === planId)?.name)
                  .filter((value): value is string => Boolean(value))
                const pool = isPoolTemplate(template)
                return (
                  <li key={template.id}>
                    <button
                      type="button"
                      className="card exercise-card"
                      onClick={() => void addRoutine(template.id)}
                    >
                      <strong>{template.name}</strong>
                      <small className="muted">
                        {pool
                          ? `${t('editor.poolBadge')} · ${
                              planNames.length > 0
                                ? t('editor.inOtherPlan', { name: planNames.join(', ') })
                                : t('editor.unassignedBadge')
                            }`
                          : planNames.length > 0
                            ? t('editor.inOtherPlan', { name: planNames.join(', ') })
                            : t('editor.inAnotherPlan')}
                      </small>
                    </button>
                  </li>
                )
              })}
            </ul>
          )}
        </Modal>
      ) : null}

      {rotationOpen && plan ? (
        <PlanRotationModal planId={plan.id} onClose={() => setRotationOpen(false)} />
      ) : null}

      {deleteOpen && plan ? (
        <Modal title={t('editor.deletePlanTitle')} onClose={() => setDeleteOpen(false)}>
          <p>{t('editor.deletePlanBody', { name: plan.name })}</p>
          {members.length > 0 ? (
            <p>
              {members.length === 1
                ? t('editor.deletePlanRoutinesAskOne')
                : t('editor.deletePlanRoutinesAskOther', { count: members.length })}
            </p>
          ) : null}
          <div className="stack">
            {members.length > 0 ? (
              <>
                <button
                  type="button"
                  className="btn btn--danger btn--block"
                  disabled={busy}
                  onClick={() => void confirmDeletePlan(true)}
                >
                  {t('editor.deletePlanYesRoutines')}
                </button>
                <button
                  type="button"
                  className="btn btn--block"
                  disabled={busy}
                  onClick={() => void confirmDeletePlan(false)}
                >
                  {t('editor.deletePlanKeepRoutines')}
                </button>
              </>
            ) : (
              <button
                type="button"
                className="btn btn--danger btn--block"
                disabled={busy}
                onClick={() => void confirmDeletePlan(false)}
              >
                {t('editor.deletePlan')}
              </button>
            )}
            <button
              type="button"
              className="btn btn--block"
              disabled={busy}
              onClick={() => setDeleteOpen(false)}
            >
              {t('common.cancel')}
            </button>
          </div>
        </Modal>
      ) : null}
    </div>
  )
}
