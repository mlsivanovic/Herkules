import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { capabilitiesFor, startableProgrammingForAccount } from '../lib/capabilities'
import { todayKey } from '../lib/dates'
import { displaySessionName, useT } from '../lib/i18n'
import { templatesGroupedByPlan } from '../lib/programs/catalog'
import {
  nextTemplateForPlan,
  planSequenceForPlan,
  workoutSequenceSuggestion,
} from '../lib/programs/plans'
import { occurrencesInRange, type ScheduleRef } from '../lib/recurrence'
import { useStore } from '../lib/store'
import { IconPlay, IconPlus } from './Icons'
import { BottomSheet } from './ui'

const UNASSIGNED_KEY = '__unassigned__'

export function PrimaryWorkoutAction({ desktop = false }: { desktop?: boolean }) {
  const { t } = useT()
  const navigate = useNavigate()
  const store = useStore()
  const [open, setOpen] = useState(false)
  const [selectedPlanKey, setSelectedPlanKey] = useState<string | null>(null)
  const active = store.sessions.find((session) => session.status === 'in_progress') ?? null
  const caps = capabilitiesFor(store.profile)
  const today = todayKey()

  const { plans: visiblePlans, templates: visibleTemplates } = useMemo(
    () => startableProgrammingForAccount(store.plans, store.templates, store.profile),
    [store.plans, store.profile, store.templates],
  )

  const planned = useMemo(() => {
    const refs: ScheduleRef[] = store.schedules.map((schedule) => ({
      schedule,
      rule: schedule.recurrence_rule_id
        ? store.rules.find((rule) => rule.id === schedule.recurrence_rule_id) ?? null
        : null,
    }))
    return occurrencesInRange(refs, today, today).map((occurrence) => ({
      scheduleId: occurrence.scheduleId,
      planId: occurrence.planId ?? null,
      template: occurrence.templateId
        ? visibleTemplates.find((template) => template.id === occurrence.templateId)
        : occurrence.planId
          ? nextTemplateForPlan(
              occurrence.planId,
              visibleTemplates,
              store.sessions,
              store.planRoutines,
            ) ?? undefined
          : undefined,
    }))
  }, [store.planRoutines, store.rules, store.schedules, store.sessions, today, visibleTemplates])

  const groups = useMemo(() => {
    const raw = templatesGroupedByPlan(visiblePlans, visibleTemplates, store.planRoutines)
    return raw
  }, [store.planRoutines, visiblePlans, visibleTemplates])

  const sequence = useMemo(
    () =>
      workoutSequenceSuggestion(
        visibleTemplates,
        store.sessions,
        store.planRoutines,
        groups.map((group) => group.plan).filter((plan): plan is NonNullable<typeof plan> => Boolean(plan)),
      ),
    [groups, store.planRoutines, store.sessions, visibleTemplates],
  )

  const orderedGroups = useMemo(() => {
    const activeId = sequence.activePlanId
    return [...groups].sort(
      (a, b) => Number(b.plan?.id === activeId) - Number(a.plan?.id === activeId),
    )
  }, [groups, sequence.activePlanId])

  const defaultPlanKey =
    orderedGroups.find((group) => group.plan?.id === sequence.activePlanId)?.plan?.id ??
    orderedGroups[0]?.plan?.id ??
    (orderedGroups.length > 0 ? UNASSIGNED_KEY : null)

  const effectivePlanKey =
    selectedPlanKey &&
    orderedGroups.some((group) => (group.plan?.id ?? UNASSIGNED_KEY) === selectedPlanKey)
      ? selectedPlanKey
      : defaultPlanKey

  const selectedGroup =
    orderedGroups.find((group) => (group.plan?.id ?? UNASSIGNED_KEY) === effectivePlanKey) ?? null

  const selectedPlanSequence = useMemo(() => {
    if (!selectedGroup?.plan) return null
    return planSequenceForPlan(
      selectedGroup.plan.id,
      visibleTemplates,
      store.sessions,
      store.planRoutines,
    )
  }, [selectedGroup?.plan, store.planRoutines, store.sessions, visibleTemplates])

  const orderedPlanned = useMemo(
    () =>
      [...planned].sort(
        (a, b) =>
          Number(b.template?.id === sequence.nextTemplate?.id) -
          Number(a.template?.id === sequence.nextTemplate?.id),
      ),
    [planned, sequence.nextTemplate?.id],
  )

  const activePlan =
    sequence.activePlanId
      ? visiblePlans.find((plan) => plan.id === sequence.activePlanId) ?? null
      : null

  const showStandaloneNext =
    Boolean(sequence.nextTemplate) &&
    !planned.some((entry) => entry.template?.id === sequence.nextTemplate?.id)

  function activate() {
    if (active) {
      void navigate('/workout')
      return
    }
    setSelectedPlanKey(null)
    setOpen(true)
  }

  function start(input: {
    templateId?: string
    planId?: string
    scheduleItemId?: string
    plannedDate?: string
  }) {
    setOpen(false)
    void navigate('/workout', { state: input })
  }

  return (
    <>
      <button
        type="button"
        className={`${desktop ? 'sidebar-workout-action' : 'primary-workout-action'}${active ? ' is-active' : ''}`}
        onClick={activate}
        disabled={!store.ready}
        aria-label={active ? t('workout.resume') : t('today.startWorkout')}
      >
        <span className="primary-workout-action__icon"><IconPlay width={20} height={20} /></span>
        <span>{active ? t('workout.resume') : t('common.start')}</span>
      </button>

      {open ? (
        <BottomSheet
          title={t('startSheet.title')}
          description={t('startSheet.description')}
          onClose={() => setOpen(false)}
        >
          {sequence.lastSession ? (
            <p className="start-sheet__last">
              <span>{t('startSheet.lastWorkout')}</span>
              <strong>{displaySessionName(sequence.lastSession.name)}</strong>
            </p>
          ) : null}

          {planned.length > 0 ? (
            <section className="start-sheet__section">
              <h3>{t('startSheet.today')}</h3>
              <div className="sheet-list">
                {orderedPlanned.map((entry) => (
                  <button
                    key={entry.scheduleId}
                    type="button"
                    className={`sheet-list__item sheet-list__item--primary${entry.template?.id === sequence.nextTemplate?.id ? ' sheet-list__item--recommended' : ''}`}
                    onClick={() =>
                      start({
                        templateId: entry.template?.id,
                        planId: entry.planId ?? undefined,
                        scheduleItemId: entry.scheduleId,
                        plannedDate: today,
                      })
                    }
                  >
                    <span>
                      <strong>{entry.template?.name ?? t('today.workout')}</strong>
                      <small>
                        {entry.template?.id === sequence.nextTemplate?.id
                          ? `${t('startSheet.nextInSequence')} · `
                          : ''}
                        {t('startSheet.planned')}
                      </small>
                    </span>
                    <IconPlay width={20} height={20} />
                  </button>
                ))}
              </div>
            </section>
          ) : null}

          {showStandaloneNext && sequence.nextTemplate ? (
            <section className="start-sheet__section">
              <h3>{t('startSheet.nextInSequence')}</h3>
              <div className="sheet-list">
                <button
                  type="button"
                  className="sheet-list__item sheet-list__item--recommended"
                  onClick={() =>
                    start({
                      templateId: sequence.nextTemplate?.id,
                      planId: sequence.activePlanId ?? undefined,
                    })
                  }
                >
                  <div className="sheet-list__main">
                    {sequence.nextIndex !== null ? (
                      <span className="sheet-list__step" aria-hidden="true">
                        {sequence.nextIndex + 1}
                      </span>
                    ) : null}
                    <span className="sheet-list__text">
                      <strong>{sequence.nextTemplate.name}</strong>
                      <small>
                        {sequence.nextIndex !== null && sequence.planDayCount > 0
                          ? `${t('startSheet.dayOf', {
                              day: sequence.nextIndex + 1,
                              total: sequence.planDayCount,
                            })}${activePlan ? ` · ${activePlan.name}` : ''}`
                          : t('startSheet.exerciseCount', {
                              count: store.templateItems.filter(
                                (item) => item.template_id === sequence.nextTemplate?.id,
                              ).length,
                            })}
                      </small>
                    </span>
                  </div>
                  <IconPlay width={20} height={20} />
                </button>
              </div>
            </section>
          ) : null}

          {selectedGroup ? (
            <section className="start-sheet__section">
              <h3>
                {orderedGroups.length > 1
                  ? t('startSheet.plans')
                  : selectedGroup.plan?.name ?? t('startSheet.routines')}
              </h3>
              {orderedGroups.length > 1 ? (
                <div className="start-sheet__plans" role="tablist" aria-label={t('startSheet.plans')}>
                  {orderedGroups.map((group) => {
                    const key = group.plan?.id ?? UNASSIGNED_KEY
                    const isSelected = key === effectivePlanKey
                    return (
                      <button
                        key={key}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        className={`start-sheet__plan-tab${isSelected ? ' is-active' : ''}`}
                        onClick={() => setSelectedPlanKey(key)}
                      >
                        {group.plan ? group.plan.name : t('routines.unassigned')}
                      </button>
                    )
                  })}
                </div>
              ) : null}
              <div className="sheet-list">
                {selectedGroup.templates.map((template, index) => {
                  const isRecommended = selectedGroup.plan
                    ? template.id === selectedPlanSequence?.nextTemplate?.id
                    : template.id === sequence.nextTemplate?.id
                  const exerciseCount = store.templateItems.filter(
                    (item) => item.template_id === template.id,
                  ).length
                  return (
                    <button
                      key={template.id}
                      type="button"
                      className={`sheet-list__item${isRecommended ? ' sheet-list__item--recommended' : ''}`}
                      onClick={() =>
                        start({
                          templateId: template.id,
                          planId: selectedGroup.plan?.id,
                        })
                      }
                    >
                      <div className="sheet-list__main">
                        {selectedGroup.plan ? (
                          <span className="sheet-list__step" aria-hidden="true">
                            {index + 1}
                          </span>
                        ) : null}
                        <span className="sheet-list__text">
                          <strong>{template.name}</strong>
                          <small>
                            {isRecommended ? `${t('startSheet.nextInSequence')} · ` : ''}
                            {t('startSheet.exerciseCount', { count: exerciseCount })}
                          </small>
                        </span>
                      </div>
                      <IconPlay width={20} height={20} />
                    </button>
                  )
                })}
              </div>
            </section>
          ) : null}

          {caps.canStartEmptyWorkout ? (
            <button type="button" className="btn btn--block start-sheet__empty" onClick={() => start({})}>
              <IconPlus width={18} height={18} /> {t('workout.emptyWorkout')}
            </button>
          ) : null}
          {planned.length === 0 && orderedGroups.length === 0 && !caps.canStartEmptyWorkout ? (
            <p className="state start-sheet__empty-state">{t('workout.noAssigned')}</p>
          ) : null}
        </BottomSheet>
      ) : null}
    </>
  )
}
