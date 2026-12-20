// Deterministic local preview fixtures matching server/shared/prisma models and enums.
// Every record contains only fields defined in its corresponding backend model,
// uses valid backend enum values, valid UUIDv4 identifiers, and resolvable references.
// This dataset is strictly for local UI preview and demonstration.

import type { SchemaEntity } from '../types/schema-types'

export type RecordValue = string | number | boolean | null
export type EntityRecord = Record<string, RecordValue>
export type MockDataset = Record<string, EntityRecord[]>

/** Deterministic UUIDv4-shaped identifier for preview fixtures. */
function makeUuid(group: number, index: number): string {
  const g = group.toString(16).padStart(4, '0')
  const n = index.toString(16).padStart(12, '0')
  return `a000${g}-0000-4000-8000-${n}`
}

const D = {
  jan01: '2026-01-01T00:00:00.000Z',
  jan15: '2026-01-15T09:00:00.000Z',
  feb01: '2026-02-01T00:00:00.000Z',
  mar01: '2026-03-01T00:00:00.000Z',
  jun30: '2026-06-30T23:59:59.000Z',
  nov01: '2026-11-01T09:00:00.000Z',
  nov10: '2026-11-10T10:30:00.000Z',
  nov15: '2026-11-15T14:00:00.000Z',
  nov20: '2026-11-20T09:00:00.000Z',
  nov30: '2026-11-30T23:59:59.000Z',
  dec01: '2026-12-01T08:30:00.000Z',
  dec05: '2026-12-05T11:15:00.000Z',
  dec08: '2026-12-08T09:05:00.000Z',
  dec10: '2026-12-10T13:45:00.000Z',
  dec12: '2026-12-12T16:00:00.000Z',
  dec15: '2026-12-15T09:00:00.000Z',
  dec16: '2026-12-16T10:00:00.000Z',
  dec17: '2026-12-17T08:45:00.000Z',
  dec18: '2026-12-18T14:20:00.000Z',
  dec19: '2026-12-19T09:30:00.000Z',
  dec22: '2026-12-22T17:00:00.000Z',
  dec28: '2026-12-28T17:00:00.000Z',
  dec31: '2026-12-31T23:59:59.000Z',
  jan27: '2027-01-15T17:00:00.000Z',
  mar27: '2027-03-31T23:59:59.000Z',
} as const

// Core Auth & Shared IDs
const ORG_1 = makeUuid(1, 1)
const ORG_2 = makeUuid(1, 2)
const ORG_3 = makeUuid(1, 3)

const USER_1 = makeUuid(2, 1)
const USER_2 = makeUuid(2, 2)
const USER_3 = makeUuid(2, 3)
const USER_4 = makeUuid(2, 4)

const ROLE_1 = makeUuid(3, 1)
const ROLE_2 = makeUuid(3, 2)
const ROLE_3 = makeUuid(3, 3)

const PERM_1 = makeUuid(4, 1)
const PERM_2 = makeUuid(4, 2)
const PERM_3 = makeUuid(4, 3)
const PERM_4 = makeUuid(4, 4)

const ORGM_1 = makeUuid(5, 1)
const ORGM_2 = makeUuid(5, 2)
const ORGM_3 = makeUuid(5, 3)

const COMP_1 = makeUuid(6, 1)
const COMP_2 = makeUuid(6, 2)
const COMP_3 = makeUuid(6, 3)

const CM_1 = makeUuid(7, 1)
const CM_2 = makeUuid(7, 2)
const CM_3 = makeUuid(7, 3)

// Business Partners
const BP_CUST_1 = makeUuid(8, 1)
const BP_CUST_2 = makeUuid(8, 2)
const BP_SUP_1 = makeUuid(8, 3)
const BP_BOTH_1 = makeUuid(8, 4)

// HCM
const DEPT_1 = makeUuid(10, 1)
const DEPT_2 = makeUuid(10, 2)
const DEPT_3 = makeUuid(10, 3)

const LOC_1 = makeUuid(11, 1)
const LOC_2 = makeUuid(11, 2)
const LOC_3 = makeUuid(11, 3)

const EMP_1 = makeUuid(12, 1)
const EMP_2 = makeUuid(12, 2)
const EMP_3 = makeUuid(12, 3)
const EMP_4 = makeUuid(12, 4)

const LT_1 = makeUuid(13, 1)
const LT_2 = makeUuid(13, 2)
const LT_3 = makeUuid(13, 3)

const PRUN_1 = makeUuid(14, 1)
const PRUN_2 = makeUuid(14, 2)

const JOB_1 = makeUuid(15, 1)
const JOB_2 = makeUuid(15, 2)
const JOB_3 = makeUuid(15, 3)

const APP_1 = makeUuid(16, 1)
const APP_2 = makeUuid(16, 2)
const APP_3 = makeUuid(16, 3)

// Finance
const COA_1 = makeUuid(20, 1)
const COA_2 = makeUuid(20, 2)

const ACC_CASH = makeUuid(21, 1)
const ACC_AR = makeUuid(21, 2)
const ACC_AP = makeUuid(21, 3)
const ACC_REV = makeUuid(21, 4)
const ACC_EXP = makeUuid(21, 5)

const FP_1 = makeUuid(22, 1)
const FP_2 = makeUuid(22, 2)
const FP_3 = makeUuid(22, 3)

const JE_1 = makeUuid(23, 1)
const JE_2 = makeUuid(23, 2)
const JE_3 = makeUuid(23, 3)

const BA_1 = makeUuid(24, 1)
const BA_2 = makeUuid(24, 2)

const BR_1 = makeUuid(25, 1)
const BR_2 = makeUuid(25, 2)

const SI_1 = makeUuid(26, 1)
const SI_2 = makeUuid(26, 2)
const SI_3 = makeUuid(26, 3)

const CI_1 = makeUuid(27, 1)
const CI_2 = makeUuid(27, 2)
const CI_3 = makeUuid(27, 3)

// Controlling
const PC_1 = makeUuid(30, 1)
const PC_2 = makeUuid(30, 2)
const PC_3 = makeUuid(30, 3)

const CC_1 = makeUuid(31, 1)
const CC_2 = makeUuid(31, 2)
const CC_3 = makeUuid(31, 3)

const IO_1 = makeUuid(32, 1)
const IO_2 = makeUuid(32, 2)
const IO_3 = makeUuid(32, 3)

const BUD_1 = makeUuid(33, 1)
const BUD_2 = makeUuid(33, 2)

const AR_1 = makeUuid(34, 1)
const AR_2 = makeUuid(34, 2)

const CAR_1 = makeUuid(35, 1)
const CAR_2 = makeUuid(35, 2)

const PS_1 = makeUuid(36, 1)
const PS_2 = makeUuid(36, 2)
const PS_3 = makeUuid(36, 3)

// Material Management
const UOM_1 = makeUuid(40, 1)
const UOM_2 = makeUuid(40, 2)
const UOM_3 = makeUuid(40, 3)

const MAT_FIN = makeUuid(41, 1)
const MAT_RAW1 = makeUuid(41, 2)
const MAT_RAW2 = makeUuid(41, 3)
const MAT_SEMI = makeUuid(41, 4)

const WH_1 = makeUuid(42, 1)
const WH_2 = makeUuid(42, 2)
const WH_3 = makeUuid(42, 3)

const REQ_1 = makeUuid(43, 1)
const REQ_2 = makeUuid(43, 2)
const REQ_3 = makeUuid(43, 3)

const REQL_1 = makeUuid(44, 1)
const REQL_2 = makeUuid(44, 2)
const REQL_3 = makeUuid(44, 3)

const PO_1 = makeUuid(45, 1)
const PO_2 = makeUuid(45, 2)
const PO_3 = makeUuid(45, 3)

const POL_1 = makeUuid(46, 1)
const POL_2 = makeUuid(46, 2)
const POL_3 = makeUuid(46, 3)

const GR_1 = makeUuid(47, 1)
const GR_2 = makeUuid(47, 2)

const GRL_1 = makeUuid(48, 1)
const GRL_2 = makeUuid(48, 2)

// Production Planning
const BOM_1 = makeUuid(50, 1)
const BOM_2 = makeUuid(50, 2)

const BOMC_1 = makeUuid(51, 1)
const BOMC_2 = makeUuid(51, 2)

const RTG_1 = makeUuid(52, 1)
const RTG_2 = makeUuid(52, 2)

const RTGO_1 = makeUuid(53, 1)
const RTGO_2 = makeUuid(53, 2)
const RTGO_3 = makeUuid(53, 3)

const PRO_1 = makeUuid(54, 1)
const PRO_2 = makeUuid(54, 2)
const PRO_3 = makeUuid(54, 3)

const PROC_1 = makeUuid(55, 1)
const PROC_2 = makeUuid(55, 2)
const PROC_3 = makeUuid(55, 3)

const PCON_1 = makeUuid(56, 1)
const PCON_2 = makeUuid(56, 2)

// Project Management
const PRJ_1 = makeUuid(60, 1)
const PRJ_2 = makeUuid(60, 2)
const PRJ_3 = makeUuid(60, 3)

const WBS_1 = makeUuid(61, 1)
const WBS_2 = makeUuid(61, 2)
const WBS_3 = makeUuid(61, 3)

const PACT_1 = makeUuid(62, 1)
const PACT_2 = makeUuid(62, 2)
const PACT_3 = makeUuid(62, 3)

const PBUD_1 = makeUuid(63, 1)
const PBUD_2 = makeUuid(63, 2)

// Sales & Distribution
const LEAD_1 = makeUuid(70, 1)
const LEAD_2 = makeUuid(70, 2)
const LEAD_3 = makeUuid(70, 3)

const OPP_1 = makeUuid(71, 1)
const OPP_2 = makeUuid(71, 2)
const OPP_3 = makeUuid(71, 3)

const QT_1 = makeUuid(72, 1)
const QT_2 = makeUuid(72, 2)
const QT_3 = makeUuid(72, 3)

const SO_1 = makeUuid(73, 1)
const SO_2 = makeUuid(73, 2)
const SO_3 = makeUuid(73, 3)

export const initialMockData: MockDataset = {
  // === AUTH ===
  UserProfile: [
    { id: USER_1, displayName: 'Alex Morgan', avatarPath: '/avatars/alex-morgan.png', createdAt: D.jan01, updatedAt: D.dec18 },
    { id: USER_2, displayName: 'Priya Sharma', avatarPath: '/avatars/priya-sharma.png', createdAt: D.jan15, updatedAt: D.dec17 },
    { id: USER_3, displayName: 'Jamie Chen', avatarPath: '/avatars/jamie-chen.png', createdAt: D.feb01, updatedAt: D.dec15 },
    { id: USER_4, displayName: 'Marcus Lee', avatarPath: null, createdAt: D.mar01, updatedAt: D.dec12 },
  ],
  Organization: [
    { id: ORG_1, name: 'Northstar Group', slug: 'northstar-group', status: 'ACTIVE', createdAt: D.jan01, updatedAt: D.dec19 },
    { id: ORG_2, name: 'Aperture Holdings', slug: 'aperture-holdings', status: 'ACTIVE', createdAt: D.feb01, updatedAt: D.dec10 },
    { id: ORG_3, name: 'Meridian Ventures', slug: 'meridian-ventures', status: 'SUSPENDED', createdAt: D.mar01, updatedAt: D.dec01 },
  ],
  Role: [
    { id: ROLE_1, organizationId: ORG_1, name: 'Organization Administrator', scope: 'ORGANIZATION', createdAt: D.jan01, updatedAt: D.dec10 },
    { id: ROLE_2, organizationId: ORG_1, name: 'Finance Controller', scope: 'COMPANY', createdAt: D.jan15, updatedAt: D.dec12 },
    { id: ROLE_3, organizationId: ORG_1, name: 'Operations Manager', scope: 'COMPANY', createdAt: D.feb01, updatedAt: D.dec15 },
  ],
  Permission: [
    { id: PERM_1, code: 'finance.invoices.manage', module: 'Finance & accounting', description: 'Create, post, and settle customer and supplier invoices.' },
    { id: PERM_2, code: 'hcm.employees.read', module: 'Human capital', description: 'View employee directory records and department assignments.' },
    { id: PERM_3, code: 'mm.purchase_orders.approve', module: 'Material management', description: 'Review and approve outgoing supplier purchase orders.' },
    { id: PERM_4, code: 'auth.roles.assign', module: 'Access & organization', description: 'Assign roles to organization and company members.' },
  ],
  RolePermission: [
    { roleId: ROLE_1, permissionId: PERM_1 },
    { roleId: ROLE_1, permissionId: PERM_4 },
    { roleId: ROLE_2, permissionId: PERM_1 },
    { roleId: ROLE_3, permissionId: PERM_3 },
  ],
  OrganizationMember: [
    { id: ORGM_1, organizationId: ORG_1, userId: USER_1, status: 'ACTIVE', createdAt: D.jan01, updatedAt: D.dec18 },
    { id: ORGM_2, organizationId: ORG_1, userId: USER_2, status: 'ACTIVE', createdAt: D.jan15, updatedAt: D.dec16 },
    { id: ORGM_3, organizationId: ORG_1, userId: USER_3, status: 'INVITED', createdAt: D.dec10, updatedAt: D.dec17 },
  ],
  CompanyMember: [
    { id: CM_1, organizationId: ORG_1, companyId: COMP_1, organizationMemberId: ORGM_1, status: 'ACTIVE', createdAt: D.jan01 },
    { id: CM_2, organizationId: ORG_1, companyId: COMP_1, organizationMemberId: ORGM_2, status: 'ACTIVE', createdAt: D.jan15 },
    { id: CM_3, organizationId: ORG_1, companyId: COMP_2, organizationMemberId: ORGM_3, status: 'INVITED', createdAt: D.dec10 },
  ],
  OrganizationRoleAssignment: [
    { id: makeUuid(9, 1), organizationId: ORG_1, organizationMemberId: ORGM_1, roleId: ROLE_1, createdAt: D.jan01 },
    { id: makeUuid(9, 2), organizationId: ORG_1, organizationMemberId: ORGM_2, roleId: ROLE_2, createdAt: D.jan15 },
  ],
  CompanyRoleAssignment: [
    { id: makeUuid(9, 3), organizationId: ORG_1, companyMemberId: CM_1, roleId: ROLE_2, createdAt: D.jan01 },
    { id: makeUuid(9, 4), organizationId: ORG_1, companyMemberId: CM_2, roleId: ROLE_3, createdAt: D.jan15 },
  ],

  // === SHARED ===
  Company: [
    { id: COMP_1, organizationId: ORG_1, code: 'NS-US', name: 'Northstar Industries US', slug: 'northstar-us', location: 'San Francisco, United States', createdAt: D.jan01, updatedAt: D.dec18 },
    { id: COMP_2, organizationId: ORG_1, code: 'NS-UK', name: 'Northstar Systems UK', slug: 'northstar-uk', location: 'London, United Kingdom', createdAt: D.feb01, updatedAt: D.dec15 },
    { id: COMP_3, organizationId: ORG_2, code: 'AP-SG', name: 'Aperture APAC Pte Ltd', slug: 'aperture-apac', location: 'Singapore', createdAt: D.mar01, updatedAt: D.dec10 },
  ],
  BusinessPartner: [
    { id: BP_CUST_1, companyId: COMP_1, code: 'BP-1001', name: 'Aperture Labs', type: 'CUSTOMER', email: 'accounts@aperturelabs.example', isActive: true, createdAt: D.jan15 },
    { id: BP_CUST_2, companyId: COMP_1, code: 'BP-1002', name: 'Verde Financial', type: 'CUSTOMER', email: 'billing@verdefinancial.example', isActive: true, createdAt: D.feb01 },
    { id: BP_SUP_1, companyId: COMP_1, code: 'BP-2001', name: 'Pacific Precision Supply', type: 'SUPPLIER', email: 'orders@pacificprecision.example', isActive: true, createdAt: D.feb01 },
    { id: BP_BOTH_1, companyId: COMP_1, code: 'BP-3001', name: 'Meridian Components', type: 'BOTH', email: 'finance@meridiancomp.example', isActive: true, createdAt: D.mar01 },
  ],

  // === HCM ===
  Department: [
    { id: DEPT_1, companyId: COMP_1, code: 'ENG', name: 'Engineering & Product', isActive: true, createdAt: D.jan01 },
    { id: DEPT_2, companyId: COMP_1, code: 'FIN', name: 'Finance & Controlling', isActive: true, createdAt: D.jan01 },
    { id: DEPT_3, companyId: COMP_1, code: 'OPS', name: 'Supply Chain & Operations', isActive: true, createdAt: D.jan15 },
  ],
  WorkLocation: [
    { id: LOC_1, companyId: COMP_1, code: 'SFO-HQ', name: 'San Francisco Headquarters', address: '450 Market Street, San Francisco, CA', latitude: 37.7908, longitude: -122.3989, radiusMeters: 150, isActive: true, createdAt: D.jan01 },
    { id: LOC_2, companyId: COMP_1, code: 'AUS-PLT', name: 'Austin Assembly Plant', address: '1800 Industrial Parkway, Austin, TX', latitude: 30.2672, longitude: -97.7431, radiusMeters: 250, isActive: true, createdAt: D.feb01 },
    { id: LOC_3, companyId: COMP_2, code: 'LDN-OFF', name: 'London Commercial Office', address: '22 Bishopsgate, London, EC2N', latitude: 51.5145, longitude: -0.0825, radiusMeters: 120, isActive: true, createdAt: D.mar01 },
  ],
  Employee: [
    { id: EMP_1, companyId: COMP_1, departmentId: DEPT_1, userProfileId: USER_1, employeeNumber: 'EMP-1001', firstName: 'Alex', lastName: 'Morgan', email: 'alex.morgan@northstar.example', phone: '+1 415 555 0101', hireDate: D.jan01, status: 'ACTIVE', createdAt: D.jan01 },
    { id: EMP_2, companyId: COMP_1, departmentId: DEPT_2, userProfileId: USER_2, employeeNumber: 'EMP-1002', firstName: 'Priya', lastName: 'Sharma', email: 'priya.sharma@northstar.example', phone: '+1 415 555 0102', hireDate: D.jan15, status: 'ACTIVE', createdAt: D.jan15 },
    { id: EMP_3, companyId: COMP_1, departmentId: DEPT_3, userProfileId: USER_3, employeeNumber: 'EMP-1003', firstName: 'Jamie', lastName: 'Chen', email: 'jamie.chen@northstar.example', phone: '+1 415 555 0103', hireDate: D.feb01, status: 'ON_LEAVE', createdAt: D.feb01 },
    { id: EMP_4, companyId: COMP_1, departmentId: DEPT_1, userProfileId: USER_4, employeeNumber: 'EMP-1004', firstName: 'Marcus', lastName: 'Lee', email: 'marcus.lee@northstar.example', phone: '+1 512 555 0104', hireDate: D.dec01, status: 'ACTIVE', createdAt: D.dec01 },
  ],
  AttendanceEvent: [
    { id: makeUuid(17, 1), companyId: COMP_1, employeeId: EMP_1, workLocationId: LOC_1, eventType: 'CHECK_IN', occurredAt: D.dec18, latitude: 37.7909, longitude: -122.3988, accuracyMeters: 12.5, distanceFromLocation: 18.2, verificationStatus: 'VERIFIED', note: 'Morning shift check-in', createdAt: D.dec18 },
    { id: makeUuid(17, 2), companyId: COMP_1, employeeId: EMP_2, workLocationId: LOC_1, eventType: 'CHECK_IN', occurredAt: D.dec19, latitude: 37.7911, longitude: -122.3991, accuracyMeters: 15.0, distanceFromLocation: 32.4, verificationStatus: 'VERIFIED', note: null, createdAt: D.dec19 },
    { id: makeUuid(17, 3), companyId: COMP_1, employeeId: EMP_4, workLocationId: LOC_2, eventType: 'CHECK_OUT', occurredAt: D.dec17, latitude: 30.2689, longitude: -97.7455, accuracyMeters: 28.0, distanceFromLocation: 285.0, verificationStatus: 'OUTSIDE_GEOFENCE', note: 'Departed from east gate lot', createdAt: D.dec17 },
  ],
  LeaveType: [
    { id: LT_1, companyId: COMP_1, code: 'ANNUAL', name: 'Annual Paid Leave', isPaid: true, isActive: true, createdAt: D.jan01 },
    { id: LT_2, companyId: COMP_1, code: 'SICK', name: 'Medical & Sick Leave', isPaid: true, isActive: true, createdAt: D.jan01 },
    { id: LT_3, companyId: COMP_1, code: 'UNPAID', name: 'Unpaid Personal Leave', isPaid: false, isActive: true, createdAt: D.jan01 },
  ],
  LeaveRequest: [
    { id: makeUuid(18, 1), companyId: COMP_1, employeeId: EMP_3, leaveTypeId: LT_1, startsOn: D.dec15, endsOn: D.dec22, reason: 'Year-end family travel', status: 'APPROVED', reviewedAt: D.dec08, createdAt: D.dec01 },
    { id: makeUuid(18, 2), companyId: COMP_1, employeeId: EMP_4, leaveTypeId: LT_2, startsOn: D.dec28, endsOn: D.dec28, reason: 'Scheduled dental appointment', status: 'PENDING', reviewedAt: null, createdAt: D.dec18 },
    { id: makeUuid(18, 3), companyId: COMP_1, employeeId: EMP_2, leaveTypeId: LT_1, startsOn: D.jan27, endsOn: D.jan27, reason: 'Personal day request', status: 'PENDING', reviewedAt: null, createdAt: D.dec19 },
  ],
  OnboardingTask: [
    { id: makeUuid(19, 1), employeeId: EMP_4, title: 'Provision laptop and security keys', description: 'Issue MacBook Pro and enroll hardware MFA token.', dueAt: D.dec15, completedAt: D.dec12, status: 'COMPLETED', createdAt: D.dec01 },
    { id: makeUuid(19, 2), employeeId: EMP_4, title: 'Complete workplace safety orientation', description: 'Review plant safety protocol and sign acknowledgment.', dueAt: D.dec22, completedAt: null, status: 'PENDING', createdAt: D.dec01 },
    { id: makeUuid(19, 3), employeeId: EMP_4, title: 'Enroll in payroll and benefits', description: 'Submit tax withholding forms and health plan election.', dueAt: D.dec28, completedAt: null, status: 'PENDING', createdAt: D.dec01 },
  ],
  PayrollRun: [
    { id: PRUN_1, companyId: COMP_1, code: 'PR-2026-11', periodStart: D.nov01, periodEnd: D.nov30, status: 'PAID', createdAt: D.nov30 },
    { id: PRUN_2, companyId: COMP_1, code: 'PR-2026-12', periodStart: D.dec01, periodEnd: D.dec31, status: 'DRAFT', createdAt: D.dec18 },
  ],
  PayrollLine: [
    { id: makeUuid(19, 4), payrollRunId: PRUN_1, employeeId: EMP_1, grossPay: 14500, deductions: 3480, netPay: 11020, currencyCode: 'USD' },
    { id: makeUuid(19, 5), payrollRunId: PRUN_1, employeeId: EMP_2, grossPay: 12200, deductions: 2928, netPay: 9272, currencyCode: 'USD' },
    { id: makeUuid(19, 6), payrollRunId: PRUN_2, employeeId: EMP_4, grossPay: 9800, deductions: 2254, netPay: 7546, currencyCode: 'USD' },
  ],
  JobOpening: [
    { id: JOB_1, companyId: COMP_1, departmentId: DEPT_1, title: 'Senior Systems Engineer', description: 'Lead distributed ERP services and database reliability.', status: 'OPEN', openedAt: D.nov10, closedAt: null },
    { id: JOB_2, companyId: COMP_1, departmentId: DEPT_2, title: 'FP&A Financial Analyst', description: 'Own quarterly forecasting and variance reporting.', status: 'OPEN', openedAt: D.dec01, closedAt: null },
    { id: JOB_3, companyId: COMP_1, departmentId: DEPT_3, title: 'Materials Planner', description: 'Coordinate supplier lead times and safety stock.', status: 'CLOSED', openedAt: D.nov01, closedAt: D.dec10 },
  ],
  Applicant: [
    { id: APP_1, companyId: COMP_1, fullName: 'Jordan Patel', email: 'jordan.patel@candidate.example', phone: '+1 650 555 0141', createdAt: D.nov15 },
    { id: APP_2, companyId: COMP_1, fullName: 'Elena Alvarez', email: 'elena.alvarez@candidate.example', phone: '+1 212 555 0188', createdAt: D.dec05 },
    { id: APP_3, companyId: COMP_1, fullName: 'Noah Lindholm', email: 'noah.lindholm@candidate.example', phone: '+1 312 555 0129', createdAt: D.dec12 },
  ],
  JobApplication: [
    { id: makeUuid(19, 7), jobOpeningId: JOB_1, applicantId: APP_1, status: 'INTERVIEW', appliedAt: D.nov15 },
    { id: makeUuid(19, 8), jobOpeningId: JOB_2, applicantId: APP_2, status: 'OFFERED', appliedAt: D.dec05 },
    { id: makeUuid(19, 9), jobOpeningId: JOB_3, applicantId: APP_3, status: 'HIRED', appliedAt: D.dec12 },
  ],

  // === FINANCE & ACCOUNTING ===
  ChartOfAccounts: [
    { id: COA_1, companyId: COMP_1, code: 'US-GAAP', name: 'Northstar US Operating Chart', createdAt: D.jan01 },
    { id: COA_2, companyId: COMP_2, code: 'UK-FRS', name: 'Northstar UK Statutory Chart', createdAt: D.feb01 },
  ],
  Account: [
    { id: ACC_CASH, chartOfAccountsId: COA_1, code: '1010', name: 'Operating Cash — USD', type: 'ASSET', normalBalance: 'DEBIT', isActive: true, createdAt: D.jan01 },
    { id: ACC_AR, chartOfAccountsId: COA_1, code: '1200', name: 'Accounts Receivable — Trade', type: 'ASSET', normalBalance: 'DEBIT', isActive: true, createdAt: D.jan01 },
    { id: ACC_AP, chartOfAccountsId: COA_1, code: '2000', name: 'Accounts Payable — Trade', type: 'LIABILITY', normalBalance: 'CREDIT', isActive: true, createdAt: D.jan01 },
    { id: ACC_REV, chartOfAccountsId: COA_1, code: '4000', name: 'Product Sales Revenue', type: 'REVENUE', normalBalance: 'CREDIT', isActive: true, createdAt: D.jan01 },
    { id: ACC_EXP, chartOfAccountsId: COA_1, code: '5100', name: 'Component & Material Expense', type: 'EXPENSE', normalBalance: 'DEBIT', isActive: true, createdAt: D.jan01 },
  ],
  FiscalPeriod: [
    { id: FP_1, companyId: COMP_1, name: 'FY2026 — November', startsOn: D.nov01, endsOn: D.nov30, status: 'CLOSED', createdAt: D.jan01 },
    { id: FP_2, companyId: COMP_1, name: 'FY2026 — December', startsOn: D.dec01, endsOn: D.dec31, status: 'OPEN', createdAt: D.jan01 },
    { id: FP_3, companyId: COMP_1, name: 'FY2027 — Q1', startsOn: D.jan27, endsOn: D.mar27, status: 'OPEN', createdAt: D.dec01 },
  ],
  JournalEntry: [
    { id: JE_1, companyId: COMP_1, fiscalPeriodId: FP_2, entryNumber: 'JE-2026-0412', entryDate: D.dec10, type: 'MANUAL', status: 'POSTED', description: 'Record December equipment lease accrual', currencyCode: 'USD', createdAt: D.dec10, postedAt: D.dec10 },
    { id: JE_2, companyId: COMP_1, fiscalPeriodId: FP_2, entryNumber: 'JE-2026-0413', entryDate: D.dec15, type: 'CUSTOMER_INVOICE', status: 'POSTED', description: 'Customer invoice revenue recognition — Aperture Labs', currencyCode: 'USD', createdAt: D.dec15, postedAt: D.dec15 },
    { id: JE_3, companyId: COMP_1, fiscalPeriodId: FP_2, entryNumber: 'JE-2026-0414', entryDate: D.dec18, type: 'SUPPLIER_INVOICE', status: 'DRAFT', description: 'Pending supplier bill entry — Pacific Precision', currencyCode: 'USD', createdAt: D.dec18, postedAt: null },
  ],
  JournalLine: [
    { id: makeUuid(28, 1), journalEntryId: JE_1, accountId: ACC_EXP, costCenterId: CC_1, profitCenterId: PC_1, internalOrderId: IO_1, profitabilitySegmentId: PS_1, wbsElementId: WBS_1, lineNumber: 1, description: 'Lease expense allocation', debit: 18500, credit: 0 },
    { id: makeUuid(28, 2), journalEntryId: JE_1, accountId: ACC_CASH, costCenterId: CC_1, profitCenterId: PC_1, internalOrderId: null, profitabilitySegmentId: null, wbsElementId: null, lineNumber: 2, description: 'Operating cash disbursement', debit: 0, credit: 18500 },
    { id: makeUuid(28, 3), journalEntryId: JE_2, accountId: ACC_AR, costCenterId: null, profitCenterId: PC_1, internalOrderId: null, profitabilitySegmentId: PS_1, wbsElementId: null, lineNumber: 1, description: 'Trade receivable booking', debit: 42600, credit: 0 },
    { id: makeUuid(28, 4), journalEntryId: JE_2, accountId: ACC_REV, costCenterId: null, profitCenterId: PC_1, internalOrderId: null, profitabilitySegmentId: PS_1, wbsElementId: null, lineNumber: 2, description: 'Product sales revenue', debit: 0, credit: 42600 },
  ],
  BankAccount: [
    { id: BA_1, companyId: COMP_1, accountId: ACC_CASH, name: 'Silicon Valley Operating Checking', bankName: 'First Republic Commercial', lastFourDigits: '4821', currencyCode: 'USD', isActive: true, createdAt: D.jan01 },
    { id: BA_2, companyId: COMP_1, accountId: ACC_CASH, name: 'Payroll Disbursement Reserve', bankName: 'Mercury Treasury', lastFourDigits: '9014', currencyCode: 'USD', isActive: true, createdAt: D.feb01 },
  ],
  BankReconciliation: [
    { id: BR_1, bankAccountId: BA_1, statementDate: D.nov30, statementBalance: 384250.5, status: 'COMPLETED', completedAt: D.dec05, createdAt: D.dec01 },
    { id: BR_2, bankAccountId: BA_1, statementDate: D.dec18, statementBalance: 412890.0, status: 'IN_PROGRESS', completedAt: null, createdAt: D.dec18 },
  ],
  BankTransaction: [
    { id: makeUuid(28, 5), bankAccountId: BA_1, journalEntryId: JE_2, reconciliationId: BR_1, transactionDate: D.dec15, type: 'MONEY_IN', amount: 42600, description: 'ACH receipt — Aperture Labs', isReconciled: true },
    { id: makeUuid(28, 6), bankAccountId: BA_1, journalEntryId: JE_1, reconciliationId: BR_1, transactionDate: D.dec10, type: 'MONEY_OUT', amount: 18500, description: 'Wire payment — Facility lease', isReconciled: true },
    { id: makeUuid(28, 7), bankAccountId: BA_2, journalEntryId: null, reconciliationId: null, transactionDate: D.dec18, type: 'MONEY_OUT', amount: 35, description: 'Monthly account maintenance fee', isReconciled: false },
  ],
  SupplierInvoice: [
    { id: SI_1, companyId: COMP_1, supplierId: BP_SUP_1, journalEntryId: JE_3, invoiceNumber: 'SI-2026-088', supplierInvoiceNumber: 'PPS-4410', invoiceDate: D.dec05, dueDate: D.jan27, status: 'POSTED', currencyCode: 'USD', totalAmount: 14800, createdAt: D.dec05 },
    { id: SI_2, companyId: COMP_1, supplierId: BP_BOTH_1, journalEntryId: null, invoiceNumber: 'SI-2026-089', supplierInvoiceNumber: 'MC-9021', invoiceDate: D.nov15, dueDate: D.dec15, status: 'PAID', currencyCode: 'USD', totalAmount: 9240, createdAt: D.nov15 },
    { id: SI_3, companyId: COMP_1, supplierId: BP_SUP_1, journalEntryId: null, invoiceNumber: 'SI-2026-090', supplierInvoiceNumber: 'PPS-4492', invoiceDate: D.dec18, dueDate: D.jan27, status: 'DRAFT', currencyCode: 'USD', totalAmount: 6350, createdAt: D.dec18 },
  ],
  SupplierInvoiceLine: [
    { id: makeUuid(28, 8), supplierInvoiceId: SI_1, accountId: ACC_EXP, lineNumber: 1, description: 'CNC aluminum housing batch', amount: 13600, taxAmount: 1200 },
    { id: makeUuid(28, 9), supplierInvoiceId: SI_2, accountId: ACC_EXP, lineNumber: 1, description: 'Control board assembly kits', amount: 8500, taxAmount: 740 },
    { id: makeUuid(28, 10), supplierInvoiceId: SI_3, accountId: ACC_EXP, lineNumber: 1, description: 'Protective packaging pallets', amount: 5850, taxAmount: 500 },
  ],
  SupplierPayment: [
    { id: makeUuid(28, 11), supplierInvoiceId: SI_2, journalEntryId: JE_1, bankAccountId: BA_1, paymentNumber: 'SP-2026-041', paymentDate: D.dec10, method: 'BANK_TRANSFER', status: 'POSTED', amount: 9240, createdAt: D.dec10 },
    { id: makeUuid(28, 12), supplierInvoiceId: SI_1, journalEntryId: null, bankAccountId: BA_1, paymentNumber: 'SP-2026-042', paymentDate: D.dec19, method: 'BANK_TRANSFER', status: 'DRAFT', amount: 14800, createdAt: D.dec19 },
  ],
  CustomerInvoice: [
    { id: CI_1, companyId: COMP_1, customerId: BP_CUST_1, salesOrderId: SO_1, journalEntryId: JE_2, invoiceNumber: 'CI-2026-214', invoiceDate: D.dec10, dueDate: D.jan27, status: 'PARTIALLY_PAID', currencyCode: 'USD', totalAmount: 42600, createdAt: D.dec10 },
    { id: CI_2, companyId: COMP_1, customerId: BP_CUST_2, salesOrderId: SO_2, journalEntryId: null, invoiceNumber: 'CI-2026-215', invoiceDate: D.dec15, dueDate: D.jan27, status: 'POSTED', currencyCode: 'USD', totalAmount: 28400, createdAt: D.dec15 },
    { id: CI_3, companyId: COMP_1, customerId: BP_CUST_1, salesOrderId: null, journalEntryId: null, invoiceNumber: 'CI-2026-216', invoiceDate: D.dec19, dueDate: D.jan27, status: 'DRAFT', currencyCode: 'USD', totalAmount: 15200, createdAt: D.dec19 },
  ],
  CustomerInvoiceLine: [
    { id: makeUuid(28, 13), customerInvoiceId: CI_1, accountId: ACC_REV, lineNumber: 1, description: 'Industrial Gateway Unit X4 (12 units)', amount: 39600, taxAmount: 3000 },
    { id: makeUuid(28, 14), customerInvoiceId: CI_2, accountId: ACC_REV, lineNumber: 1, description: 'Annual maintenance & telemetry plan', amount: 26200, taxAmount: 2200 },
  ],
  CustomerReceipt: [
    { id: makeUuid(28, 15), customerInvoiceId: CI_1, journalEntryId: JE_2, bankAccountId: BA_1, receiptNumber: 'CR-2026-109', receiptDate: D.dec15, method: 'BANK_TRANSFER', status: 'POSTED', amount: 21300, createdAt: D.dec15 },
    { id: makeUuid(28, 16), customerInvoiceId: CI_2, journalEntryId: null, bankAccountId: BA_1, receiptNumber: 'CR-2026-110', receiptDate: D.dec19, method: 'CARD', status: 'DRAFT', amount: 28400, createdAt: D.dec19 },
  ],

  // === MANAGEMENT CONTROLLING ===
  ProfitCenter: [
    { id: PC_1, companyId: COMP_1, code: 'PC-CORE', name: 'Core Hardware Division', isActive: true, createdAt: D.jan01 },
    { id: PC_2, companyId: COMP_1, code: 'PC-SVC', name: 'Enterprise Services', isActive: true, createdAt: D.jan01 },
    { id: PC_3, companyId: COMP_2, code: 'PC-EMEA', name: 'EMEA Commercial', isActive: true, createdAt: D.feb01 },
  ],
  CostCenter: [
    { id: CC_1, companyId: COMP_1, profitCenterId: PC_1, code: 'CC-MFG', name: 'Austin Manufacturing Floor', description: 'Assembly line labor, tooling, and utilities.', isActive: true, createdAt: D.jan01 },
    { id: CC_2, companyId: COMP_1, profitCenterId: PC_2, code: 'CC-IT', name: 'Shared IT Infrastructure', description: 'Cloud hosting, security, and internal ERP systems.', isActive: true, createdAt: D.jan01 },
    { id: CC_3, companyId: COMP_1, profitCenterId: PC_1, code: 'CC-QA', name: 'Quality Assurance Lab', description: 'Reliability testing and certification compliance.', isActive: true, createdAt: D.jan15 },
  ],
  InternalOrder: [
    { id: IO_1, companyId: COMP_1, costCenterId: CC_1, profitCenterId: PC_1, orderNumber: 'IO-2026-014', name: 'Line B Automation Retrofit', status: 'OPEN', plannedStart: D.nov01, dueDate: D.mar27, createdAt: D.nov01 },
    { id: IO_2, companyId: COMP_1, costCenterId: CC_2, profitCenterId: PC_2, orderNumber: 'IO-2026-015', name: 'SOC 2 Type II Audit Prep', status: 'OPEN', plannedStart: D.dec15, dueDate: D.mar27, createdAt: D.dec01 },
    { id: IO_3, companyId: COMP_1, costCenterId: CC_3, profitCenterId: PC_1, orderNumber: 'IO-2026-016', name: 'UL Safety Re-certification', status: 'CLOSED', plannedStart: D.jan15, dueDate: D.jun30, createdAt: D.jan15 },
  ],
  Budget: [
    { id: BUD_1, companyId: COMP_1, code: 'FY26-OPEX', name: 'FY2026 Operating Budget', status: 'APPROVED', createdAt: D.jan01 },
    { id: BUD_2, companyId: COMP_1, code: 'FY27-DRAFT', name: 'FY2027 Preliminary Plan', status: 'DRAFT', createdAt: D.dec10 },
  ],
  BudgetLine: [
    { id: makeUuid(37, 1), budgetId: BUD_1, fiscalPeriodId: FP_2, accountId: ACC_EXP, costCenterId: CC_1, profitCenterId: PC_1, internalOrderId: IO_1, plannedAmount: 145000 },
    { id: makeUuid(37, 2), budgetId: BUD_1, fiscalPeriodId: FP_2, accountId: ACC_REV, costCenterId: null, profitCenterId: PC_1, internalOrderId: null, plannedAmount: 320000 },
    { id: makeUuid(37, 3), budgetId: BUD_2, fiscalPeriodId: FP_3, accountId: ACC_EXP, costCenterId: CC_2, profitCenterId: PC_2, internalOrderId: IO_2, plannedAmount: 98000 },
  ],
  AllocationRule: [
    { id: AR_1, companyId: COMP_1, senderCostCenterId: CC_2, code: 'AL-IT-SHARE', name: 'IT Overhead Allocation', method: 'PERCENTAGE', isActive: true, createdAt: D.jan15 },
    { id: AR_2, companyId: COMP_1, senderCostCenterId: CC_3, code: 'AL-QA-FIXED', name: 'Quality Lab Cost Split', method: 'PERCENTAGE', isActive: true, createdAt: D.feb01 },
  ],
  AllocationRuleLine: [
    { id: makeUuid(37, 4), allocationRuleId: AR_1, receiverCostCenterId: CC_1, percentage: 65 },
    { id: makeUuid(37, 5), allocationRuleId: AR_1, receiverCostCenterId: CC_3, percentage: 35 },
    { id: makeUuid(37, 6), allocationRuleId: AR_2, receiverCostCenterId: CC_1, percentage: 100 },
  ],
  CostAllocationRun: [
    { id: CAR_1, companyId: COMP_1, allocationRuleId: AR_1, fiscalPeriodId: FP_1, runNumber: 'CAR-2026-11', status: 'POSTED', totalAmount: 24000, createdAt: D.nov30 },
    { id: CAR_2, companyId: COMP_1, allocationRuleId: AR_2, fiscalPeriodId: FP_2, runNumber: 'CAR-2026-12', status: 'DRAFT', totalAmount: 11200, createdAt: D.dec18 },
  ],
  CostAllocationEntry: [
    { id: makeUuid(37, 7), costAllocationRunId: CAR_1, senderCostCenterId: CC_2, receiverCostCenterId: CC_1, accountId: ACC_EXP, amount: 15600 },
    { id: makeUuid(37, 8), costAllocationRunId: CAR_1, senderCostCenterId: CC_2, receiverCostCenterId: CC_3, accountId: ACC_EXP, amount: 8400 },
  ],
  ProfitabilitySegment: [
    { id: PS_1, companyId: COMP_1, materialId: MAT_FIN, customerId: BP_CUST_1, code: 'SEG-NA-ENT', name: 'North America Enterprise Gateways', region: 'North America', isActive: true, createdAt: D.jan15 },
    { id: PS_2, companyId: COMP_1, materialId: MAT_SEMI, customerId: BP_CUST_2, code: 'SEG-NA-FIN', name: 'Financial Sector Retrofit Kits', region: 'North America', isActive: true, createdAt: D.feb01 },
    { id: PS_3, companyId: COMP_2, materialId: null, customerId: null, code: 'SEG-EMEA-SVC', name: 'EMEA Managed Support', region: 'Europe', isActive: true, createdAt: D.mar01 },
  ],

  // === MATERIAL MANAGEMENT ===
  UnitOfMeasure: [
    { id: UOM_1, companyId: COMP_1, code: 'EA', name: 'Each (Unit)', createdAt: D.jan01 },
    { id: UOM_2, companyId: COMP_1, code: 'KG', name: 'Kilogram', createdAt: D.jan01 },
    { id: UOM_3, companyId: COMP_1, code: 'BOX', name: 'Shipping Box', createdAt: D.jan01 },
  ],
  Material: [
    { id: MAT_FIN, companyId: COMP_1, unitId: UOM_1, code: 'MAT-100', name: 'Industrial Gateway X4', description: 'Flagship edge telemetry controller for factory floors.', type: 'STOCKED', minStock: 15, isActive: true, createdAt: D.jan01, updatedAt: D.dec15 },
    { id: MAT_RAW1, companyId: COMP_1, unitId: UOM_1, code: 'MAT-201', name: 'Anodized Aluminum Chassis', description: 'CNC-milled protective enclosure.', type: 'STOCKED', minStock: 50, isActive: true, createdAt: D.jan15, updatedAt: D.dec10 },
    { id: MAT_RAW2, companyId: COMP_1, unitId: UOM_1, code: 'MAT-202', name: 'Logic Control PCB v3', description: 'Assembled mainboard with dual Ethernet.', type: 'CONSUMABLE', minStock: 40, isActive: true, createdAt: D.jan15, updatedAt: D.dec12 },
    { id: MAT_SEMI, companyId: COMP_1, unitId: UOM_1, code: 'MAT-301', name: 'Power Regulation Module', description: 'Tested sub-assembly for X4 and X5 lines.', type: 'STOCKED', minStock: 25, isActive: true, createdAt: D.feb01, updatedAt: D.dec16 },
  ],
  Warehouse: [
    { id: WH_1, companyId: COMP_1, code: 'WH-AUS-1', name: 'Austin Main Raw Materials', isActive: true, createdAt: D.jan01 },
    { id: WH_2, companyId: COMP_1, code: 'WH-AUS-2', name: 'Austin Finished Goods', isActive: true, createdAt: D.jan01 },
    { id: WH_3, companyId: COMP_1, code: 'WH-SFO-1', name: 'San Francisco Staging Hub', isActive: true, createdAt: D.feb01 },
  ],
  PurchaseRequisition: [
    { id: REQ_1, companyId: COMP_1, requisitionNumber: 'PR-2026-061', requestedByUserId: USER_3, neededBy: D.dec28, status: 'APPROVED', createdAt: D.dec05 },
    { id: REQ_2, companyId: COMP_1, requisitionNumber: 'PR-2026-062', requestedByUserId: USER_4, neededBy: D.jan27, status: 'SUBMITTED', createdAt: D.dec15 },
    { id: REQ_3, companyId: COMP_1, requisitionNumber: 'PR-2026-063', requestedByUserId: USER_1, neededBy: D.jan27, status: 'DRAFT', createdAt: D.dec19 },
  ],
  PurchaseRequisitionLine: [
    { id: REQL_1, purchaseRequisitionId: REQ_1, materialId: MAT_RAW1, lineNumber: 1, quantity: 120, note: 'Replenish safety stock before Q1 build' },
    { id: REQL_2, purchaseRequisitionId: REQ_2, materialId: MAT_RAW2, lineNumber: 1, quantity: 80, note: 'Updated rev 3 firmware board' },
    { id: REQL_3, purchaseRequisitionId: REQ_3, materialId: MAT_SEMI, lineNumber: 1, quantity: 30, note: 'Reserve for pilot batch' },
  ],
  PurchaseOrder: [
    { id: PO_1, companyId: COMP_1, supplierId: BP_SUP_1, orderNumber: 'PO-2026-126', orderDate: D.dec08, expectedDate: D.dec22, status: 'PARTIALLY_RECEIVED', currencyCode: 'USD', createdAt: D.dec08 },
    { id: PO_2, companyId: COMP_1, supplierId: BP_BOTH_1, orderNumber: 'PO-2026-127', orderDate: D.dec12, expectedDate: D.dec28, status: 'SENT', currencyCode: 'USD', createdAt: D.dec12 },
    { id: PO_3, companyId: COMP_1, supplierId: BP_SUP_1, orderNumber: 'PO-2026-128', orderDate: D.dec18, expectedDate: D.jan27, status: 'DRAFT', currencyCode: 'USD', createdAt: D.dec18 },
  ],
  PurchaseOrderLine: [
    { id: POL_1, purchaseOrderId: PO_1, materialId: MAT_RAW1, requisitionLineId: REQL_1, lineNumber: 1, quantity: 120, receivedQuantity: 80, unitPrice: 64.5 },
    { id: POL_2, purchaseOrderId: PO_2, materialId: MAT_RAW2, requisitionLineId: REQL_2, lineNumber: 1, quantity: 80, receivedQuantity: 0, unitPrice: 142.0 },
    { id: POL_3, purchaseOrderId: PO_3, materialId: MAT_SEMI, requisitionLineId: REQL_3, lineNumber: 1, quantity: 30, receivedQuantity: 0, unitPrice: 95.0 },
  ],
  GoodsReceipt: [
    { id: GR_1, companyId: COMP_1, purchaseOrderId: PO_1, receiptNumber: 'GR-2026-084', receivedAt: D.dec16, status: 'POSTED', createdAt: D.dec16 },
    { id: GR_2, companyId: COMP_1, purchaseOrderId: PO_2, receiptNumber: 'GR-2026-085', receivedAt: D.dec19, status: 'DRAFT', createdAt: D.dec19 },
  ],
  GoodsReceiptLine: [
    { id: GRL_1, goodsReceiptId: GR_1, purchaseOrderLineId: POL_1, warehouseId: WH_1, lineNumber: 1, quantity: 80 },
    { id: GRL_2, goodsReceiptId: GR_2, purchaseOrderLineId: POL_2, warehouseId: WH_1, lineNumber: 1, quantity: 40 },
  ],
  MaterialReservation: [
    { id: makeUuid(49, 1), productionOrderComponentId: PROC_1, warehouseId: WH_1, quantity: 25, status: 'RESERVED', createdAt: D.dec15, releasedAt: null },
    { id: makeUuid(49, 2), productionOrderComponentId: PROC_2, warehouseId: WH_1, quantity: 25, status: 'RELEASED', createdAt: D.dec10, releasedAt: D.dec17 },
  ],
  StockMovement: [
    { id: makeUuid(49, 3), materialId: MAT_RAW1, warehouseId: WH_1, goodsReceiptLineId: GRL_1, productionOrderComponentId: null, productionConfirmationId: null, type: 'RECEIPT', quantity: 80, unitCost: 64.5, occurredAt: D.dec16, referenceNumber: 'GR-2026-084', note: 'Received into bay A4' },
    { id: makeUuid(49, 4), materialId: MAT_RAW1, warehouseId: WH_1, goodsReceiptLineId: null, productionOrderComponentId: PROC_1, productionConfirmationId: null, type: 'ISSUE', quantity: 20, unitCost: 64.5, occurredAt: D.dec17, referenceNumber: 'PRO-2026-042', note: 'Issued to assembly cell 2' },
    { id: makeUuid(49, 5), materialId: MAT_FIN, warehouseId: WH_2, goodsReceiptLineId: null, productionOrderComponentId: null, productionConfirmationId: PCON_1, type: 'RECEIPT', quantity: 10, unitCost: 410.0, occurredAt: D.dec18, referenceNumber: 'PCON-101', note: 'Passed final burn-in test' },
  ],

  // === PRODUCTION PLANNING ===
  BillOfMaterials: [
    { id: BOM_1, companyId: COMP_1, finishedMaterialId: MAT_FIN, version: 2, outputQuantity: 1, status: 'ACTIVE', effectiveFrom: D.jan15, effectiveTo: null, createdAt: D.jan15 },
    { id: BOM_2, companyId: COMP_1, finishedMaterialId: MAT_SEMI, version: 1, outputQuantity: 1, status: 'DRAFT', effectiveFrom: D.dec01, effectiveTo: null, createdAt: D.dec01 },
  ],
  BillOfMaterialComponent: [
    { id: BOMC_1, billOfMaterialsId: BOM_1, componentMaterialId: MAT_RAW1, lineNumber: 1, quantity: 1, scrapPercent: 2.5 },
    { id: BOMC_2, billOfMaterialsId: BOM_1, componentMaterialId: MAT_RAW2, lineNumber: 2, quantity: 1, scrapPercent: 1.0 },
  ],
  Routing: [
    { id: RTG_1, companyId: COMP_1, materialId: MAT_FIN, code: 'RTG-X4-STD', version: 1, status: 'ACTIVE', createdAt: D.jan15 },
    { id: RTG_2, companyId: COMP_1, materialId: MAT_SEMI, code: 'RTG-PWR-01', version: 1, status: 'INACTIVE', createdAt: D.feb01 },
  ],
  RoutingOperation: [
    { id: RTGO_1, routingId: RTG_1, operationNumber: 10, name: 'Chassis prep & mounting', workCenter: 'WC-ASSY-1', plannedMinutes: 25 },
    { id: RTGO_2, routingId: RTG_1, operationNumber: 20, name: 'PCB integration & flashing', workCenter: 'WC-ELEC-2', plannedMinutes: 40 },
    { id: RTGO_3, routingId: RTG_1, operationNumber: 30, name: 'Final QA & burn-in', workCenter: 'WC-QA-LAB', plannedMinutes: 30 },
  ],
  ProductionOrder: [
    { id: PRO_1, companyId: COMP_1, finishedMaterialId: MAT_FIN, billOfMaterialsId: BOM_1, routingId: RTG_1, outputWarehouseId: WH_2, orderNumber: 'PRO-2026-042', status: 'IN_PROGRESS', plannedQuantity: 25, completedQuantity: 10, scrapQuantity: 1, plannedStart: D.dec15, dueDate: D.dec28, createdAt: D.dec12 },
    { id: PRO_2, companyId: COMP_1, finishedMaterialId: MAT_FIN, billOfMaterialsId: BOM_1, routingId: RTG_1, outputWarehouseId: WH_2, orderNumber: 'PRO-2026-043', status: 'PLANNED', plannedQuantity: 40, completedQuantity: 0, scrapQuantity: 0, plannedStart: D.dec22, dueDate: D.jan27, createdAt: D.dec18 },
    { id: PRO_3, companyId: COMP_1, finishedMaterialId: MAT_SEMI, billOfMaterialsId: BOM_2, routingId: RTG_2, outputWarehouseId: WH_1, orderNumber: 'PRO-2026-040', status: 'COMPLETED', plannedQuantity: 30, completedQuantity: 30, scrapQuantity: 0, plannedStart: D.nov15, dueDate: D.nov30, createdAt: D.nov10 },
  ],
  ProductionOrderComponent: [
    { id: PROC_1, productionOrderId: PRO_1, componentMaterialId: MAT_RAW1, billOfMaterialComponentId: BOMC_1, lineNumber: 1, requiredQuantity: 25, issuedQuantity: 20 },
    { id: PROC_2, productionOrderId: PRO_1, componentMaterialId: MAT_RAW2, billOfMaterialComponentId: BOMC_2, lineNumber: 2, requiredQuantity: 25, issuedQuantity: 15 },
    { id: PROC_3, productionOrderId: PRO_2, componentMaterialId: MAT_RAW1, billOfMaterialComponentId: BOMC_1, lineNumber: 1, requiredQuantity: 40, issuedQuantity: 0 },
  ],
  ProductionConfirmation: [
    { id: PCON_1, productionOrderId: PRO_1, routingOperationId: RTGO_2, confirmationNumber: 101, confirmedQuantity: 10, scrapQuantity: 1, laborMinutes: 420, status: 'POSTED', confirmedAt: D.dec18, note: 'First batch cleared electrical test.' },
    { id: PCON_2, productionOrderId: PRO_1, routingOperationId: RTGO_3, confirmationNumber: 102, confirmedQuantity: 5, scrapQuantity: 0, laborMinutes: 165, status: 'REVERSED', confirmedAt: D.dec19, note: 'Reopened for updated burn-in log sign-off.' },
  ],

  // === PROJECT MANAGEMENT ===
  Project: [
    { id: PRJ_1, companyId: COMP_1, customerId: BP_CUST_1, projectManagerId: EMP_1, code: 'PRJ-2026-01', name: 'Aperture Factory Rollout', description: 'Deploy 40 Industrial Gateways across two production halls.', status: 'ACTIVE', plannedStart: D.nov01, plannedEnd: D.mar27, createdAt: D.nov01, updatedAt: D.dec18 },
    { id: PRJ_2, companyId: COMP_1, customerId: BP_CUST_2, projectManagerId: EMP_2, code: 'PRJ-2026-02', name: 'Verde Telemetry Integration', description: 'Connect live sensor feeds into enterprise finance dashboards.', status: 'PLANNED', plannedStart: D.jan27, plannedEnd: D.mar27, createdAt: D.dec05, updatedAt: D.dec15 },
    { id: PRJ_3, companyId: COMP_1, customerId: null, projectManagerId: EMP_1, code: 'PRJ-2026-03', name: 'Internal ERP Modernization', description: 'Consolidate legacy spreadsheets into unified platform.', status: 'ON_HOLD', plannedStart: D.feb01, plannedEnd: D.dec31, createdAt: D.feb01, updatedAt: D.dec12 },
  ],
  ProjectMember: [
    { id: makeUuid(64, 1), projectId: PRJ_1, employeeId: EMP_1, role: 'Project Manager', joinedAt: D.nov01 },
    { id: makeUuid(64, 2), projectId: PRJ_1, employeeId: EMP_4, role: 'Lead Field Engineer', joinedAt: D.dec01 },
    { id: makeUuid(64, 3), projectId: PRJ_2, employeeId: EMP_2, role: 'Delivery Lead', joinedAt: D.dec05 },
  ],
  WbsElement: [
    { id: WBS_1, projectId: PRJ_1, parentId: null, code: 'WBS-1.0', name: 'Discovery & Architecture', description: 'Site survey and network readiness plan.', status: 'COMPLETED', plannedStart: D.nov01, plannedEnd: D.nov30 },
    { id: WBS_2, projectId: PRJ_1, parentId: WBS_1, code: 'WBS-1.1', name: 'Hardware Installation', description: 'Mount and power gateway enclosures on Hall A.', status: 'ACTIVE', plannedStart: D.dec01, plannedEnd: D.dec31 },
    { id: WBS_3, projectId: PRJ_2, parentId: null, code: 'WBS-2.0', name: 'API Connector Design', description: 'Define payload schemas and authentication.', status: 'PLANNED', plannedStart: D.jan27, plannedEnd: D.mar27 },
  ],
  ProjectActivity: [
    { id: PACT_1, projectId: PRJ_1, wbsElementId: WBS_2, assignedEmployeeId: EMP_4, name: 'Commission Hall A gateways', description: 'Verify uptime and MQTT broker telemetry.', status: 'IN_PROGRESS', plannedHours: 32, plannedStart: D.dec12, plannedEnd: D.dec22, createdAt: D.dec05 },
    { id: PACT_2, projectId: PRJ_1, wbsElementId: WBS_1, assignedEmployeeId: EMP_1, name: 'Sign off network topology', description: 'Confirm VLAN rules with client IT security.', status: 'COMPLETED', plannedHours: 12, plannedStart: D.nov10, plannedEnd: D.nov20, createdAt: D.nov01 },
    { id: PACT_3, projectId: PRJ_2, wbsElementId: WBS_3, assignedEmployeeId: EMP_2, name: 'Draft integration blueprint', description: 'Document webhook retries and error handling.', status: 'PLANNED', plannedHours: 24, plannedStart: D.jan27, plannedEnd: D.mar27, createdAt: D.dec10 },
  ],
  ProjectTimeEntry: [
    { id: makeUuid(64, 4), activityId: PACT_1, employeeId: EMP_4, workDate: D.dec18, hours: 6.5, note: 'Configured 8 gateway units in bay 3', status: 'SUBMITTED', submittedAt: D.dec18, createdAt: D.dec18 },
    { id: makeUuid(64, 5), activityId: PACT_2, employeeId: EMP_1, workDate: D.nov15, hours: 4.0, note: 'Final topology review workshop', status: 'APPROVED', submittedAt: D.nov15, createdAt: D.nov15 },
    { id: makeUuid(64, 6), activityId: PACT_1, employeeId: EMP_4, workDate: D.dec19, hours: 3.5, note: 'Antenna alignment checks', status: 'DRAFT', submittedAt: null, createdAt: D.dec19 },
  ],
  ProjectBudget: [
    { id: PBUD_1, projectId: PRJ_1, code: 'PB-PRJ1-V1', name: 'Aperture Rollout Baseline', status: 'APPROVED', currencyCode: 'USD', createdAt: D.nov01 },
    { id: PBUD_2, projectId: PRJ_2, code: 'PB-PRJ2-V1', name: 'Verde Integration Draft', status: 'DRAFT', currencyCode: 'USD', createdAt: D.dec05 },
  ],
  ProjectBudgetLine: [
    { id: makeUuid(64, 7), projectBudgetId: PBUD_1, wbsElementId: WBS_2, fiscalPeriodId: FP_2, description: 'On-site installation labor & travel', plannedAmount: 48000 },
    { id: makeUuid(64, 8), projectBudgetId: PBUD_1, wbsElementId: WBS_1, fiscalPeriodId: FP_1, description: 'Architecture & discovery workshops', plannedAmount: 19500 },
    { id: makeUuid(64, 9), projectBudgetId: PBUD_2, wbsElementId: WBS_3, fiscalPeriodId: FP_3, description: 'Integration engineering effort', plannedAmount: 36000 },
  ],
  ProjectSettlement: [
    { id: makeUuid(64, 10), projectId: PRJ_1, wbsElementId: WBS_1, journalEntryId: JE_1, targetType: 'COST_CENTER', targetReference: 'CC-MFG', settlementDate: D.nov30, amount: 19500, status: 'POSTED', createdAt: D.nov30 },
    { id: makeUuid(64, 11), projectId: PRJ_1, wbsElementId: WBS_2, journalEntryId: null, targetType: 'INTERNAL_ORDER', targetReference: 'IO-2026-014', settlementDate: D.dec28, amount: 28000, status: 'DRAFT', createdAt: D.dec18 },
  ],

  // === SALES & DISTRIBUTION ===
  Lead: [
    { id: LEAD_1, companyId: COMP_1, assignedEmployeeId: EMP_1, convertedBusinessPartnerId: BP_CUST_1, firstName: 'Clara', lastName: 'Bennett', companyName: 'Aperture Labs', email: 'clara.bennett@aperturelabs.example', phone: '+1 415 555 0192', source: 'REFERRAL', status: 'CONVERTED', notes: 'Converted after technical pilot success.', createdAt: D.nov01, updatedAt: D.nov20 },
    { id: LEAD_2, companyId: COMP_1, assignedEmployeeId: EMP_2, convertedBusinessPartnerId: null, firstName: 'Devon', lastName: 'Brooks', companyName: 'Summit Logistics', email: 'dbrooks@summitlog.example', phone: '+1 312 555 0164', source: 'WEBSITE', status: 'QUALIFIED', notes: 'Evaluating warehouse telemetry rollout.', createdAt: D.dec10, updatedAt: D.dec18 },
    { id: LEAD_3, companyId: COMP_1, assignedEmployeeId: EMP_1, convertedBusinessPartnerId: null, firstName: 'Hannah', lastName: 'Kim', companyName: 'Harbor BioTech', email: 'hkim@harborbiotech.example', phone: '+1 617 555 0133', source: 'CAMPAIGN', status: 'NEW', notes: 'Met at Industrial IoT Summit.', createdAt: D.dec18, updatedAt: D.dec18 },
  ],
  CustomerContact: [
    { id: makeUuid(74, 1), businessPartnerId: BP_CUST_1, firstName: 'Clara', lastName: 'Bennett', title: 'VP of Manufacturing', email: 'clara.bennett@aperturelabs.example', phone: '+1 415 555 0192', isPrimary: true, createdAt: D.nov20 },
    { id: makeUuid(74, 2), businessPartnerId: BP_CUST_2, firstName: 'Daniel', lastName: 'Ortiz', title: 'Director of Operations', email: 'd.ortiz@verdefinancial.example', phone: '+1 212 555 0144', isPrimary: true, createdAt: D.dec01 },
    { id: makeUuid(74, 3), businessPartnerId: BP_SUP_1, firstName: 'Grace', lastName: 'Lin', title: 'Account Manager', email: 'grace.lin@pacificprecision.example', phone: '+1 503 555 0177', isPrimary: true, createdAt: D.feb01 },
  ],
  Opportunity: [
    { id: OPP_1, companyId: COMP_1, leadId: LEAD_1, customerId: BP_CUST_1, ownerEmployeeId: EMP_1, name: 'Aperture Plant 2 Expansion', stage: 'NEGOTIATION', expectedAmount: 84500, probabilityPercent: 75, expectedCloseDate: D.dec31, createdAt: D.nov20, updatedAt: D.dec18 },
    { id: OPP_2, companyId: COMP_1, leadId: null, customerId: BP_CUST_2, ownerEmployeeId: EMP_2, name: 'Verde Annual Platform Renewal', stage: 'PROPOSAL', expectedAmount: 62000, probabilityPercent: 60, expectedCloseDate: D.jan27, createdAt: D.dec01, updatedAt: D.dec17 },
    { id: OPP_3, companyId: COMP_1, leadId: LEAD_2, customerId: null, ownerEmployeeId: EMP_1, name: 'Summit Logistics Pilot', stage: 'QUALIFICATION', expectedAmount: 38400, probabilityPercent: 40, expectedCloseDate: D.mar27, createdAt: D.dec12, updatedAt: D.dec19 },
  ],
  SalesActivity: [
    { id: makeUuid(74, 4), companyId: COMP_1, leadId: LEAD_1, opportunityId: OPP_1, assignedEmployeeId: EMP_1, type: 'MEETING', status: 'COMPLETED', subject: 'Executive pricing alignment', details: 'Reviewed volume discount tiers for 40 gateway units.', dueAt: D.dec15, completedAt: D.dec15, createdAt: D.dec10 },
    { id: makeUuid(74, 5), companyId: COMP_1, leadId: LEAD_2, opportunityId: OPP_3, assignedEmployeeId: EMP_2, type: 'CALL', status: 'PLANNED', subject: 'Live inventory telemetry walkthrough', details: 'Show real-time warehouse exception alerts.', dueAt: D.dec22, completedAt: null, createdAt: D.dec18 },
    { id: makeUuid(74, 6), companyId: COMP_1, leadId: LEAD_3, opportunityId: null, assignedEmployeeId: EMP_1, type: 'EMAIL', status: 'PLANNED', subject: 'Send introductory overview deck', details: 'Follow up with Harbor BioTech operations lead.', dueAt: D.dec22, completedAt: null, createdAt: D.dec19 },
  ],
  Quotation: [
    { id: QT_1, companyId: COMP_1, customerId: BP_CUST_1, opportunityId: OPP_1, quoteNumber: 'QT-2026-051', status: 'ACCEPTED', quoteDate: D.dec01, validUntil: D.dec31, currencyCode: 'USD', totalAmount: 42600, createdAt: D.dec01 },
    { id: QT_2, companyId: COMP_1, customerId: BP_CUST_2, opportunityId: OPP_2, quoteNumber: 'QT-2026-052', status: 'SENT', quoteDate: D.dec12, validUntil: D.jan27, currencyCode: 'USD', totalAmount: 28400, createdAt: D.dec12 },
    { id: QT_3, companyId: COMP_1, customerId: BP_CUST_1, opportunityId: OPP_1, quoteNumber: 'QT-2026-053', status: 'DRAFT', quoteDate: D.dec19, validUntil: D.jan27, currencyCode: 'USD', totalAmount: 19800, createdAt: D.dec19 },
  ],
  QuotationLine: [
    { id: makeUuid(74, 7), quotationId: QT_1, materialId: MAT_FIN, lineNumber: 1, description: 'Industrial Gateway X4', quantity: 12, unitPrice: 3550, lineTotal: 42600 },
    { id: makeUuid(74, 8), quotationId: QT_2, materialId: MAT_SEMI, lineNumber: 1, description: 'Power Regulation Module Kit', quantity: 20, unitPrice: 1420, lineTotal: 28400 },
    { id: makeUuid(74, 9), quotationId: QT_3, materialId: MAT_FIN, lineNumber: 1, description: 'Spare Gateway Unit Bundle', quantity: 6, unitPrice: 3300, lineTotal: 19800 },
  ],
  SalesOrder: [
    { id: SO_1, companyId: COMP_1, customerId: BP_CUST_1, opportunityId: OPP_1, quotationId: QT_1, orderNumber: 'SO-2026-108', status: 'COMPLETED', orderDate: D.dec05, currencyCode: 'USD', totalAmount: 42600, createdAt: D.dec05 },
    { id: SO_2, companyId: COMP_1, customerId: BP_CUST_2, opportunityId: OPP_2, quotationId: QT_2, orderNumber: 'SO-2026-109', status: 'CONFIRMED', orderDate: D.dec15, currencyCode: 'USD', totalAmount: 28400, createdAt: D.dec15 },
    { id: SO_3, companyId: COMP_1, customerId: BP_CUST_1, opportunityId: OPP_1, quotationId: null, orderNumber: 'SO-2026-110', status: 'DRAFT', orderDate: D.dec19, currencyCode: 'USD', totalAmount: 15200, createdAt: D.dec19 },
  ],
  SalesOrderLine: [
    { id: makeUuid(74, 10), salesOrderId: SO_1, materialId: MAT_FIN, lineNumber: 1, description: 'Industrial Gateway X4', quantity: 12, unitPrice: 3550, lineTotal: 42600 },
    { id: makeUuid(74, 11), salesOrderId: SO_2, materialId: MAT_SEMI, lineNumber: 1, description: 'Power Regulation Module Kit', quantity: 20, unitPrice: 1420, lineTotal: 28400 },
    { id: makeUuid(74, 12), salesOrderId: SO_3, materialId: MAT_FIN, lineNumber: 1, description: 'Industrial Gateway X4 (pilot spares)', quantity: 4, unitPrice: 3800, lineTotal: 15200 },
  ],
}

/** Generate a fresh UUID for new user-created local preview records. */
export function createMockRecordId(): string {
  return crypto.randomUUID()
}

/** Return the primary identifier key for a model (supports RolePermission composite key). */
export function getRecordKey(entity: SchemaEntity, record: EntityRecord, fallbackIndex: number): string {
  if (typeof record.id === 'string' && record.id) return record.id
  if (entity.name === 'RolePermission') return `${String(record.roleId ?? '')}:${String(record.permissionId ?? '')}`
  return `${entity.id}-${fallbackIndex}`
}
