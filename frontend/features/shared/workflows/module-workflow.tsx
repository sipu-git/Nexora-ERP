'use client'

import { useState } from 'react'
import { ArrowRight, Check, ChevronRight, Circle, LockKeyhole, RotateCcw } from 'lucide-react'
import { workflowDefinitions } from './workflow-definitions'

type Props = {
  moduleId: string
  activeSubmodule: string
  role: string
  onNavigate: (moduleId: string, submodule: string) => void
}

export function ModuleWorkflow({ moduleId, activeSubmodule, role, onNavigate }: Props) {
  const workflow = workflowDefinitions[moduleId]
  const [stageIndex, setStageIndex] = useState(0)
  const [checkedTasks, setCheckedTasks] = useState<string[]>([])
  if (!workflow) return null

  const activeStage = workflow.stages[stageIndex]
  const completedCount = checkedTasks.filter((task) => activeStage.tasks.includes(task)).length
  const canAdvance = stageIndex < workflow.stages.length - 1
  const allowedModules = role === 'Admin' ? ['overview', 'organization', 'crm', 'hrms', 'work', 'finance', 'procurement'] : role === 'Manager' ? ['overview', 'organization', 'crm', 'hrms', 'work', 'procurement'] : ['overview', 'hrms', 'work']
  const canOpenHandoff = allowedModules.includes(workflow.handoff.module)
  const advance = () => {
    if (canAdvance) {
      setStageIndex((current) => current + 1)
      setCheckedTasks([])
    }
  }
  const restart = () => {
    setStageIndex(0)
    setCheckedTasks([])
  }
  const toggleTask = (task: string) => {
    setCheckedTasks((current) => current.includes(task) ? current.filter((item) => item !== task) : [...current, task])
  }

  return (
    <section className="module-workflow panel" aria-labelledby="module-workflow-title">
      <div className="workflow-panel-heading">
        <div>
          <div className="workflow-kicker"><span className="workflow-kicker-dot" />ACTIVE PROCESS</div>
          <h2 id="module-workflow-title">{workflow.title}</h2>
          <p>{workflow.subtitle}</p>
        </div>
        <button className="workflow-handoff" onClick={() => onNavigate(workflow.handoff.module, workflow.handoff.submodule)} disabled={!canOpenHandoff} title={canOpenHandoff ? undefined : 'Your current role does not have access to this workspace.'}>
          <span>{canOpenHandoff ? workflow.handoff.title : 'Handoff restricted by your role'}</span><ArrowRight size={14} />
        </button>
      </div>
      <div className="workflow-progress-track" aria-label={`Stage ${stageIndex + 1} of ${workflow.stages.length}`}>
        {workflow.stages.map((stage, index) => (
          <button key={stage.name} className={`workflow-stage ${index === stageIndex ? 'workflow-stage-current' : ''} ${index < stageIndex ? 'workflow-stage-complete' : ''}`} onClick={() => { setStageIndex(index); setCheckedTasks([]) }} aria-current={index === stageIndex ? 'step' : undefined}>
            <span className="workflow-stage-marker">{index < stageIndex ? <Check size={12} /> : index + 1}</span>
            <span className="workflow-stage-name">{stage.name}</span>
            {index < workflow.stages.length - 1 && <span className="workflow-stage-line" />}
          </button>
        ))}
      </div>
      <div className="workflow-detail-grid">
        <div className="workflow-focus">
          <div className="workflow-focus-top"><span className="workflow-stage-tag">STAGE {String(stageIndex + 1).padStart(2, '0')}</span><span className="workflow-task-count">{completedCount} of {activeStage.tasks.length} complete</span></div>
          <h3>{activeStage.name}</h3>
          <p>{activeStage.description}</p>
          <div className="workflow-task-list">
            {activeStage.tasks.map((task) => {
              const checked = checkedTasks.includes(task)
              return <button key={task} className={`workflow-task ${checked ? 'workflow-task-done' : ''}`} onClick={() => toggleTask(task)} aria-pressed={checked}>
                <span className="workflow-task-check">{checked && <Check size={12} />}</span><span>{task}</span>
              </button>
            })}
          </div>
          <div className="workflow-focus-footer">
            <span>{role === 'Employee' && ['finance', 'procurement', 'organization'].includes(moduleId) ? <><LockKeyhole size={13} /> Read-only role</> : <><Circle size={7} fill="currentColor" /> Owned by Alex Morgan</>}</span>
            {stageIndex === workflow.stages.length - 1 ? <button className="workflow-advance" onClick={restart}><RotateCcw size={13} /> Restart workflow</button> : <button className="workflow-advance" onClick={advance}>Advance stage <ChevronRight size={14} /></button>}
          </div>
        </div>
        <aside className="workflow-next-up">
          <div className="next-up-heading"><span>WORKFLOW CONTEXT</span><span className="workflow-context-badge">{activeSubmodule || 'Overview'}</span></div>
          <div className="next-context-card"><div className="next-context-mark"><Check size={14} /></div><div><b>{stageIndex === workflow.stages.length - 1 ? 'Ready for handoff' : 'Next milestone'}</b><span>{canAdvance ? workflow.stages[stageIndex + 1].name : workflow.handoff.title}</span></div></div>
          <p className="next-up-copy">{workflow.handoff.description}</p>
          <div className="next-up-stats"><div><span>Progress</span><b>{Math.round(((stageIndex + 1) / workflow.stages.length) * 100)}%</b></div><div className="next-up-progress"><span style={{ width: `${((stageIndex + 1) / workflow.stages.length) * 100}%` }} /></div></div>
          <button className="workflow-open-link" onClick={() => onNavigate(workflow.handoff.module, workflow.handoff.submodule)} disabled={!canOpenHandoff}>{canOpenHandoff ? 'Open linked workspace' : 'Linked workspace restricted'} <ArrowRight size={13} /></button>
        </aside>
      </div>
    </section>
  )
}
