/**
 * 照护记录Schema定义
 * 内置六种照护记录类型的Zod Schema定义
 * 支持动态扩展新的记录类型
 */
import { z } from 'zod';

export type CareRecordType = 'meal' | 'nap' | 'toilet' | 'water' | 'emotion' | 'temperature';

/**
 * 用餐记录 Payload Schema
 */
export const MealPayloadSchema = z.object({
  foodType: z.enum(['breakfast', 'lunch', 'dinner', 'snack'], { required_error: '请选择用餐类型' }),
  menu: z.string().min(1, '菜单内容不能为空'),
  appetite: z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4), z.literal(5)]),
  portions: z.coerce.number().int().min(1, '至少1份').max(10, '最多10份'),
  note: z.string().optional(),
});

export type MealPayload = z.infer<typeof MealPayloadSchema>;

/**
 * 午睡记录 Payload Schema
 */
export const NapPayloadSchema = z.object({
  startAt: z.string().min(1, '开始时间不能为空'),
  endAt: z.string().min(1, '结束时间不能为空'),
  quality: z.enum(['good', 'normal', 'poor'], { required_error: '请选择睡眠质量' }),
  snoring: z.boolean().optional(),
  note: z.string().optional(),
});

export type NapPayload = z.infer<typeof NapPayloadSchema>;

/**
 * 如厕记录 Payload Schema
 */
export const ToiletPayloadSchema = z.object({
  type: z.enum(['urine', 'bowel', 'both'], { required_error: '请选择如厕类型' }),
  amount: z.enum(['small', 'medium', 'large'], { required_error: '请选择量' }),
  abnormal: z.string().optional(),
  note: z.string().optional(),
});

export type ToiletPayload = z.infer<typeof ToiletPayloadSchema>;

/**
 * 喝水记录 Payload Schema
 */
export const WaterPayloadSchema = z.object({
  amountMl: z.coerce.number().int().min(10, '饮水量至少10ml').max(2000, '饮水量最多2000ml'),
  temperature: z.enum(['warm', 'cool', 'hot'], { required_error: '请选择水温' }),
  note: z.string().optional(),
});

export type WaterPayload = z.infer<typeof WaterPayloadSchema>;

/**
 * 情绪记录 Payload Schema
 */
export const EmotionPayloadSchema = z.object({
  mood: z.enum(['happy', 'calm', 'fussy', 'crying', 'excited'], { required_error: '请选择情绪状态' }),
  trigger: z.string().optional(),
  note: z.string().optional(),
});

export type EmotionPayload = z.infer<typeof EmotionPayloadSchema>;

/**
 * 体温记录 Payload Schema
 */
export const TemperaturePayloadSchema = z.object({
  value: z.coerce.number().min(34, '体温范围34-42').max(42, '体温范围34-42'),
  site: z.enum(['axillary', 'oral', 'ear', 'forehead'], { required_error: '请选择测量部位' }),
  abnormal: z.boolean().default(false),
  note: z.string().optional(),
});

export type TemperaturePayload = z.infer<typeof TemperaturePayloadSchema>;

/**
 * 统一Payload联合类型
 */
export type CareRecordPayload =
  | MealPayload
  | NapPayload
  | ToiletPayload
  | WaterPayload
  | EmotionPayload
  | TemperaturePayload;

/**
 * 照护记录类型Schema映射
 */
export const CarePayloadSchemaMap: Record<CareRecordType, z.ZodSchema<any>> = {
  meal: MealPayloadSchema,
  nap: NapPayloadSchema,
  toilet: ToiletPayloadSchema,
  water: WaterPayloadSchema,
  emotion: EmotionPayloadSchema,
  temperature: TemperaturePayloadSchema,
};

/**
 * CareSchema表的字段定义（用于动态Schema管理API返回）
 */
export interface CareSchemaDefinition {
  id: string;
  typeName: CareRecordType | string;
  label: string;
  description?: string;
  fields: any;
  icon?: string;
  color?: string;
  enabled: boolean;
  createdAt: string;
  updatedAt: string;
}

/**
 * 默认内置CareSchema定义
 */
export const DEFAULT_CARE_SCHEMAS: CareSchemaDefinition[] = [
  {
    id: 'schema-meal',
    typeName: 'meal',
    label: '用餐',
    description: '婴幼儿用餐记录，包含餐型、菜单、食欲、份数',
    fields: {
      foodType: { type: 'enum', label: '餐型', options: ['breakfast', 'lunch', 'dinner', 'snack'],
      menu: { type: 'string', label: '菜单' },
      appetite: { type: 'number', label: '食欲(1-5星)' },
      portions: { type: 'number', label: '份数' },
      note: { type: 'string', label: '备注', optional: true },
    },
    icon: '🍽️',
    color: '#f59e0b',
    enabled: true,
    createdAt: '2024-01-01T00:00:00.000Z',
    updatedAt: '2024-01-01T00:00:00.000Z',
  },
  {
    id: 'schema-nap',
    typeName: 'nap',
    label: '午睡',
    description: '婴幼儿午睡记录，包含起止时间、睡眠质量',
    fields: {
      startAt: { type: 'datetime', label: '入睡时间' },
      endAt: { type: 'datetime', label: '起床时间' },
      quality: { type: 'enum', label: '睡眠质量', options: ['good', 'normal', 'poor'],
      snoring: { type: 'boolean', label: '是否打鼾', optional: true },
      note: { type: 'string', label: '备注', optional: true },
    },
    icon: '😴',
    color: '#8b5cf6',
    enabled: true,
    createdAt: '2024-01-01T00:00:00.000Z',
    updatedAt: '2024-01-01T00:00:00.000Z',
  },
  {
    id: 'schema-toilet',
    typeName: 'toilet',
    label: '如厕',
    description: '婴幼儿如厕记录，大小便情况',
    fields: {
      type: { type: 'enum', label: '类型', options: ['urine', 'bowel', 'both'],
      amount: { type: 'enum', label: '量', options: ['small', 'medium', 'large'],
      abnormal: { type: 'string', label: '异常情况', optional: true },
      note: { type: 'string', label: '备注', optional: true },
    },
    icon: '🚽',
    color: '#10b981',
    enabled: true,
    createdAt: '2024-01-01T00:00:00.000Z',
    updatedAt: '2024-01-01T00:00:00.000Z',
  },
  {
    id: 'schema-water',
    typeName: 'water',
    label: '喝水',
    description: '婴幼儿喝水记录，饮水量和水温',
    fields: {
      amountMl: { type: 'number', label: '饮水量(ml)' },
      temperature: { type: 'enum', label: '水温', options: ['warm', 'cool', 'hot'],
      note: { type: 'string', label: '备注', optional: true },
    },
    icon: '💧',
    color: '#3b82f6',
    enabled: true,
    createdAt: '2024-01-01T00:00:00.000Z',
    updatedAt: '2024-01-01T00:00:00.000Z',
  },
  {
    id: 'schema-emotion',
    typeName: 'emotion',
    label: '情绪',
    description: '婴幼儿情绪状态记录',
    fields: {
      mood: { type: 'enum', label: '情绪', options: ['happy', 'calm', 'fussy', 'crying', 'excited'],
      trigger: { type: 'string', label: '触发原因', optional: true },
      note: { type: 'string', label: '备注', optional: true },
    },
    icon: '😊',
    color: '#ec4899',
    enabled: true,
    createdAt: '2024-01-01T00:00:00.000Z',
    updatedAt: '2024-01-01T00:00:00.000Z',
  },
  {
    id: 'schema-temperature',
    typeName: 'temperature',
    label: '体温',
    description: '婴幼儿体温测量记录',
    fields: {
      value: { type: 'number', label: '体温(℃)' },
      site: { type: 'enum', label: '测量部位', options: ['axillary', 'oral', 'ear', 'forehead'],
      abnormal: { type: 'boolean', label: '是否异常', default: false },
      note: { type: 'string', label: '备注', optional: true },
    },
    icon: '🌡️',
    color: '#ef4444',
    enabled: true,
    createdAt: '2024-01-01T00:00:00.000Z',
    updatedAt: '2024-01-01T00:00:00.000Z',
  },
];

/**
 * 根据记录类型对应的中文标签映射
 */
export const RECORD_TYPE_LABELS: Record<string, string> = {
  meal: '用餐',
  nap: '午睡',
  toilet: '如厕',
  water: '喝水',
  emotion: '情绪',
  temperature: '体温',
};

/**
 * 情绪类型对应的emoji
 */
export const MOOD_EMOJI: Record<string, string> = {
  happy: '😄',
  calm: '😌',
  fussy: '😤',
  crying: '😭',
  excited: '🤩',
};

/**
 * 睡眠质量对应的emoji
 */
export const NAP_QUALITY_LABELS: Record<string, string> = {
  good: '😴 好',
  normal: '😐 一般',
  poor: '😫 差',
};

/**
 * 根据记录类型动态校验Payload
 */
export function validatePayloadByType(recordType: string, payload: any): { success: boolean; error?: string; data?: any } {
  const schema = CarePayloadSchemaMap[recordType as CareRecordType];
  if (!schema) {
    return { success: false, error: `未知的记录类型: ${recordType}` };
  }
  const result = schema.safeParse(payload);
  if (!result.success) {
    const issues = result.error.issues.map((i) => `${i.path.join('.')}: ${i.message}`).join(', ');
    return { success: false, error: issues };
  }
  return { success: true, data: result.data };
}
