'use client'

import { useState } from 'react'
import { ArrowLeft, ArrowRight, CalendarDays, Check, Clock3, Download, FileText, MessageSquare, ShieldCheck, UserRound, X, XCircle } from 'lucide-react'

export type ApprovalLine = { item: string; detail: string; quantity: string; unitPrice: string; total: string }
export type ApprovalRecord = {
  title: string
  detail: string
  amount: string
  type: string
  initials: string
  color: string
  requestId: string
  requester: string
  department: string
  submittedAt: string
  dueDate: string
  purpose: string
  lines: ApprovalLine[]
}

type Props = { approval: ApprovalRecord; onBack: () => void; onResolve: (title: string) => void }

export function ApprovalDetail({ approval, onBack, onResolve }: Props) {
  const [resolution, setResolution] = useState('')
  const [decisionMode, setDecisionMode] = useState<'reject' | 'changes' | null>(null)
  const [note, setNote] = useState('')
  const [validation, setValidation] = useState('')

  const decide = (result: string) => {
    if ((result === 'Rejected' || result === 'Changes requested') && !note.trim()) {
      setValidation('Add a short note so the requester knows what to do next.')
      return
    }
    setValidation('')
    setResolution(result)
    onResolve(approval.title)
  }

  return (
    <div className="approval-detail-screen">
      <div className="approval-detail-breadcrumb"><button onClick={onBack}><ArrowLeft size={15} /> Back to approvals</button><span>/</span><span>Request details</span></div>
      <div className="approval-detail-heading"><div><div className="eyebrow"><span className="eyebrow-dot" />{approval.requestId} <span className="approval-heading-separator">·</span> {approval.type}</div><h1>{approval.title}</h1><p>{approval.detail}</p></div><span className={`approval-state ${resolution ? 'approval-state-resolved' : ''}`}><i />{resolution || 'Awaiting your review'}</span></div>
      {resolution && <div className="approval-resolution-banner"><span><Check size={15} /></span><div><b>{resolution}</b><small>{resolution === 'Approved' ? 'The request has moved to the next step.' : resolution === 'Rejected' ? 'The request was declined and the requester was notified.' : 'The request was returned to its owner with your note.'}</small></div><button onClick={onBack}>Back to approvals <ArrowRight size={14} /></button></div>}
      <div className="approval-detail-layout">
        <div className="approval-detail-main">
          <section className="panel approval-info-panel"><div className="approval-section-heading"><div><span className="approval-section-icon"><FileText size={16} /></span><div><h2>Request summary</h2><p>Review the context and details before making a decision.</p></div></div><button className="approval-download"><Download size={14} /> Export</button></div><p className="approval-purpose">{approval.purpose}</p><div className="approval-meta-grid"><ApprovalMeta icon={UserRound} label="Requested by" value={approval.requester} /><ApprovalMeta icon={ShieldCheck} label="Department" value={approval.department} /><ApprovalMeta icon={CalendarDays} label="Submitted" value={approval.submittedAt} /><ApprovalMeta icon={Clock3} label="Decision due" value={approval.dueDate} /></div></section>
          <section className="panel approval-lines-panel"><div className="approval-section-heading"><div><span className="approval-section-icon"><FileText size={16} /></span><div><h2>{approval.type === 'People' ? 'Leave schedule' : approval.type === 'Finance' ? 'Expense breakdown' : 'Requested items'}</h2><p>{approval.lines.length} line{approval.lines.length === 1 ? '' : 's'} · Submitted with request</p></div></div><span className="approval-total-label">Total <b>{approval.amount}</b></span></div><div className="approval-lines-wrap"><table className="approval-lines-table"><thead><tr><th>DESCRIPTION</th><th>QTY</th><th>UNIT PRICE</th><th>TOTAL</th></tr></thead><tbody>{approval.lines.map((line) => <tr key={line.item}><td><b>{line.item}</b><small>{line.detail}</small></td><td>{line.quantity}</td><td>{line.unitPrice}</td><td><b>{line.total}</b></td></tr>)}</tbody><tfoot><tr><td colSpan={3}>Request total</td><td>{approval.amount}</td></tr></tfoot></table></div></section>
          <section className="panel approval-history-panel"><div className="approval-section-heading"><div><span className="approval-section-icon"><MessageSquare size={16} /></span><div><h2>Review activity</h2><p>Notes and handoffs on this request</p></div></div></div><div className="approval-history-row"><div className="approval-history-avatar">{approval.initials}</div><div><b>{approval.requester} <span>submitted this request</span></b><p>{approval.purpose}</p><small>{approval.submittedAt} · {approval.requestId}</small></div></div><div className="approval-history-row"><div className="approval-history-avatar approval-history-system"><Clock3 size={13} /></div><div><b>Approval assigned <span>to Alex Morgan</span></b><p>It is your turn to review this request.</p><small>Today · Waiting for your decision</small></div></div></section>
        </div>
        <aside className="approval-detail-aside">
          <section className="panel approval-decision-panel"><div className="approval-decision-heading"><span>DECISION</span><span className="approval-pending-label"><i /> Pending</span></div><h2>Review this request</h2><p>Check the details and approval policy before you continue.</p><div className="approval-route"><div className="approval-route-step approval-route-done"><span><Check size={12} /></span><div><b>Submitted</b><small>{approval.requester} · {approval.submittedAt}</small></div></div><div className="approval-route-connector" /><div className="approval-route-step approval-route-current"><span><UserRound size={12} /></span><div><b>Your review</b><small>Alex Morgan · In progress</small></div></div><div className="approval-route-connector" /><div className="approval-route-step"><span><FileText size={12} /></span><div><b>Next step</b><small>{approval.type === 'Procurement' ? 'Purchase order issue' : approval.type === 'People' ? 'People operations' : 'Finance processing'}</small></div></div></div>
            {!resolution ? <>
              {(decisionMode || validation) && <div className="approval-note-field"><label htmlFor="approval-note">{decisionMode === 'reject' ? 'Reason for rejection' : 'Note to requester'}</label><textarea id="approval-note" value={note} onChange={(event) => { setNote(event.target.value); setValidation('') }} placeholder="Add context for the requester..." rows={3} />{validation && <small role="alert">{validation}</small>}</div>}
              <div className="approval-decision-actions">{decisionMode ? <><button className="button-secondary" onClick={() => { setDecisionMode(null); setValidation('') }}>Cancel</button><button className="button-primary" onClick={() => decide(decisionMode === 'reject' ? 'Rejected' : 'Changes requested')}>{decisionMode === 'reject' ? <><XCircle size={14} /> Confirm rejection</> : <>Send back <ArrowRight size={14} /></>}</button></> : <><button className="button-secondary approval-reject-button" onClick={() => setDecisionMode('reject')}><X size={14} /> Reject</button><button className="button-secondary" onClick={() => setDecisionMode('changes')}>Request changes</button><button className="button-primary approval-approve-button" onClick={() => decide('Approved')}><Check size={15} /> Approve request</button></>}</div>
            </> : <div className="approval-decision-complete"><span><Check size={15} /></span><b>Decision recorded</b><small>{resolution} · {approval.requestId}</small></div>}
          </section>
          <div className="approval-policy-note"><ShieldCheck size={15} /><div><b>Approval policy</b><span>Decisions are recorded in the request activity and notify the requester.</span></div></div>
        </aside>
      </div>
    </div>
  )
}

function ApprovalMeta({ icon: Icon, label, value }: { icon: typeof UserRound; label: string; value: string }) { return <div className="approval-meta-item"><Icon size={14} /><span>{label}</span><b>{value}</b></div> }
