/**
 * 照护记录模块 数据访问层 (Repository)
 * 使用Mock数据模拟数据库查询，便于前端对接
 */
import { generateId } from '../../common/utils/crypto';
import {
  CareRecord,
  CreateCareRecordRequest,
  UpdateCareRecordRequest,
  CareRecordQueryParams,
  DailyClassSummary,
  ChildDailyTimeline,
  CreateCareSchemaRequest,
  UpdateCareSchemaRequest,
} from './care.dto';
import {
  DEFAULT_CARE_SCHEMAS,
  CareSchemaDefinition,
  RECORD_TYPE_LABELS,
  validatePayloadByType,
} from './care.schema';

/**
 * 孩子名称映射
 */
const CHILD_NAME_MAP: Record<string, string> = {
  'child-001': '张小宝',
  'child-002': '李小美',
  'child-003': '王小豆',
  'child-004': '赵小乐',
  'child-005': '孙小芳',
  'child-006': '周小杰',
};

const CLASS_NAME_MAP: Record<string, string> = {
  'class-001': '小一班',
  'class-002': '小二班',
  'class-003': '中一班',
};

const TEACHER_NAME_MAP: Record<string, string> = {
  'teacher-001': '李老师',
  'teacher-002': '王老师',
  'teacher-003': '陈老师',
  'teacher-004': '赵老师',
};

/**
 * 生成今日时间偏移
 */
function todayOffset(hour: number, minute: number = 0): string {
  const d = new Date();
  d.setHours(hour, minute, 0, 0);
  return d.toISOString();
}

/**
 * 模拟照护记录数据
 */
let MOCK_CARE_RECORDS: CareRecord[] = [
  {
    id: 'care-001',
    childId: 'child-001',
    childName: '张小宝',
    classId: 'class-001',
    className: '小一班',
    teacherId: 'teacher-001',
    teacherName: '李老师',
    recordType: 'meal',
    recordTypeLabel: '用餐',
    recordedAt: todayOffset(8, 0),
    payload: { foodType: 'breakfast', menu: '牛奶+鸡蛋+面包', appetite: 5, portions: 1 },
    note: '早餐吃得很好',
    attachments: [],
    createdAt: todayOffset(8, 5),
    updatedAt: todayOffset(8, 5),
  },
  {
    id: 'care-002',
    childId: 'child-001',
    childName: '张小宝',
    classId: 'class-001',
    className: '小一班',
    teacherId: 'teacher-001',
    teacherName: '李老师',
    recordType: 'water',
    recordTypeLabel: '喝水',
    recordedAt: todayOffset(9, 0),
    payload: { amountMl: 150, temperature: 'warm' },
    attachments: [],
    createdAt: todayOffset(9, 2),
    updatedAt: todayOffset(9, 2),
  },
  {
    id: 'care-003',
    childId: 'child-001',
    childName: '张小宝',
    classId: 'class-001',
    className: '小一班',
    teacherId: 'teacher-001',
    teacherName: '李老师',
    recordType: 'toilet',
    recordTypeLabel: '如厕',
    recordedAt: todayOffset(9, 30),
    payload: { type: 'urine', amount: 'medium' },
    attachments: [],
    createdAt: todayOffset(9, 32),
    updatedAt: todayOffset(9, 32),
  },
  {
    id: 'care-004',
    childId: 'child-001',
    childName: '张小宝',
    classId: 'class-001',
    className: '小一班',
    teacherId: 'teacher-002',
    teacherName: '王老师',
    recordType: 'meal',
    recordTypeLabel: '用餐',
    recordedAt: todayOffset(12, 0),
    payload: { foodType: 'lunch', menu: '红烧肉+青菜+米饭+汤', appetite: 4, portions: 1 },
    note: '青菜吃得少',
    attachments: [],
    createdAt: todayOffset(12, 10),
    updatedAt: todayOffset(12, 10),
  },
  {
    id: 'care-005',
    childId: 'child-001',
    childName: '张小宝',
    classId: 'class-001',
    className: '小一班',
    teacherId: 'teacher-002',
    teacherName: '王老师',
    recordType: 'nap',
    recordTypeLabel: '午睡',
    recordedAt: todayOffset(13, 0),
    payload: {
      startAt: todayOffset(13, 0),
      endAt: todayOffset(15, 0),
      quality: 'good',
      snoring: false,
    },
    attachments: [],
    createdAt: todayOffset(15, 5),
    updatedAt: todayOffset(15, 5),
  },
  {
    id: 'care-006',
    childId: 'child-001',
    childName: '张小宝',
    classId: 'class-001',
    className: '小一班',
    teacherId: 'teacher-002',
    teacherName: '王老师',
    recordType: 'temperature',
    recordTypeLabel: '体温',
    recordedAt: todayOffset(15, 30),
    payload: { value: 36.5, site: 'axillary', abnormal: false },
    attachments: [],
    createdAt: todayOffset(15, 32),
    updatedAt: todayOffset(15, 32),
  },
  {
    id: 'care-007',
    childId: 'child-001',
    childName: '张小宝',
    classId: 'class-001',
    className: '小一班',
    teacherId: 'teacher-001',
    teacherName: '李老师',
    recordType: 'emotion',
    recordTypeLabel: '情绪',
    recordedAt: todayOffset(16, 0),
    payload: { mood: 'happy', trigger: '和小朋友玩游戏' },
    attachments: [],
    createdAt: todayOffset(16, 2),
    updatedAt: todayOffset(16, 2),
  },
  {
    id: 'care-008',
    childId: 'child-002',
    childName: '李小美',
    classId: 'class-001',
    className: '小一班',
    teacherId: 'teacher-001',
    teacherName: '李老师',
    recordType: 'meal',
    recordTypeLabel: '用餐',
    recordedAt: todayOffset(8, 0),
    payload: { foodType: 'breakfast', menu: '牛奶+鸡蛋+面包', appetite: 4, portions: 1 },
    attachments: [],
    createdAt: todayOffset(8, 5),
    updatedAt: todayOffset(8, 5),
  },
  {
    id: 'care-009',
    childId: 'child-002',
    childName: '李小美',
    classId: 'class-001',
    className: '小一班',
    teacherId: 'teacher-001',
    teacherName: '李老师',
    recordType: 'water',
    recordTypeLabel: '喝水',
    recordedAt: todayOffset(10, 0),
    payload: { amountMl: 120, temperature: 'warm' },
    attachments: [],
    createdAt: todayOffset(10, 2),
    updatedAt: todayOffset(10, 2),
  },
  {
    id: 'care-010',
    childId: 'child-002',
    childName: '李小美',
    classId: 'class-001',
    className: '小一班',
    teacherId: 'teacher-002',
    teacherName: '王老师',
    recordType: 'nap',
    recordTypeLabel: '午睡',
    recordedAt: todayOffset(13, 0),
    payload: {
      startAt: todayOffset(13, 15),
      endAt: todayOffset(15, 15),
      quality: 'normal',
    },
    attachments: [],
    createdAt: todayOffset(15, 18),
    updatedAt: todayOffset(15, 18),
  },
  {
    id: 'care-011',
    childId: 'child-003',
    childName: '王小豆',
    classId: 'class-002',
    className: '小二班',
    teacherId: 'teacher-001',
    teacherName: '李老师',
    recordType: 'meal',
    recordTypeLabel: '用餐',
    recordedAt: todayOffset(8, 0),
    payload: { foodType: 'breakfast', menu: '小米粥+包子', appetite: 3, portions: 1 },
    attachments: [],
    createdAt: todayOffset(8, 5),
    updatedAt: todayOffset(8, 5),
  },
  {
    id: 'care-012',
    childId: 'child-003',
    childName: '王小豆',
    classId: 'class-002',
    className: '小二班',
    teacherId: 'teacher-004',
    teacherName: '赵老师',
    recordType: 'temperature',
    recordTypeLabel: '体温',
    recordedAt: todayOffset(8, 30),
    payload: { value: 37.3, site: 'axillary', abnormal: true },
    note: '体温偏高，已通知家长观察',
    attachments: [],
    createdAt: todayOffset(8, 32),
    updatedAt: todayOffset(8, 32),
  },
];

/**
 * 模拟CareSchema数据
 */
let MOCK_CARE_SCHEMAS: CareSchemaDefinition[] = [...DEFAULT_CARE_SCHEMAS];

/**
 * 为记录补充关联信息
 */
function enrichRecord(record: CareRecord): CareRecord {
  return {
    ...record,
    childName: record.childName || CHILD_NAME_MAP[record.childId],
    className: record.className || CLASS_NAME_MAP[record.classId],
    teacherName: record.teacherName || TEACHER_NAME_MAP[record.teacherId],
    recordTypeLabel: record.recordTypeLabel || RECORD_TYPE_LABELS[record.recordType] || record.recordType,
  };
}

/**
 * 查询照护记录列表
 */
export async function queryCareRecords(params: CareRecordQueryParams & {
  childIds?: string[];
  classIds?: string[];
}): Promise<{ list: CareRecord[]; total: number }> {
  console.log('[CareRepo] queryCareRecords');
  let filtered = [...MOCK_CARE_RECORDS];

  if (params.childIds) {
    filtered = filtered.filter((r) => params.childIds!.includes(r.childId));
  }
  if (params.classIds) {
    filtered = filtered.filter((r) => params.classIds!.includes(r.classId));
  }
  if (params.childId) {
    filtered = filtered.filter((r) => r.childId === params.childId);
  }
  if (params.classId) {
    filtered = filtered.filter((r) => r.classId === params.classId);
  }
  if (params.recordType) {
    filtered = filtered.filter((r) => r.recordType === params.recordType);
  }

  if (params.date) {
    const d = new Date(params.date);
    const start = new Date(d.getFullYear(), d.getMonth(), d.getDate()).toISOString();
    const end = new Date(d.getFullYear(), d.getMonth(), d.getDate(), 23, 59, 59, 999).toISOString();
    filtered = filtered.filter((r) => r.recordedAt >= start && r.recordedAt <= end);
  }
  if (params.startDate) {
    filtered = filtered.filter((r) => r.recordedAt >= params.startDate!);
  }
  if (params.endDate) {
    filtered = filtered.filter((r) => r.recordedAt <= params.endDate!);
  }

  const sortKey = (params.sortBy || 'recordedAt') as keyof CareRecord;
  filtered.sort((a, b) => {
    const av = a[sortKey] as string;
    const bv = b[sortKey] as string;
    const cmp = av < bv ? -1 : av > bv ? 1 : 0;
    return params.sortOrder === 'asc' ? cmp : -cmp;
  });

  const total = filtered.length;
  const start = (params.page! - 1) * params.pageSize!;
  const list = filtered.slice(start, start + params.pageSize!).map(enrichRecord);

  return { list, total };
}

/**
 * 根据ID获取照护记录
 */
export async function getCareRecordById(id: string): Promise<CareRecord | null> {
  console.log('[CareRepo] getCareRecordById:', id);
  const record = MOCK_CARE_RECORDS.find((r) => r.id === id);
  return record ? enrichRecord(record) : null;
}

/**
 * 创建照护记录
 */
export async function createCareRecord(
  data: CreateCareRecordRequest & { teacherId: string }
): Promise<CareRecord> {
  console.log('[CareRepo] createCareRecord');
  const validation = validatePayloadByType(data.recordType, data.payload);
  if (!validation.success) {
    throw new Error(`Payload校验失败: ${validation.error}`);
  }

  const newRecord: CareRecord = {
    id: generateId(),
    childId: data.childId,
    classId: data.classId,
    teacherId: data.teacherId,
    recordType: data.recordType,
    recordedAt: data.recordedAt || new Date().toISOString(),
    payload: validation.data!,
    note: data.note,
    attachments: data.attachments || [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  MOCK_CARE_RECORDS.unshift(newRecord);
  return enrichRecord(newRecord);
}

/**
 * 批量创建照护记录
 */
export async function batchCreateCareRecords(
  params: {
    childIds: string[];
    classId: string;
    teacherId: string;
    recordType: string;
    recordedAt?: string;
    payload: any;
    note?: string;
  }
): Promise<{ count: number; records: CareRecord[] }> {
  console.log('[CareRepo] batchCreateCareRecords');
  const validation = validatePayloadByType(params.recordType, params.payload);
  if (!validation.success) {
    throw new Error(`Payload校验失败: ${validation.error}`);
  }

  const records: CareRecord[] = [];
  for (const childId of params.childIds) {
    const newRecord: CareRecord = {
      id: generateId(),
      childId,
      classId: params.classId,
      teacherId: params.teacherId,
      recordType: params.recordType,
      recordedAt: params.recordedAt || new Date().toISOString(),
      payload: validation.data!,
      note: params.note,
      attachments: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    MOCK_CARE_RECORDS.unshift(newRecord);
    records.push(enrichRecord(newRecord));
  }

  return { count: records.length, records };
}

/**
 * 更新照护记录
 */
export async function updateCareRecord(
  id: string,
  data: UpdateCareRecordRequest
): Promise<CareRecord | null> {
  console.log('[CareRepo] updateCareRecord:', id);
  const index = MOCK_CARE_RECORDS.findIndex((r) => r.id === id);
  if (index === -1) return null;

  let validatedPayload = MOCK_CARE_RECORDS[index].payload;
  if (data.payload) {
    const validation = validatePayloadByType(MOCK_CARE_RECORDS[index].recordType, data.payload);
    if (!validation.success) {
      throw new Error(`Payload校验失败: ${validation.error}`);
    }
    validatedPayload = validation.data!;
  }

  MOCK_CARE_RECORDS[index] = {
    ...MOCK_CARE_RECORDS[index],
    payload: validatedPayload,
    note: data.note !== undefined ? data.note : MOCK_CARE_RECORDS[index].note,
    attachments: data.attachments !== undefined ? data.attachments : MOCK_CARE_RECORDS[index].attachments,
    recordedAt: data.recordedAt || MOCK_CARE_RECORDS[index].recordedAt,
    updatedAt: new Date().toISOString(),
  };

  return enrichRecord(MOCK_CARE_RECORDS[index]);
}

/**
 * 删除照护记录
 */
export async function deleteCareRecord(id: string): Promise<boolean> {
  console.log('[CareRepo] deleteCareRecord:', id);
  const index = MOCK_CARE_RECORDS.findIndex((r) => r.id === id);
  if (index === -1) return false;
  MOCK_CARE_RECORDS.splice(index, 1);
  return true;
}

/**
 * 获取班级当日照护汇总
 */
export async function getDailyClassSummary(classId: string, date: string): Promise<DailyClassSummary> {
  console.log('[CareRepo] getDailyClassSummary:', classId, date);
  const d = new Date(date);
  const start = new Date(d.getFullYear(), d.getMonth(), d.getDate()).toISOString();
  const end = new Date(d.getFullYear(), d.getMonth(), d.getDate(), 23, 59, 59, 999).toISOString();

  const classRecords = MOCK_CARE_RECORDS.filter(
    (r) => r.classId === classId && r.recordedAt >= start && r.recordedAt <= end
  ).map(enrichRecord);

  const recordsByType: Record<string, number> = {};
  const childrenSet = new Set<string>();
  const typeChildMap: Record<string, Set<string>> = {};

  for (const r of classRecords) {
    recordsByType[r.recordType] = (recordsByType[r.recordType] || 0) + 1;
    childrenSet.add(r.childId);
    if (!typeChildMap[r.recordType]) {
      typeChildMap[r.recordType] = new Set();
    }
    typeChildMap[r.recordType].add(r.childId);
  }

  const typeStats = Object.entries(recordsByType).map(([type, count]) => ({
    type,
    label: RECORD_TYPE_LABELS[type] || type,
    count,
    childrenCount: typeChildMap[type]?.size || 0,
  }));

  const mealRecordsByChild: Record<string, CareRecord[]> = {};
  for (const r of classRecords.filter((r) => r.recordType === 'meal')) {
    if (!mealRecordsByChild[r.childId]) mealRecordsByChild[r.childId] = [];
    mealRecordsByChild[r.childId].push(r);
  }
  const mealRecords = Object.entries(mealRecordsByChild).map(([childId, records]) => ({
    childId,
    childName: CHILD_NAME_MAP[childId] || '未知',
    records,
  }));

  return {
    classId,
    className: CLASS_NAME_MAP[classId] || '未知班级',
    date,
    totalRecords: classRecords.length,
    recordsByType,
    childrenWithRecords: childrenSet.size,
    childrenTotal: 6,
    mealRecords,
    typeStats,
  };
}

/**
 * 获取单个孩子当日记录时间轴
 */
export async function getChildDailyTimeline(childId: string, date: string): Promise<ChildDailyTimeline> {
  console.log('[CareRepo] getChildDailyTimeline:', childId, date);
  const d = new Date(date);
  const start = new Date(d.getFullYear(), d.getMonth(), d.getDate()).toISOString();
  const end = new Date(d.getFullYear(), d.getMonth(), d.getDate(), 23, 59, 59, 999).toISOString();

  const records = MOCK_CARE_RECORDS
    .filter((r) => r.childId === childId && r.recordedAt >= start && r.recordedAt <= end)
    .sort((a, b) => new Date(a.recordedAt).getTime() - new Date(b.recordedAt).getTime())
    .map(enrichRecord);

  const mealRecords = records.filter((r) => r.recordType === 'meal');
  const napRecords = records.filter((r) => r.recordType === 'nap');
  const waterRecords = records.filter((r) => r.recordType === 'water');
  const toiletRecords = records.filter((r) => r.recordType === 'toilet');
  const emotionRecords = records.filter((r) => r.recordType === 'emotion');
  const tempRecords = records.filter((r) => r.recordType === 'temperature');

  const sum = (arr: any[], key: string) => arr.reduce((s, r) => s + (r.payload?.[key] || 0), 0);

  const moodCounts: Record<string, number> = {};
  emotionRecords.forEach((r) => {
    moodCounts[r.payload?.mood] = (moodCounts[r.payload?.mood] || 0) + 1;
  });
  const dominantMood = Object.entries(moodCounts).sort((a, b) => b[1] - a[1])[0]?.[0] || 'calm';

  const napMinutes = napRecords.reduce((total, r) => {
    if (r.payload?.startAt && r.payload?.endAt) {
      total += (new Date(r.payload.endAt).getTime() - new Date(r.payload.startAt).getTime()) / 60000;
    }
    return total;
  }, 0);
  const napQualities = napRecords.map((r) => r.payload?.quality);
  const avgQuality = napQualities.length ? napQualities[Math.floor(napQualities.length / 2)] : 'normal';

  const summary: ChildDailyTimeline['summary'] = {
    meal: {
      count: mealRecords.length,
      appetite: mealRecords.length ? Math.round(sum(mealRecords, 'appetite') / mealRecords.length) : 0,
      totalPortions: sum(mealRecords, 'portions'),
    },
    nap: {
      count: napRecords.length,
      totalMinutes: Math.round(napMinutes),
      avgQuality,
    },
    water: {
      count: waterRecords.length,
      totalMl: sum(waterRecords, 'amountMl'),
    },
    toilet: { count: toiletRecords.length },
    emotion: { count: emotionRecords.length, dominantMood },
    temperature: {
      count: tempRecords.length,
      avgValue: tempRecords.length ? +(sum(tempRecords, 'value') / tempRecords.length).toFixed(1) : 0,
      abnormalCount: tempRecords.filter((r) => r.payload?.abnormal).length,
    },
  };

  const firstRecord = records[0];
  return {
    childId,
    childName: CHILD_NAME_MAP[childId] || '未知',
    className: firstRecord?.className,
    date,
    records,
    summary,
  };
}

/**
 * CareSchema CRUD
 */
export async function getAllCareSchemas(enabledOnly?: boolean): Promise<CareSchemaDefinition[]> {
  console.log('[CareRepo] getAllCareSchemas');
  let schemas = [...MOCK_CARE_SCHEMAS];
  if (enabledOnly) {
    schemas = schemas.filter((s) => s.enabled);
  }
  return schemas;
}

export async function getCareSchemaById(id: string): Promise<CareSchemaDefinition | null> {
  console.log('[CareRepo] getCareSchemaById:', id);
  return MOCK_CARE_SCHEMAS.find((s) => s.id === id) || null;
}

export async function createCareSchema(data: CreateCareSchemaRequest): Promise<CareSchemaDefinition> {
  console.log('[CareRepo] createCareSchema');
  const newSchema: CareSchemaDefinition = {
    id: generateId(),
    ...data,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  MOCK_CARE_SCHEMAS.push(newSchema);
  return newSchema;
}

export async function updateCareSchemaById(
  id: string,
  data: UpdateCareSchemaRequest
): Promise<CareSchemaDefinition | null> {
  console.log('[CareRepo] updateCareSchemaById:', id);
  const index = MOCK_CARE_SCHEMAS.findIndex((s) => s.id === id);
  if (index === -1) return null;
  MOCK_CARE_SCHEMAS[index] = {
    ...MOCK_CARE_SCHEMAS[index],
    ...data,
    updatedAt: new Date().toISOString(),
  };
  return MOCK_CARE_SCHEMAS[index];
}
