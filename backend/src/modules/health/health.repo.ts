import {
  CheckupRecord,
  CheckupType,
  HealthStatus,
  MedicationRecord,
  MedicationLog,
  IncidentRecord,
  IncidentType,
  HealthReminder,
  ReminderType,
  ReminderStatus,
  GrowthRecord,
  GrowthChartData,
  GrowthTrendPoint,
  ChildHealthOverview,
  HealthStatistics,
  CreateCheckupInput,
  UpdateCheckupInput,
  CreateMedicationInput,
  UpdateMedicationInput,
  AdministerMedicationInput,
  CreateIncidentInput,
  UpdateIncidentInput,
  CreateReminderInput,
  UpdateReminderInput,
  CreateGrowthRecordInput,
  CheckupQueryInput,
  MedicationQueryInput,
  IncidentQueryInput,
} from './health.dto';
import { generateId } from '../../common/utils/crypto';
import { PaginatedData, DataScope } from '../../common/types';

/**
 * 孩子名称映射
 */
const CHILD_NAME_MAP: Record<string, string> = {
  'child-001': '张小宝',
  'child-002': '李小美',
  'child-003': '王小壮',
  'child-004': '赵小萌',
  'child-005': '孙小乐',
  'child-006': '周小悦',
};

/**
 * 班级名称映射
 */
const CLASS_NAME_MAP: Record<string, string> = {
  'class-001': '小太阳班',
  'class-002': '小月亮班',
  'class-003': '小星星班',
};

/**
 * 孩子班级映射
 */
const CHILD_CLASS_MAP: Record<string, string> = {
  'child-001': 'class-001',
  'child-002': 'class-001',
  'child-003': 'class-002',
  'child-004': 'class-002',
  'child-005': 'class-003',
  'child-006': 'class-003',
};

/**
 * 教师名称映射
 */
const TEACHER_NAME_MAP: Record<string, string> = {
  'teacher-001': '王老师',
  'teacher-002': '李老师',
  'teacher-003': '张老师',
};

/**
 * 获取当前日期
 */
const TODAY = new Date().toISOString().split('T')[0];
const YESTERDAY = new Date(Date.now() - 86400000).toISOString().split('T')[0];
const TWO_DAYS_AGO = new Date(Date.now() - 2 * 86400000).toISOString().split('T')[0];
const THREE_DAYS_AGO = new Date(Date.now() - 3 * 86400000).toISOString().split('T')[0];
const WEEK_AGO = new Date(Date.now() - 7 * 86400000).toISOString().split('T')[0];
const MONTH_AGO = new Date(Date.now() - 30 * 86400000).toISOString().split('T')[0];

/**
 * Mock晨午检记录数据
 */
let mockCheckups: CheckupRecord[] = [
  {
    id: 'checkup-001',
    childId: 'child-001',
    childName: '张小宝',
    classId: 'class-001',
    className: '小太阳班',
    checkupType: CheckupType.MORNING,
    checkupDate: TODAY,
    checkupTime: '08:15',
    temperature: 36.5,
    weight: 15.2,
    healthStatus: HealthStatus.HEALTHY,
    symptoms: [],
    throatCondition: '正常',
    handFootCondition: '正常',
    skinCondition: '正常',
    mentalState: '精神好',
    remarks: '',
    images: [],
    checkedBy: 'teacher-001',
    checkedByName: '王老师',
    createdAt: `${TODAY}T08:15:00.000Z`,
    updatedAt: `${TODAY}T08:15:00.000Z`,
  },
  {
    id: 'checkup-002',
    childId: 'child-002',
    childName: '李小美',
    classId: 'class-001',
    className: '小太阳班',
    checkupType: CheckupType.MORNING,
    checkupDate: TODAY,
    checkupTime: '08:20',
    temperature: 36.8,
    weight: 14.5,
    healthStatus: HealthStatus.HEALTHY,
    symptoms: [],
    throatCondition: '正常',
    handFootCondition: '正常',
    skinCondition: '正常',
    mentalState: '精神好',
    remarks: '',
    images: [],
    checkedBy: 'teacher-001',
    checkedByName: '王老师',
    createdAt: `${TODAY}T08:20:00.000Z`,
    updatedAt: `${TODAY}T08:20:00.000Z`,
  },
  {
    id: 'checkup-003',
    childId: 'child-003',
    childName: '王小壮',
    classId: 'class-002',
    className: '小月亮班',
    checkupType: CheckupType.MORNING,
    checkupDate: TODAY,
    checkupTime: '08:25',
    temperature: 37.5,
    weight: 16.8,
    healthStatus: HealthStatus.OBSERVATION,
    symptoms: ['轻微咳嗽'],
    throatCondition: '微红',
    handFootCondition: '正常',
    skinCondition: '正常',
    mentalState: '略显疲惫',
    remarks: '需注意观察体温变化',
    images: [],
    checkedBy: 'teacher-002',
    checkedByName: '李老师',
    createdAt: `${TODAY}T08:25:00.000Z`,
    updatedAt: `${TODAY}T08:25:00.000Z`,
  },
  {
    id: 'checkup-004',
    childId: 'child-001',
    childName: '张小宝',
    classId: 'class-001',
    className: '小太阳班',
    checkupType: CheckupType.NOON,
    checkupDate: TODAY,
    checkupTime: '12:30',
    temperature: 36.7,
    healthStatus: HealthStatus.HEALTHY,
    symptoms: [],
    throatCondition: '正常',
    handFootCondition: '正常',
    skinCondition: '正常',
    mentalState: '精神好',
    remarks: '',
    images: [],
    checkedBy: 'teacher-001',
    checkedByName: '王老师',
    createdAt: `${TODAY}T12:30:00.000Z`,
    updatedAt: `${TODAY}T12:30:00.000Z`,
  },
  {
    id: 'checkup-005',
    childId: 'child-003',
    childName: '王小壮',
    classId: 'class-002',
    className: '小月亮班',
    checkupType: CheckupType.NOON,
    checkupDate: TODAY,
    checkupTime: '12:35',
    temperature: 38.1,
    healthStatus: HealthStatus.ABNORMAL,
    symptoms: ['发烧', '咳嗽'],
    throatCondition: '红肿',
    handFootCondition: '正常',
    skinCondition: '正常',
    mentalState: '精神差',
    remarks: '已通知家长，建议就医',
    images: [],
    checkedBy: 'teacher-002',
    checkedByName: '李老师',
    createdAt: `${TODAY}T12:35:00.000Z`,
    updatedAt: `${TODAY}T12:35:00.000Z`,
  },
  {
    id: 'checkup-006',
    childId: 'child-001',
    childName: '张小宝',
    classId: 'class-001',
    className: '小太阳班',
    checkupType: CheckupType.MORNING,
    checkupDate: YESTERDAY,
    checkupTime: '08:12',
    temperature: 36.6,
    healthStatus: HealthStatus.HEALTHY,
    symptoms: [],
    throatCondition: '正常',
    handFootCondition: '正常',
    skinCondition: '正常',
    mentalState: '精神好',
    remarks: '',
    images: [],
    checkedBy: 'teacher-001',
    checkedByName: '王老师',
    createdAt: `${YESTERDAY}T08:12:00.000Z`,
    updatedAt: `${YESTERDAY}T08:12:00.000Z`,
  },
];

/**
 * Mock喂药记录数据
 */
let mockMedications: MedicationRecord[] = [
  {
    id: 'medication-001',
    childId: 'child-003',
    childName: '王小壮',
    classId: 'class-002',
    className: '小月亮班',
    medicineName: '小儿氨酚黄那敏颗粒',
    dosage: '半袋/次',
    administrationRoute: '口服',
    frequency: '每日3次',
    prescribedTimes: ['08:00', '12:00', '16:00'],
    startDate: TODAY,
    endDate: new Date(Date.now() + 3 * 86400000).toISOString().split('T')[0],
    instructions: '饭后服用，温水冲服',
    guardianConsent: true,
    consentImage: 'https://example.com/consent-001.jpg',
    status: 'ACTIVE',
    administrationLogs: [
      {
        id: 'med-log-001',
        medicationId: 'medication-001',
        scheduledTime: `${TODAY} 08:00`,
        administeredTime: `${TODAY} 08:05`,
        administeredBy: 'teacher-002',
        administeredByName: '李老师',
        actualDosage: '半袋',
        notes: '顺利服用',
        images: [],
        status: 'ADMINISTERED',
      },
      {
        id: 'med-log-002',
        medicationId: 'medication-001',
        scheduledTime: `${TODAY} 12:00`,
        status: 'PENDING',
        images: [],
      },
      {
        id: 'med-log-003',
        medicationId: 'medication-001',
        scheduledTime: `${TODAY} 16:00`,
        status: 'PENDING',
        images: [],
      },
    ],
    createdBy: 'teacher-002',
    createdByName: '李老师',
    createdAt: `${TODAY}T07:30:00.000Z`,
    updatedAt: `${TODAY}T08:05:00.000Z`,
  },
  {
    id: 'medication-002',
    childId: 'child-001',
    childName: '张小宝',
    classId: 'class-001',
    className: '小太阳班',
    medicineName: '维生素D滴剂',
    dosage: '400IU/次',
    administrationRoute: '口服',
    frequency: '每日1次',
    prescribedTimes: ['09:00'],
    startDate: WEEK_AGO,
    endDate: new Date(Date.now() + 90 * 86400000).toISOString().split('T')[0],
    instructions: '每天早餐后服用',
    guardianConsent: true,
    status: 'ACTIVE',
    administrationLogs: [
      {
        id: 'med-log-004',
        medicationId: 'medication-002',
        scheduledTime: `${TODAY} 09:00`,
        administeredTime: `${TODAY} 09:10`,
        administeredBy: 'teacher-001',
        administeredByName: '王老师',
        actualDosage: '400IU',
        notes: '',
        images: [],
        status: 'ADMINISTERED',
      },
    ],
    createdBy: 'teacher-001',
    createdByName: '王老师',
    createdAt: `${WEEK_AGO}T10:00:00.000Z`,
    updatedAt: `${TODAY}T09:10:00.000Z`,
  },
];

/**
 * Mock异常事件数据
 */
let mockIncidents: IncidentRecord[] = [
  {
    id: 'incident-001',
    childId: 'child-003',
    childName: '王小壮',
    classId: 'class-002',
    className: '小月亮班',
    incidentType: IncidentType.FEVER,
    severity: 'MEDIUM',
    incidentTime: `${TODAY} 12:30`,
    location: '教室',
    description: '午检时发现孩子体温38.1°C，伴有咳嗽症状，精神状态较差。立即通知家长并安排在观察室休息，给予物理降温。',
    symptoms: ['发烧38.1°C', '咳嗽', '精神差'],
    measuresTaken: ['安排观察室休息', '温水擦浴物理降温', '多喝水', '每30分钟测量体温一次'],
    notifiedGuardians: ['parent-002'],
    notifiedTime: `${TODAY} 12:40`,
    notifiedMethod: 'PHONE',
    medicalAttention: false,
    images: [],
    followUpRequired: true,
    followUpNotes: '建议家长带孩子就医检查，明日入园需提供医院诊断证明',
    reportedBy: 'teacher-002',
    reportedByName: '李老师',
    createdAt: `${TODAY}T12:45:00.000Z`,
    updatedAt: `${TODAY}T12:45:00.000Z`,
  },
  {
    id: 'incident-002',
    childId: 'child-005',
    childName: '孙小乐',
    classId: 'class-003',
    className: '小星星班',
    incidentType: IncidentType.INJURY,
    severity: 'LOW',
    incidentTime: `${YESTERDAY} 15:20`,
    location: '户外活动区',
    description: '户外活动跑步时不慎摔倒，左膝盖轻微擦伤。已进行伤口消毒处理，孩子情绪稳定。',
    symptoms: ['左膝盖擦伤'],
    measuresTaken: ['生理盐水冲洗伤口', '碘伏消毒', '创可贴覆盖'],
    notifiedGuardians: ['parent-001'],
    notifiedTime: `${YESTERDAY} 15:30`,
    notifiedMethod: 'MESSAGE',
    medicalAttention: false,
    images: ['https://example.com/injury-001.jpg'],
    followUpRequired: false,
    reportedBy: 'teacher-003',
    reportedByName: '张老师',
    createdAt: `${YESTERDAY}T15:35:00.000Z`,
    updatedAt: `${YESTERDAY}T15:35:00.000Z`,
  },
  {
    id: 'incident-003',
    childId: 'child-004',
    childName: '赵小萌',
    classId: 'class-002',
    className: '小月亮班',
    incidentType: IncidentType.ALLERGY,
    severity: 'MEDIUM',
    incidentTime: `${TWO_DAYS_AGO} 11:30`,
    location: '餐厅',
    description: '午餐食用鸡蛋后出现面部红疹，经确认孩子对鸡蛋过敏但未在档案中记录。已给予抗过敏药物并通知家长。',
    symptoms: ['面部红疹', '瘙痒'],
    measuresTaken: ['停止食用可疑食物', '口服氯雷他定', '观察30分钟', '更新过敏档案'],
    notifiedGuardians: ['parent-002'],
    notifiedTime: `${TWO_DAYS_AGO} 11:45`,
    notifiedMethod: 'PHONE',
    medicalAttention: false,
    images: [],
    followUpRequired: true,
    followUpNotes: '提醒家长完善孩子的过敏档案信息',
    reportedBy: 'teacher-002',
    reportedByName: '李老师',
    createdAt: `${TWO_DAYS_AGO}T12:00:00.000Z`,
    updatedAt: `${TWO_DAYS_AGO}T12:00:00.000Z`,
  },
];

/**
 * Mock健康提醒数据
 */
let mockReminders: HealthReminder[] = [
  {
    id: 'reminder-001',
    childId: 'child-001',
    childName: '张小宝',
    classId: 'class-001',
    className: '小太阳班',
    reminderType: ReminderType.VACCINE,
    title: '麻腮风疫苗第二针',
    description: '按照国家免疫规划程序，需接种麻腮风疫苗第二针。请提前预约社区卫生服务中心。',
    scheduledDate: new Date(Date.now() + 5 * 86400000).toISOString().split('T')[0],
    scheduledTime: '09:00',
    repeatInterval: 'NONE',
    repeatCount: 0,
    status: ReminderStatus.PENDING,
    assignedTo: ['parent-001'],
    attachments: ['https://example.com/vaccine-schedule.pdf'],
    createdBy: 'teacher-001',
    createdAt: `${TODAY}T10:00:00.000Z`,
    updatedAt: `${TODAY}T10:00:00.000Z`,
  },
  {
    id: 'reminder-002',
    childId: 'child-002',
    childName: '李小美',
    classId: 'class-001',
    className: '小太阳班',
    reminderType: ReminderType.PHYSICAL_EXAM,
    title: '年度健康体检',
    description: '建议进行年度健康体检，包括身高体重测量、视力检查、听力检查、血常规等项目。',
    scheduledDate: new Date(Date.now() + 10 * 86400000).toISOString().split('T')[0],
    scheduledTime: '08:30',
    repeatInterval: 'YEARLY',
    repeatCount: 1,
    status: ReminderStatus.PENDING,
    assignedTo: ['parent-001', 'parent-002'],
    attachments: [],
    createdBy: 'teacher-001',
    createdAt: `${TODAY}T10:30:00.000Z`,
    updatedAt: `${TODAY}T10:30:00.000Z`,
  },
  {
    id: 'reminder-003',
    childId: 'child-003',
    childName: '王小壮',
    classId: 'class-002',
    className: '小月亮班',
    reminderType: ReminderType.FOLLOW_UP,
    title: '发热复诊提醒',
    description: '今日发热，建议明日复诊确认恢复情况。如夜间体温持续升高，请及时就医。',
    scheduledDate: new Date(Date.now() + 1 * 86400000).toISOString().split('T')[0],
    scheduledTime: '08:00',
    repeatInterval: 'NONE',
    repeatCount: 0,
    status: ReminderStatus.PENDING,
    assignedTo: ['parent-002', 'teacher-002'],
    attachments: [],
    createdBy: 'teacher-002',
    createdAt: `${TODAY}T13:00:00.000Z`,
    updatedAt: `${TODAY}T13:00:00.000Z`,
  },
  {
    id: 'reminder-004',
    childId: 'child-004',
    childName: '赵小萌',
    classId: 'class-002',
    className: '小月亮班',
    reminderType: ReminderType.OTHER,
    title: '补充过敏信息',
    description: '请家长在系统中补充完善孩子的过敏信息，包括过敏原、过敏反应、处理方式等。',
    scheduledDate: new Date(Date.now() + 2 * 86400000).toISOString().split('T')[0],
    repeatInterval: 'NONE',
    repeatCount: 0,
    status: ReminderStatus.OVERDUE,
    assignedTo: ['parent-002'],
    attachments: [],
    createdBy: 'teacher-002',
    createdAt: `${TWO_DAYS_AGO}T14:00:00.000Z`,
    updatedAt: `${TWO_DAYS_AGO}T14:00:00.000Z`,
  },
];

/**
 * Mock生长记录数据
 */
let mockGrowthRecords: GrowthRecord[] = [
  {
    id: 'growth-001',
    childId: 'child-001',
    childName: '张小宝',
    measurementDate: MONTH_AGO,
    heightCm: 95.5,
    weightKg: 14.8,
    headCircumferenceCm: 48.5,
    bmi: 16.2,
    heightPercentile: 65,
    weightPercentile: 55,
    bmiPercentile: 50,
    notes: '生长发育正常',
    recordedBy: 'teacher-001',
    createdAt: `${MONTH_AGO}T10:00:00.000Z`,
    updatedAt: `${MONTH_AGO}T10:00:00.000Z`,
  },
  {
    id: 'growth-002',
    childId: 'child-001',
    childName: '张小宝',
    measurementDate: TWO_DAYS_AGO,
    heightCm: 96.2,
    weightKg: 15.2,
    headCircumferenceCm: 48.6,
    bmi: 16.4,
    heightPercentile: 68,
    weightPercentile: 58,
    bmiPercentile: 52,
    notes: '身高体重均有增长',
    recordedBy: 'teacher-001',
    createdAt: `${TWO_DAYS_AGO}T09:30:00.000Z`,
    updatedAt: `${TWO_DAYS_AGO}T09:30:00.000Z`,
  },
  {
    id: 'growth-003',
    childId: 'child-002',
    childName: '李小美',
    measurementDate: MONTH_AGO,
    heightCm: 93.8,
    weightKg: 13.9,
    headCircumferenceCm: 47.8,
    bmi: 15.8,
    heightPercentile: 55,
    weightPercentile: 40,
    bmiPercentile: 35,
    notes: '体型偏瘦，建议增加营养',
    recordedBy: 'teacher-001',
    createdAt: `${MONTH_AGO}T10:15:00.000Z`,
    updatedAt: `${MONTH_AGO}T10:15:00.000Z`,
  },
  {
    id: 'growth-004',
    childId: 'child-003',
    childName: '王小壮',
    measurementDate: THREE_DAYS_AGO,
    heightCm: 98.5,
    weightKg: 16.8,
    bmi: 17.3,
    heightPercentile: 80,
    weightPercentile: 85,
    bmiPercentile: 78,
    notes: '高于平均水平，注意均衡饮食',
    recordedBy: 'teacher-002',
    createdAt: `${THREE_DAYS_AGO}T11:00:00.000Z`,
    updatedAt: `${THREE_DAYS_AGO}T11:00:00.000Z`,
  },
];

/**
 * 生成参考百分位数数据（简化版）
 */
function generateReferencePercentiles(): GrowthChartData['referencePercentiles'] {
  const ages = Array.from({ length: 48 }, (_, i) => i + 1);
  const generateCurve = (baseHeight: number, baseWeight: number, factor: number) => {
    return ages.map((age) => ({
      date: `第${age}月`,
      value: +(baseHeight + age * factor).toFixed(1),
    }));
  };
  return {
    p3: generateCurve(65, 5, 0.18),
    p15: generateCurve(68, 6, 0.2),
    p50: generateCurve(72, 7.5, 0.22),
    p85: generateCurve(76, 9, 0.24),
    p97: generateCurve(79, 10.5, 0.26),
  };
}

/**
 * ========== 晨午检 Repository 函数 ==========
 */

/**
 * 获取晨午检记录列表
 */
export async function getCheckupList(
  query: CheckupQueryInput,
  dataScope: DataScope
): Promise<PaginatedData<CheckupRecord>> {
  console.log('[HealthRepo] 查询晨午检列表:', JSON.stringify(query));
  let records = [...mockCheckups];
  if (query.childId) records = records.filter((r) => r.childId === query.childId);
  if (query.classId) records = records.filter((r) => r.classId === query.classId);
  if (query.checkupType) records = records.filter((r) => r.checkupType === query.checkupType);
  if (query.healthStatus) records = records.filter((r) => r.healthStatus === query.healthStatus);
  if (query.startDate) records = records.filter((r) => r.checkupDate >= query.startDate!);
  if (query.endDate) records = records.filter((r) => r.checkupDate <= query.endDate!);
  if (dataScope.childIds && dataScope.childIds.length > 0) {
    records = records.filter((r) => dataScope.childIds!.includes(r.childId));
  }
  if (dataScope.classIds && dataScope.classIds.length > 0) {
    records = records.filter((r) => r.classId && dataScope.classIds!.includes(r.classId));
  }
  records.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  const total = records.length;
  const start = (query.page - 1) * query.pageSize;
  const items = records.slice(start, start + query.pageSize);
  return { total, page: query.page, pageSize: query.pageSize, items };
}

/**
 * 根据ID获取晨午检记录
 */
export async function getCheckupById(id: string): Promise<CheckupRecord | null> {
  console.log('[HealthRepo] 获取晨午检记录:', id);
  return mockCheckups.find((r) => r.id === id) || null;
}

/**
 * 创建晨午检记录
 */
export async function createCheckup(input: CreateCheckupInput, teacherId: string, teacherName: string): Promise<CheckupRecord> {
  console.log('[HealthRepo] 创建晨午检记录:', JSON.stringify(input));
  const now = new Date();
  const record: CheckupRecord = {
    id: `checkup-${generateId()}`,
    childId: input.childId,
    childName: CHILD_NAME_MAP[input.childId],
    classId: CHILD_CLASS_MAP[input.childId],
    className: CLASS_NAME_MAP[CHILD_CLASS_MAP[input.childId]],
    checkupType: input.checkupType,
    checkupDate: now.toISOString().split('T')[0],
    checkupTime: now.toTimeString().slice(0, 5),
    temperature: input.temperature,
    weight: input.weight,
    healthStatus: input.healthStatus,
    symptoms: input.symptoms || [],
    throatCondition: input.throatCondition,
    handFootCondition: input.handFootCondition,
    skinCondition: input.skinCondition,
    mentalState: input.mentalState,
    remarks: input.remarks,
    images: input.images || [],
    checkedBy: teacherId,
    checkedByName: teacherName,
    createdAt: now.toISOString(),
    updatedAt: now.toISOString(),
  };
  mockCheckups.unshift(record);
  return record;
}

/**
 * 更新晨午检记录
 */
export async function updateCheckup(id: string, input: UpdateCheckupInput): Promise<CheckupRecord | null> {
  console.log('[HealthRepo] 更新晨午检记录:', id, JSON.stringify(input));
  const index = mockCheckups.findIndex((r) => r.id === id);
  if (index === -1) return null;
  mockCheckups[index] = {
    ...mockCheckups[index],
    ...input,
    updatedAt: new Date().toISOString(),
  };
  return mockCheckups[index];
}

/**
 * 删除晨午检记录
 */
export async function deleteCheckup(id: string): Promise<boolean> {
  console.log('[HealthRepo] 删除晨午检记录:', id);
  const index = mockCheckups.findIndex((r) => r.id === id);
  if (index === -1) return false;
  mockCheckups.splice(index, 1);
  return true;
}

/**
 * ========== 喂药记录 Repository 函数 ==========
 */

/**
 * 获取喂药记录列表
 */
export async function getMedicationList(
  query: MedicationQueryInput,
  dataScope: DataScope
): Promise<PaginatedData<MedicationRecord>> {
  console.log('[HealthRepo] 查询喂药记录列表:', JSON.stringify(query));
  let records = [...mockMedications];
  if (query.childId) records = records.filter((r) => r.childId === query.childId);
  if (query.classId) records = records.filter((r) => r.classId === query.classId);
  if (query.status) records = records.filter((r) => r.status === query.status);
  if (query.startDate) records = records.filter((r) => r.endDate >= query.startDate!);
  if (query.endDate) records = records.filter((r) => r.startDate <= query.endDate!);
  if (dataScope.childIds && dataScope.childIds.length > 0) {
    records = records.filter((r) => dataScope.childIds!.includes(r.childId));
  }
  if (dataScope.classIds && dataScope.classIds.length > 0) {
    records = records.filter((r) => r.classId && dataScope.classIds!.includes(r.classId));
  }
  records.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  const total = records.length;
  const start = (query.page - 1) * query.pageSize;
  const items = records.slice(start, start + query.pageSize);
  return { total, page: query.page, pageSize: query.pageSize, items };
}

/**
 * 根据ID获取喂药记录
 */
export async function getMedicationById(id: string): Promise<MedicationRecord | null> {
  console.log('[HealthRepo] 获取喂药记录:', id);
  return mockMedications.find((r) => r.id === id) || null;
}

/**
 * 创建喂药记录
 */
export async function createMedication(input: CreateMedicationInput, teacherId: string, teacherName: string): Promise<MedicationRecord> {
  console.log('[HealthRepo] 创建喂药记录:', JSON.stringify(input));
  const now = new Date();
  const logs: MedicationLog[] = input.prescribedTime.map((time, idx) => ({
    id: `med-log-${generateId()}-${idx}`,
    medicationId: '',
    scheduledTime: `${input.startDate} ${time}`,
    status: 'PENDING',
    images: [],
  }));
  const record: MedicationRecord = {
    id: `medication-${generateId()}`,
    childId: input.childId,
    childName: CHILD_NAME_MAP[input.childId],
    classId: CHILD_CLASS_MAP[input.childId],
    className: CLASS_NAME_MAP[CHILD_CLASS_MAP[input.childId]],
    medicineName: input.medicineName,
    dosage: input.dosage,
    administrationRoute: input.administrationRoute,
    frequency: input.frequency,
    prescribedTimes: input.prescribedTime,
    startDate: input.startDate,
    endDate: input.endDate,
    instructions: input.instructions,
    guardianConsent: input.guardianConsent,
    consentImage: input.consentImage,
    status: 'ACTIVE',
    administrationLogs: logs.map((l) => ({ ...l, medicationId: `medication-${generateId()}` })),
    createdBy: teacherId,
    createdByName: teacherName,
    createdAt: now.toISOString(),
    updatedAt: now.toISOString(),
  };
  mockMedications.unshift(record);
  return record;
}

/**
 * 更新喂药记录
 */
export async function updateMedication(id: string, input: UpdateMedicationInput): Promise<MedicationRecord | null> {
  console.log('[HealthRepo] 更新喂药记录:', id, JSON.stringify(input));
  const index = mockMedications.findIndex((r) => r.id === id);
  if (index === -1) return null;
  const updatedFields: Partial<MedicationRecord> = {};
  if (input.prescribedTime) {
    updatedFields.prescribedTimes = input.prescribedTime;
  }
  mockMedications[index] = {
    ...mockMedications[index],
    ...input,
    ...updatedFields,
    updatedAt: new Date().toISOString(),
  } as MedicationRecord;
  return mockMedications[index];
}

/**
 * 删除喂药记录
 */
export async function deleteMedication(id: string): Promise<boolean> {
  console.log('[HealthRepo] 删除喂药记录:', id);
  const index = mockMedications.findIndex((r) => r.id === id);
  if (index === -1) return false;
  mockMedications.splice(index, 1);
  return true;
}

/**
 * 执行喂药操作
 */
export async function administerMedication(
  medicationId: string,
  logId: string,
  input: AdministerMedicationInput
): Promise<MedicationRecord | null> {
  console.log('[HealthRepo] 执行喂药:', medicationId, logId);
  const recordIndex = mockMedications.findIndex((r) => r.id === medicationId);
  if (recordIndex === -1) return null;
  const logIndex = mockMedications[recordIndex].administrationLogs.findIndex((l) => l.id === logId);
  if (logIndex === -1) return null;
  mockMedications[recordIndex].administrationLogs[logIndex] = {
    ...mockMedications[recordIndex].administrationLogs[logIndex],
    administeredTime: input.administeredTime,
    administeredBy: input.administeredBy,
    administeredByName: TEACHER_NAME_MAP[input.administeredBy],
    actualDosage: input.actualDosage,
    notes: input.notes,
    images: input.images || [],
    status: 'ADMINISTERED',
  };
  mockMedications[recordIndex].updatedAt = new Date().toISOString();
  return mockMedications[recordIndex];
}

/**
 * ========== 异常事件 Repository 函数 ==========
 */

/**
 * 获取异常事件列表
 */
export async function getIncidentList(
  query: IncidentQueryInput,
  dataScope: DataScope
): Promise<PaginatedData<IncidentRecord>> {
  console.log('[HealthRepo] 查询异常事件列表:', JSON.stringify(query));
  let records = [...mockIncidents];
  if (query.childId) records = records.filter((r) => r.childId === query.childId);
  if (query.classId) records = records.filter((r) => r.classId === query.classId);
  if (query.incidentType) records = records.filter((r) => r.incidentType === query.incidentType);
  if (query.severity) records = records.filter((r) => r.severity === query.severity);
  if (query.startDate) records = records.filter((r) => r.incidentTime >= query.startDate!);
  if (query.endDate) records = records.filter((r) => r.incidentTime <= query.endDate + ' 23:59');
  if (dataScope.childIds && dataScope.childIds.length > 0) {
    records = records.filter((r) => dataScope.childIds!.includes(r.childId));
  }
  if (dataScope.classIds && dataScope.classIds.length > 0) {
    records = records.filter((r) => r.classId && dataScope.classIds!.includes(r.classId));
  }
  records.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  const total = records.length;
  const start = (query.page - 1) * query.pageSize;
  const items = records.slice(start, start + query.pageSize);
  return { total, page: query.page, pageSize: query.pageSize, items };
}

/**
 * 根据ID获取异常事件
 */
export async function getIncidentById(id: string): Promise<IncidentRecord | null> {
  console.log('[HealthRepo] 获取异常事件:', id);
  return mockIncidents.find((r) => r.id === id) || null;
}

/**
 * 创建异常事件
 */
export async function createIncident(input: CreateIncidentInput, reporterId: string, reporterName: string): Promise<IncidentRecord> {
  console.log('[HealthRepo] 创建异常事件:', JSON.stringify(input));
  const now = new Date();
  const record: IncidentRecord = {
    id: `incident-${generateId()}`,
    childId: input.childId,
    childName: CHILD_NAME_MAP[input.childId],
    classId: CHILD_CLASS_MAP[input.childId],
    className: CLASS_NAME_MAP[CHILD_CLASS_MAP[input.childId]],
    incidentType: input.incidentType,
    severity: input.severity,
    incidentTime: input.incidentTime,
    location: input.location,
    description: input.description,
    symptoms: input.symptoms || [],
    measuresTaken: input.measuresTaken || [],
    notifiedGuardians: input.notifiedGuardians || [],
    notifiedTime: input.notifiedTime,
    notifiedMethod: input.notifiedMethod,
    medicalAttention: input.medicalAttention,
    medicalDetails: input.medicalDetails,
    images: input.images || [],
    followUpRequired: input.followUpRequired,
    followUpNotes: input.followUpNotes,
    reportedBy: reporterId,
    reportedByName: reporterName,
    createdAt: now.toISOString(),
    updatedAt: now.toISOString(),
  };
  mockIncidents.unshift(record);
  return record;
}

/**
 * 更新异常事件
 */
export async function updateIncident(id: string, input: UpdateIncidentInput): Promise<IncidentRecord | null> {
  console.log('[HealthRepo] 更新异常事件:', id, JSON.stringify(input));
  const index = mockIncidents.findIndex((r) => r.id === id);
  if (index === -1) return null;
  mockIncidents[index] = {
    ...mockIncidents[index],
    ...input,
    updatedAt: new Date().toISOString(),
  };
  return mockIncidents[index];
}

/**
 * 删除异常事件
 */
export async function deleteIncident(id: string): Promise<boolean> {
  console.log('[HealthRepo] 删除异常事件:', id);
  const index = mockIncidents.findIndex((r) => r.id === id);
  if (index === -1) return false;
  mockIncidents.splice(index, 1);
  return true;
}

/**
 * ========== 健康提醒 Repository 函数 ==========
 */

/**
 * 获取健康提醒列表
 */
export async function getReminderList(
  params: { childId?: string; status?: ReminderStatus; type?: ReminderType; startDate?: string; endDate?: string },
  dataScope: DataScope
): Promise<HealthReminder[]> {
  console.log('[HealthRepo] 查询健康提醒列表:', JSON.stringify(params));
  let records = [...mockReminders];
  if (params.childId) records = records.filter((r) => r.childId === params.childId);
  if (params.status) records = records.filter((r) => r.status === params.status);
  if (params.type) records = records.filter((r) => r.reminderType === params.type);
  if (params.startDate) records = records.filter((r) => r.scheduledDate >= params.startDate!);
  if (params.endDate) records = records.filter((r) => r.scheduledDate <= params.endDate!);
  if (dataScope.childIds && dataScope.childIds.length > 0) {
    records = records.filter((r) => dataScope.childIds!.includes(r.childId));
  }
  if (dataScope.classIds && dataScope.classIds.length > 0) {
    records = records.filter((r) => r.classId && dataScope.classIds!.includes(r.classId));
  }
  records.sort((a, b) => new Date(a.scheduledDate).getTime() - new Date(b.scheduledDate).getTime());
  return records;
}

/**
 * 根据ID获取健康提醒
 */
export async function getReminderById(id: string): Promise<HealthReminder | null> {
  console.log('[HealthRepo] 获取健康提醒:', id);
  return mockReminders.find((r) => r.id === id) || null;
}

/**
 * 创建健康提醒
 */
export async function createReminder(input: CreateReminderInput, creatorId: string): Promise<HealthReminder> {
  console.log('[HealthRepo] 创建健康提醒:', JSON.stringify(input));
  const now = new Date();
  const record: HealthReminder = {
    id: `reminder-${generateId()}`,
    childId: input.childId,
    childName: CHILD_NAME_MAP[input.childId],
    classId: CHILD_CLASS_MAP[input.childId],
    className: CLASS_NAME_MAP[CHILD_CLASS_MAP[input.childId]],
    reminderType: input.reminderType,
    title: input.title,
    description: input.description,
    scheduledDate: input.scheduledDate,
    scheduledTime: input.scheduledTime,
    repeatInterval: input.repeatInterval,
    repeatCount: input.repeatCount,
    status: input.status,
    assignedTo: input.assignedTo || [],
    attachments: input.attachments || [],
    createdBy: creatorId,
    createdAt: now.toISOString(),
    updatedAt: now.toISOString(),
  };
  mockReminders.unshift(record);
  return record;
}

/**
 * 更新健康提醒
 */
export async function updateReminder(id: string, input: UpdateReminderInput): Promise<HealthReminder | null> {
  console.log('[HealthRepo] 更新健康提醒:', id, JSON.stringify(input));
  const index = mockReminders.findIndex((r) => r.id === id);
  if (index === -1) return null;
  mockReminders[index] = {
    ...mockReminders[index],
    ...input,
    updatedAt: new Date().toISOString(),
  };
  return mockReminders[index];
}

/**
 * 完成提醒
 */
export async function completeReminder(id: string, userId: string): Promise<HealthReminder | null> {
  console.log('[HealthRepo] 完成提醒:', id);
  const index = mockReminders.findIndex((r) => r.id === id);
  if (index === -1) return null;
  const now = new Date();
  mockReminders[index] = {
    ...mockReminders[index],
    status: ReminderStatus.COMPLETED,
    completedAt: now.toISOString(),
    completedBy: userId,
    updatedAt: now.toISOString(),
  };
  return mockReminders[index];
}

/**
 * 删除健康提醒
 */
export async function deleteReminder(id: string): Promise<boolean> {
  console.log('[HealthRepo] 删除健康提醒:', id);
  const index = mockReminders.findIndex((r) => r.id === id);
  if (index === -1) return false;
  mockReminders.splice(index, 1);
  return true;
}

/**
 * ========== 生长记录 Repository 函数 ==========
 */

/**
 * 获取生长记录列表
 */
export async function getGrowthRecords(childId: string, startDate?: string, endDate?: string): Promise<GrowthRecord[]> {
  console.log('[HealthRepo] 查询生长记录:', childId);
  let records = mockGrowthRecords.filter((r) => r.childId === childId);
  if (startDate) records = records.filter((r) => r.measurementDate >= startDate);
  if (endDate) records = records.filter((r) => r.measurementDate <= endDate);
  records.sort((a, b) => new Date(a.measurementDate).getTime() - new Date(b.measurementDate).getTime());
  return records;
}

/**
 * 创建生长记录
 */
export async function createGrowthRecord(input: CreateGrowthRecordInput, recorderId: string): Promise<GrowthRecord> {
  console.log('[HealthRepo] 创建生长记录:', JSON.stringify(input));
  const now = new Date();
  const bmi = input.bmi || +(input.weightKg / ((input.heightCm / 100) ** 2)).toFixed(1);
  const record: GrowthRecord = {
    id: `growth-${generateId()}`,
    childId: input.childId,
    childName: CHILD_NAME_MAP[input.childId],
    measurementDate: input.measurementDate,
    heightCm: input.heightCm,
    weightKg: input.weightKg,
    headCircumferenceCm: input.headCircumferenceCm,
    bmi,
    notes: input.notes,
    recordedBy: recorderId,
    createdAt: now.toISOString(),
    updatedAt: now.toISOString(),
  };
  mockGrowthRecords.push(record);
  return record;
}

/**
 * 获取生长曲线数据
 */
export async function getGrowthChartData(childId: string, childName: string, gender: 'MALE' | 'FEMALE', birthDate: string): Promise<GrowthChartData> {
  console.log('[HealthRepo] 获取生长曲线数据:', childId);
  const records = await getGrowthRecords(childId);
  const birth = new Date(birthDate);
  const now = new Date();
  const ageMonths = Math.floor((now.getTime() - birth.getTime()) / (30 * 24 * 60 * 60 * 1000));
  return {
    childId,
    childName,
    gender,
    birthDate,
    ageMonths,
    heightTrend: records.map((r) => ({ date: r.measurementDate, value: r.heightCm, percentile: r.heightPercentile })),
    weightTrend: records.map((r) => ({ date: r.measurementDate, value: r.weightKg, percentile: r.weightPercentile })),
    bmiTrend: records.filter((r) => r.bmi).map((r) => ({ date: r.measurementDate, value: r.bmi!, percentile: r.bmiPercentile })),
    headCircumferenceTrend: records
      .filter((r) => r.headCircumferenceCm)
      .map((r) => ({ date: r.measurementDate, value: r.headCircumferenceCm! })),
    latestRecord: records[records.length - 1],
    referencePercentiles: generateReferencePercentiles(),
  };
}

/**
 * ========== 健康概览与统计 Repository 函数 ==========
 */

/**
 * 获取孩子健康概览
 */
export async function getChildHealthOverview(childId: string): Promise<ChildHealthOverview> {
  console.log('[HealthRepo] 获取孩子健康概览:', childId);
  const childCheckups = mockCheckups.filter((r) => r.childId === childId).sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
  const latestCheckup = childCheckups[0];
  const activeMedications = mockMedications.filter((r) => r.childId === childId && r.status === 'ACTIVE').length;
  const recentIncidents = mockIncidents.filter((r) => {
    const diff = (Date.now() - new Date(r.createdAt).getTime()) / (1000 * 60 * 60 * 24);
    return r.childId === childId && diff <= 30;
  }).length;
  const upcomingReminders = mockReminders.filter((r) => {
    return r.childId === childId && (r.status === ReminderStatus.PENDING || r.status === ReminderStatus.OVERDUE);
  }).length;
  const childGrowth = mockGrowthRecords.filter((r) => r.childId === childId).sort(
    (a, b) => new Date(b.measurementDate).getTime() - new Date(a.measurementDate).getTime()
  );
  const latestGrowth = childGrowth[0];
  const allergyCount = childId === 'child-004' ? 1 : 0;
  return {
    childId,
    childName: CHILD_NAME_MAP[childId] || childId,
    className: CLASS_NAME_MAP[CHILD_CLASS_MAP[childId]],
    latestCheckup: latestCheckup
      ? {
          type: latestCheckup.checkupType,
          date: latestCheckup.checkupDate,
          temperature: latestCheckup.temperature,
          status: latestCheckup.healthStatus,
        }
      : undefined,
    activeMedications,
    recentIncidents,
    upcomingReminders,
    latestGrowth: latestGrowth
      ? {
          date: latestGrowth.measurementDate,
          heightCm: latestGrowth.heightCm,
          weightKg: latestGrowth.weightKg,
          bmi: latestGrowth.bmi,
        }
      : undefined,
    allergyCount,
  };
}

/**
 * 获取健康统计数据
 */
export async function getHealthStatistics(startDate: string, endDate: string, dataScope: DataScope): Promise<HealthStatistics> {
  console.log('[HealthRepo] 获取健康统计:', startDate, endDate);
  let checkups = mockCheckups.filter((r) => r.checkupDate >= startDate && r.checkupDate <= endDate);
  let incidents = mockIncidents.filter((r) => r.incidentTime >= startDate && r.incidentTime <= endDate + ' 23:59');
  let medications = mockMedications;
  let reminders = mockReminders.filter((r) => r.scheduledDate >= startDate && r.scheduledDate <= endDate);
  if (dataScope.childIds && dataScope.childIds.length > 0) {
    checkups = checkups.filter((r) => dataScope.childIds!.includes(r.childId));
    incidents = incidents.filter((r) => dataScope.childIds!.includes(r.childId));
    medications = medications.filter((r) => dataScope.childIds!.includes(r.childId));
    reminders = reminders.filter((r) => dataScope.childIds!.includes(r.childId));
  }
  if (dataScope.classIds && dataScope.classIds.length > 0) {
    checkups = checkups.filter((r) => r.classId && dataScope.classIds!.includes(r.classId));
    incidents = incidents.filter((r) => r.classId && dataScope.classIds!.includes(r.classId));
    medications = medications.filter((r) => r.classId && dataScope.classIds!.includes(r.classId));
    reminders = reminders.filter((r) => r.classId && dataScope.classIds!.includes(r.classId));
  }
  const incidentByType: Record<string, number> = {};
  const incidentBySeverity: Record<string, number> = {};
  (Object.keys(IncidentType) as (keyof typeof IncidentType)[]).forEach((k) => (incidentByType[k] = 0));
  ['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'].forEach((k) => (incidentBySeverity[k] = 0));
  incidents.forEach((r) => {
    incidentByType[r.incidentType]++;
    incidentBySeverity[r.severity]++;
  });
  const administeredLogs = medications.flatMap((m) => m.administrationLogs).filter((l) => l.status === 'ADMINISTERED');
  const totalLogs = medications.flatMap((m) => m.administrationLogs).filter((l) => l.status !== 'PENDING');
  return {
    dateRange: { start: startDate, end: endDate },
    checkupStats: {
      total: checkups.length,
      morningCount: checkups.filter((r) => r.checkupType === CheckupType.MORNING).length,
      noonCount: checkups.filter((r) => r.checkupType === CheckupType.NOON).length,
      healthyCount: checkups.filter((r) => r.healthStatus === HealthStatus.HEALTHY).length,
      observationCount: checkups.filter((r) => r.healthStatus === HealthStatus.OBSERVATION).length,
      abnormalCount: checkups.filter((r) => r.healthStatus === HealthStatus.ABNORMAL).length,
      feverCount: checkups.filter((r) => r.temperature >= 37.5).length,
    },
    incidentStats: {
      total: incidents.length,
      byType: incidentByType as any,
      bySeverity: incidentBySeverity,
      medicalAttentionCount: incidents.filter((r) => r.medicalAttention).length,
    },
    medicationStats: {
      activeCount: medications.filter((r) => r.status === 'ACTIVE').length,
      administeredCount: administeredLogs.length,
      adherenceRate: totalLogs.length > 0 ? +(administeredLogs.length / totalLogs.length).toFixed(2) : 1,
    },
    reminderStats: {
      total: reminders.length,
      pendingCount: reminders.filter((r) => r.status === ReminderStatus.PENDING).length,
      completedCount: reminders.filter((r) => r.status === ReminderStatus.COMPLETED).length,
      overdueCount: reminders.filter((r) => r.status === ReminderStatus.OVERDUE).length,
    },
  };
}
