export type WorkflowDefinition = {
  title: string
  subtitle: string
  stages: { name: string; description: string; tasks: string[] }[]
  handoff: { module: string; submodule: string; title: string; description: string }
}

export const workflowDefinitions: Record<string, WorkflowDefinition> = {
  organization: {
    title: 'Organization setup',
    subtitle: 'Keep your company structure, locations, and access in sync.',
    stages: [
      { name: 'Company profile', description: 'Set the organization-wide policies your teams share.', tasks: ['Confirm legal entity and fiscal calendar', 'Assign primary workspace owners', 'Set company-wide working hours'] },
      { name: 'Locations', description: 'Create branches and establish local operating details.', tasks: ['Verify headquarters address', 'Add regional branch contacts', 'Set local time zones'] },
      { name: 'Departments', description: 'Align teams to clear owners and reporting lines.', tasks: ['Review department leads', 'Assign employees to departments', 'Confirm approval delegations'] },
      { name: 'Roles & access', description: 'Give each person the right level of access.', tasks: ['Review role permissions', 'Audit privileged accounts', 'Invite new team members'] },
    ],
    handoff: { module: 'hrms', submodule: 'People', title: 'Open the people directory', description: 'Use your org chart to review employees and team assignments.' },
  },
  crm: {
    title: 'Lead to cash',
    subtitle: 'A shared path from first conversation to recognized revenue.',
    stages: [
      { name: 'Capture lead', description: 'Record a new prospect and establish ownership.', tasks: ['Add a verified business contact', 'Assign an account owner', 'Record the lead source'] },
      { name: 'Qualify', description: 'Confirm fit, needs, and a realistic opportunity value.', tasks: ['Document customer requirements', 'Confirm budget and decision maker', 'Set a close date'] },
      { name: 'Proposal', description: 'Prepare a quote that matches the customer’s scope.', tasks: ['Select products and services', 'Review pricing and discounts', 'Send the quotation for review'] },
      { name: 'Negotiation', description: 'Resolve final terms and secure agreement.', tasks: ['Capture customer feedback', 'Confirm contract terms', 'Get internal deal approval'] },
      { name: 'Closed won', description: 'Hand the signed deal to Finance for billing.', tasks: ['Attach the signed agreement', 'Confirm billing contact', 'Create the first customer invoice'] },
    ],
    handoff: { module: 'finance', submodule: 'Invoices', title: 'Continue in Finance', description: 'Create an invoice from the signed customer agreement.' },
  },
  hrms: {
    title: 'Employee lifecycle',
    subtitle: 'Connect a great first day to a healthy, productive employee journey.',
    stages: [
      { name: 'Recruit', description: 'Move a selected candidate from offer to accepted.', tasks: ['Confirm role and hiring manager', 'Record compensation range', 'Send and track the offer'] },
      { name: 'Onboard', description: 'Give new joiners everything they need to get started.', tasks: ['Collect signed employment documents', 'Set up equipment and system access', 'Schedule first-week introductions'] },
      { name: 'Time & leave', description: 'Keep availability, attendance, and time-off accurate.', tasks: ['Review attendance exceptions', 'Triage pending leave requests', 'Confirm team coverage'] },
      { name: 'Pay & grow', description: 'Close payroll confidently and support development.', tasks: ['Approve payroll changes', 'Review performance goals', 'Plan learning and growth check-ins'] },
    ],
    handoff: { module: 'work', submodule: 'Projects', title: 'Allocate people to work', description: 'Match available team members to active project needs.' },
  },
  work: {
    title: 'Project delivery',
    subtitle: 'Turn an approved scope into milestones, focused work, and a delivered outcome.',
    stages: [
      { name: 'Plan', description: 'Agree on scope, owners, budget, and success measures.', tasks: ['Confirm project brief and sponsor', 'Set milestones and target dates', 'Approve the project budget'] },
      { name: 'Staff', description: 'Assign the right people and reserve their capacity.', tasks: ['Review team availability', 'Assign milestone owners', 'Confirm resource allocation'] },
      { name: 'Deliver', description: 'Keep tasks, risks, and time entries current.', tasks: ['Triage blocked tasks', 'Review weekly timesheets', 'Update project risks'] },
      { name: 'Review', description: 'Validate the outcome and capture lessons learned.', tasks: ['Complete acceptance checklist', 'Reconcile actual project spend', 'Share the project retrospective'] },
    ],
    handoff: { module: 'finance', submodule: 'Expenses', title: 'Reconcile project spend', description: 'Review project expenses and compare actuals with budget.' },
  },
  finance: {
    title: 'Financial close',
    subtitle: 'Keep receivables, expenses, and payables moving through a clear review cycle.',
    stages: [
      { name: 'Capture', description: 'Collect invoices, receipts, and payment activity.', tasks: ['Import bank and payment activity', 'Match customer remittances', 'Collect missing expense receipts'] },
      { name: 'Review', description: 'Resolve exceptions and route items to the right approver.', tasks: ['Review overdue receivables', 'Code and approve expenses', 'Match vendor invoices to purchase orders'] },
      { name: 'Reconcile', description: 'Verify balances before preparing the close.', tasks: ['Reconcile bank accounts', 'Review accounts payable aging', 'Investigate unmatched transactions'] },
      { name: 'Close & report', description: 'Lock the period and share a trusted financial view.', tasks: ['Review final trial balance', 'Approve period close', 'Share the monthly reporting pack'] },
    ],
    handoff: { module: 'procurement', submodule: 'Purchase orders', title: 'Review purchasing commitments', description: 'Match payable invoices against the originating purchase order.' },
  },
  procurement: {
    title: 'Purchase to pay',
    subtitle: 'Route every request through budget checks, purchasing, receipt, and payment.',
    stages: [
      { name: 'Request', description: 'Capture what the team needs and why it is needed.', tasks: ['Describe the requested goods or service', 'Select the delivery location', 'Confirm the cost center'] },
      { name: 'Approve', description: 'Check budget and route the request to its approvers.', tasks: ['Verify available budget', 'Confirm vendor and quote', 'Collect manager approval'] },
      { name: 'Purchase & receive', description: 'Issue the order and confirm that the delivery is complete.', tasks: ['Send the purchase order to vendor', 'Track expected delivery', 'Record received quantities'] },
      { name: 'Match & pay', description: 'Match the invoice to the order before payment.', tasks: ['Match vendor invoice to PO', 'Resolve quantity or price differences', 'Release approved payment'] },
    ],
    handoff: { module: 'finance', submodule: 'Accounts payable', title: 'Continue in Accounts payable', description: 'Match the supplier invoice and schedule the payment.' },
  },
}
