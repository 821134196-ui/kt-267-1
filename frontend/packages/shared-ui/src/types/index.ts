export type ID = string;

export type ISO8601 = string;

export type Role = 'PRINCIPAL' | 'TEACHER' | 'PARENT';

export interface User {
  id: ID;
  username: string;
  role: Role;
  phone?: string;
  email?: string;
  avatar?: string;
  active: boolean;
  createdAt: ISO8601;
  updatedAt: ISO8601;
  teacher?: Teacher;
  parent?: Parent;
  permissions?: Permission[];
}

export interface Permission {
  id: ID;
  code: string;
  resource: string;
  action: string;
}

export interface Teacher {
  id: ID;
  userId: ID;
  employeeNo?: string;
  subject?: string;
  createdAt: ISO8601;
  updatedAt: ISO8601;
  teacherClasses?: TeacherClass[];
}

export interface TeacherClass {
  id: ID;
  teacherId: ID;
  classId: ID;
  isHead: boolean;
  createdAt: ISO8601;
}

export interface Parent {
  id: ID;
  userId: ID;
  phone: string;
  createdAt: ISO8601;
  updatedAt: ISO8601;
  guardianChildren?: GuardianChild[];
}

export interface GuardianChild {
  id: ID;
  childId: ID;
  parentId: ID;
  relation: string;
  isPrimary: boolean;
  createdAt: ISO8601;
}

export interface Kindergarten {
  id: ID;
  name: string;
  address?: string;
  contact?: string;
  phone?: string;
  logo?: string;
  createdAt: ISO8601;
  updatedAt: ISO8601;
}

export interface Class {
  id: ID;
  name: string;
  grade?: string;
  capacity?: number;
  kindergartenId: ID;
  createdAt: ISO8601;
  updatedAt: ISO8601;
  children?: Child[];
  teacherClasses?: TeacherClass[];
}

export interface Child {
  id: ID;
  name: string;
  birth?: ISO8601;
  gender?: string;
  avatar?: string;
  inviteCode: string;
  classId?: ID;
  createdAt: ISO8601;
  updatedAt: ISO8601;
  deletedAt?: ISO8601;
  class?: Class;
  guardianChildren?: GuardianChild[];
  allergens?: Allergen[];
  medicationNotes?: MedicationNote[];
  emergencyContacts?: EmergencyContact[];
}

export interface Allergen {
  id: ID;
  childId: ID;
  name: string;
  severity: 'mild' | 'moderate' | 'severe';
  note?: string;
  createdAt: ISO8601;
  updatedAt: ISO8601;
}

export interface MedicationNote {
  id: ID;
  childId: ID;
  drugName: string;
  dose: string;
  frequency: string;
  note?: string;
  createdAt: ISO8601;
  updatedAt: ISO8601;
}

export interface EmergencyContact {
  id: ID;
  childId: ID;
  name: string;
  phone: string;
  relation: string;
  createdAt: ISO8601;
}

export type CareRecordType =
  | 'meal'
  | 'nap'
  | 'toilet'
  | 'water'
  | 'emotion'
  | 'temperature'
  | string;

export interface MealPayload {
  foodType: 'breakfast' | 'lunch' | 'dinner' | 'snack';
  menu: string;
  appetite: 1 | 2 | 3 | 4 | 5;
  portions: number;
}

export interface NapPayload {
  startAt: ISO8601;
  endAt: ISO8601;
  quality: 'good' | 'normal' | 'poor';
  snoring?: boolean;
}

export interface ToiletPayload {
  type: 'urine' | 'bowel' | 'both';
  amount: 'small' | 'medium' | 'large';
  abnormal?: string;
}

export interface WaterPayload {
  amountMl: number;
  temperature: 'warm' | 'cool' | 'hot';
}

export interface EmotionPayload {
  mood: 'happy' | 'calm' | 'fussy' | 'crying' | 'excited';
  trigger?: string;
}

export interface TemperaturePayload {
  value: number;
  site: 'axillary' | 'oral' | 'ear' | 'forehead';
  abnormal: boolean;
}

export type RecordPayload =
  | MealPayload
  | NapPayload
  | ToiletPayload
  | WaterPayload
  | EmotionPayload
  | TemperaturePayload
  | Record<string, unknown>;

export interface CareRecord {
  id: ID;
  childId: ID;
  classId: ID;
  teacherId: ID;
  recordType: CareRecordType;
  recordedAt: ISO8601;
  payload: RecordPayload;
  note?: string;
  attachments?: string[];
  createdAt: ISO8601;
  updatedAt: ISO8601;
  deletedAt?: ISO8601;
  child?: Child;
  teacher?: Teacher;
}

export interface CareSchema {
  id: ID;
  typeName: string;
  label: string;
  description?: string;
  fields: Record<string, unknown>;
  icon?: string;
  color?: string;
  enabled: boolean;
  createdAt: ISO8601;
  updatedAt: ISO8601;
}

export type CheckType = 'morning' | 'noon';

export interface HealthCheckDetails {
  oralCavity: 'normal' | 'abnormal';
  hands: 'clean' | 'dirty' | 'rash';
  skin: 'normal' | 'rash' | 'injury';
  mental: 'good' | 'lethargic' | 'irritable';
}

export interface HealthCheck {
  id: ID;
  childId: ID;
  checkType: CheckType;
  checkedAt: ISO8601;
  temperature: number;
  details: HealthCheckDetails;
  abnormalFlag: boolean;
  abnormalItems: string[];
  recommendation?: string;
  reporterId: ID;
  createdAt: ISO8601;
  child?: Child;
  reporter?: Teacher;
}

export interface MedicationReceipt {
  executedAt: ISO8601;
  executorId: ID;
  dose: string;
  method: string;
  childReaction: string;
  photoEvidence?: string;
  signature?: string;
}

export type MedicationOrderStatus = 'pending' | 'executed' | 'cancelled';

export interface MedicationOrder {
  id: ID;
  childId: ID;
  drugName: string;
  dose: string;
  scheduledAt: ISO8601;
  status: MedicationOrderStatus;
  receipt?: MedicationReceipt;
  child?: Child;
  createdAt: ISO8601;
  updatedAt: ISO8601;
}

export type IncidentType = 'allergy' | 'fever' | 'injury' | 'other';

export type IncidentSeverity = 'low' | 'medium' | 'high' | 'critical';

export type IncidentStatus = 'open' | 'resolved';

export interface HealthIncident {
  id: ID;
  childId: ID;
  type: IncidentType;
  severity: IncidentSeverity;
  description: string;
  reportedAt: ISO8601;
  reporterId: ID;
  notifiedParents: boolean;
  handlingMeasures: string;
  resolvedAt?: ISO8601;
  status: IncidentStatus;
  child?: Child;
  reporter?: Teacher;
  createdAt: ISO8601;
  updatedAt: ISO8601;
}

export interface GrowthRecord {
  id: ID;
  childId: ID;
  measuredAt: ISO8601;
  heightCm: number;
  weightKg: number;
  headCm?: number;
  bmi?: number;
  child?: Child;
  createdAt: ISO8601;
}

export type ReminderType = 'allergy' | 'medication' | 'schedule';

export interface HealthReminder {
  id: ID;
  childId: ID;
  type: ReminderType;
  title: string;
  content?: string;
  scheduledAt: ISO8601;
  acknowledged: boolean;
  acknowledgedAt?: ISO8601;
  createdAt: ISO8601;
  child?: Child;
}

export type AnnouncementScope = 'kindergarten' | 'class' | 'specific';

export interface Announcement {
  id: ID;
  title: string;
  content: string;
  scope: AnnouncementScope;
  targetClassIds: ID[];
  targetParentIds?: ID[];
  publishedAt: ISO8601;
  publisherId: ID;
  createdAt: ISO8601;
  updatedAt: ISO8601;
  isRead?: boolean;
}

export type MediaType = 'image' | 'video';

export type MediaVisibilityScope = 'all_parents' | 'class' | 'custom';

export interface MediaVisibility {
  scope: MediaVisibilityScope;
  authorizedParentIds: ID[];
}

export interface AlbumMedia {
  id: ID;
  type: MediaType;
  url: string;
  thumbnail?: string;
  classId: ID;
  uploadedBy: ID;
  tag?: string;
  description?: string;
  visibility: MediaVisibility;
  createdAt: ISO8601;
  deletedAt?: ISO8601;
  uploader?: Teacher;
  class?: Class;
}

export type LeaveStatus = 'pending' | 'approved' | 'rejected';

export interface LeaveRequest {
  id: ID;
  childId: ID;
  applicantParentId: ID;
  startDate: ISO8601;
  endDate: ISO8601;
  reason: string;
  status: LeaveStatus;
  reviewerId?: ID;
  reviewNote?: string;
  reviewedAt?: ISO8601;
  child?: Child;
  applicant?: Parent;
  createdAt: ISO8601;
  updatedAt: ISO8601;
}

export interface AuthorizedPerson {
  name: string;
  phone: string;
  idNumber?: string;
  relation: string;
  photo?: string;
}

export interface PickupAuth {
  id: ID;
  childId: ID;
  parentId: ID;
  authorizedPerson: AuthorizedPerson;
  validFrom: ISO8601;
  validTo?: ISO8601;
  child?: Child;
  parent?: Parent;
  createdAt: ISO8601;
}

export type SurveyTargetScope = 'kindergarten' | 'class';

export interface SurveyQuestion {
  id: string;
  type: 'text' | 'single' | 'multiple' | 'rating';
  title: string;
  required?: boolean;
  options?: string[];
}

export interface Survey {
  id: ID;
  title: string;
  description?: string;
  questions: SurveyQuestion[];
  published: boolean;
  publishedAt?: ISO8601;
  expiresAt?: ISO8601;
  targetScope: SurveyTargetScope;
  classIds: ID[];
  createdAt: ISO8601;
  updatedAt: ISO8601;
  submitted?: boolean;
}

export interface SurveyResponseData {
  questionId: string;
  answer: string | string[] | number;
}

export interface ApiResponse<T = unknown> {
  code: number;
  message: string;
  data: T;
  timestamp: ISO8601;
}

export interface PageParams {
  page?: number;
  pageSize?: number;
}

export interface PaginatedData<T> {
  list: T[];
  total: number;
  page: number;
  pageSize: number;
}

export interface LoginRequest {
  username: string;
  password: string;
  role: Role;
}

export interface LoginResponse {
  token: string;
  user: User;
}

export interface BindChildRequest {
  inviteCode: string;
  relation: string;
}

export interface DashboardOverview {
  totalChildren: number;
  totalTeachers: number;
  todayAttendance: number;
  attendanceRate: number;
  todayCareRecords: number;
  pendingIncidents: number;
  pendingLeaves: number;
}

export interface AttendanceTrendPoint {
  date: string;
  attendanceRate: number;
  presentCount: number;
  totalCount: number;
}

export interface HealthIncidentStat {
  type: IncidentType;
  count: number;
  severity: Record<IncidentSeverity, number>;
}

export interface CareCompletenessStat {
  className: string;
  meal: number;
  nap: number;
  toilet: number;
  water: number;
  emotion: number;
  temperature: number;
}

export interface ClassComparisonStat {
  className: string;
  attendanceRate: number;
  careCompleteness: number;
  incidentCount: number;
  parentSatisfaction: number;
}

export interface DailySummary {
  classId: ID;
  className: string;
  date: string;
  totalChildren: number;
  presentChildren: number;
  mealRecords: number;
  napRecords: number;
  toiletRecords: number;
  waterRecords: number;
  emotionRecords: number;
  temperatureRecords: number;
  abnormalCount: number;
  photoCount: number;
}

export interface ChildDailyTimeline {
  childId: ID;
  childName: string;
  date: string;
  records: CareRecord[];
  healthChecks: HealthCheck[];
  incidents: HealthIncident[];
  reminders: HealthReminder[];
}

export interface NotificationLog {
  id: ID;
  type: 'daily_report' | 'alert' | 'announcement' | 'reminder';
  title: string;
  content?: string;
  targetUserId: ID;
  sentAt: ISO8601;
  channel: 'in_app' | 'sms' | 'push';
  readAt?: ISO8601;
}

export interface AuditLog {
  id: ID;
  userId: ID;
  action: string;
  resource: string;
  resourceId?: ID;
  detail?: Record<string, unknown>;
  ip?: string;
  userAgent?: string;
  createdAt: ISO8601;
}

export interface ToastMessage {
  id: ID;
  type: 'success' | 'error' | 'warning' | 'info';
  title: string;
  message?: string;
  duration?: number;
}

export type ThemeMode = 'light' | 'dark';
