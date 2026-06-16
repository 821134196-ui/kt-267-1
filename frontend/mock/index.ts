/**
 * 前端全局 Mock 数据共享模块
 * 可被三端应用引入，保证数据一致性
 */

export const MOCK_KINDERGARTEN = {
  id: 'kg-001',
  name: '阳光托育早教中心',
  address: '北京市朝阳区建国路88号',
  contact: '王园长',
  phone: '010-12345678',
  logo: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cute%20cartoon%20kindergarten%20logo%20pastel%20green%20sun%20icon&image_size=square',
}

export const MOCK_CLASSES = [
  { id: 'cls-001', name: '小太阳班', grade: '托班(1-2岁)', capacity: 20, current: 12, kindergartenId: 'kg-001' },
  { id: 'cls-002', name: '小月亮班', grade: '小班(2-3岁)', capacity: 25, current: 18, kindergartenId: 'kg-001' },
  { id: 'cls-003', name: '小星星班', grade: '中班(3-4岁)', capacity: 28, current: 22, kindergartenId: 'kg-001' },
]

export const MOCK_CHILDREN = [
  { id: 'ch-001', name: '张小明', gender: '男', birth: '2022-03-15', classId: 'cls-001', avatar: '👦', inviteCode: 'SUN001', allergens: [{ name: '牛奶', severity: 'moderate' }, { name: '花生', severity: 'severe' }] },
  { id: 'ch-002', name: '李花花', gender: '女', birth: '2022-05-20', classId: 'cls-001', avatar: '👧', inviteCode: 'SUN002', allergens: [{ name: '鸡蛋', severity: 'mild' }] },
  { id: 'ch-003', name: '王小宝', gender: '男', birth: '2022-07-08', classId: 'cls-001', avatar: '🧒', inviteCode: 'SUN003', allergens: [] },
  { id: 'ch-004', name: '刘朵朵', gender: '女', birth: '2022-09-12', classId: 'cls-001', avatar: '👶', inviteCode: 'SUN004', allergens: [{ name: '海鲜', severity: 'moderate' }] },
  { id: 'ch-005', name: '陈乐乐', gender: '男', birth: '2021-11-25', classId: 'cls-002', avatar: '👦', inviteCode: 'MOON001', allergens: [] },
  { id: 'ch-006', name: '赵小美', gender: '女', birth: '2022-01-30', classId: 'cls-002', avatar: '👧', inviteCode: 'MOON002', allergens: [{ name: '芒果', severity: 'mild' }, { name: '青霉素', severity: 'severe' }] },
  { id: 'ch-007', name: '孙大壮', gender: '男', birth: '2021-06-15', classId: 'cls-002', avatar: '🧒', inviteCode: 'MOON003', allergens: [] },
  { id: 'ch-008', name: '周妮妮', gender: '女', birth: '2021-08-20', classId: 'cls-002', avatar: '👶', inviteCode: 'MOON004', allergens: [{ name: '尘螨', severity: 'moderate' }] },
  { id: 'ch-009', name: '吴小航', gender: '男', birth: '2020-12-01', classId: 'cls-003', avatar: '👦', inviteCode: 'STAR001', allergens: [] },
  { id: 'ch-010', name: '郑甜甜', gender: '女', birth: '2020-10-15', classId: 'cls-003', avatar: '👧', inviteCode: 'STAR002', allergens: [{ name: '草莓', severity: 'mild' }] },
  { id: 'ch-011', name: '钱多多', gender: '男', birth: '2020-04-05', classId: 'cls-003', avatar: '🧒', inviteCode: 'STAR003', allergens: [] },
  { id: 'ch-012', name: '冯晓晓', gender: '女', birth: '2020-07-18', classId: 'cls-003', avatar: '👶', inviteCode: 'STAR004', allergens: [] },
]

export const MOCK_TEACHERS = [
  { id: 't-001', name: '李老师', employeeNo: 'T001', subject: '班主任', classIds: ['cls-001'], avatar: '👩‍🏫' },
  { id: 't-002', name: '王老师', employeeNo: 'T002', subject: '配班老师', classIds: ['cls-001'], avatar: '👩‍🦰' },
  { id: 't-003', name: '张老师', employeeNo: 'T003', subject: '班主任', classIds: ['cls-002'], avatar: '👨‍🏫' },
  { id: 't-004', name: '陈老师', employeeNo: 'T004', subject: '保健医', classIds: ['cls-001', 'cls-002', 'cls-003'], avatar: '👩‍⚕️' },
  { id: 't-005', name: '刘老师', employeeNo: 'T005', subject: '班主任', classIds: ['cls-003'], avatar: '👩‍🏫' },
]

export const MOCK_PARENTS = [
  { id: 'p-001', name: '张先生', phone: '138****1234', childIds: ['ch-001'], relation: '父亲' },
  { id: 'p-002', name: '李女士', phone: '139****5678', childIds: ['ch-001'], relation: '母亲' },
  { id: 'p-003', name: '王先生', phone: '137****9012', childIds: ['ch-002', 'ch-005'], relation: '父亲' },
  { id: 'p-004', name: '陈女士', phone: '136****3456', childIds: ['ch-003'], relation: '母亲' },
]

export const MOCK_ACCOUNTS = [
  { username: 'principal', password: '123456', role: 'PRINCIPAL', displayName: '王园长' },
  { username: 'teacher1', password: '123456', role: 'TEACHER', displayName: '李老师', teacherId: 't-001' },
  { username: 'teacher2', password: '123456', role: 'TEACHER', displayName: '张老师', teacherId: 't-003' },
  { username: 'teacher3', password: '123456', role: 'TEACHER', displayName: '陈保健医', teacherId: 't-004' },
  { username: 'parent1', password: '123456', role: 'PARENT', displayName: '张先生', parentId: 'p-001' },
  { username: 'parent2', password: '123456', role: 'PARENT', displayName: '王先生', parentId: 'p-003' },
]

export const MOCK_ALBUM_PHOTOS = Array.from({ length: 30 }).map((_, i) => ({
  id: `photo-${i + 1}`,
  type: 'image',
  url: `https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cute%20kindergarten%20children%20playing%20${i % 3 === 0 ? 'outdoor' : i % 3 === 1 ? 'painting' : 'eating'}%20pastel%20warm%20colors&image_size=square`,
  thumbnail: ``,
  classId: MOCK_CLASSES[i % 3].id,
  uploadedBy: `t-00${(i % 5) + 1}`,
  tag: ['户外活动', '绘画时光', '美食时间', '午睡时光', '教学活动'][i % 5],
  visibility: i % 4 === 0 ? 'custom' : 'class',
  likes: Math.floor(Math.random() * 20),
  createdAt: new Date(Date.now() - i * 3600000 * 6).toISOString(),
}))

export const MOCK_ANNOUNCEMENTS = [
  { id: 'anc-001', title: '【紧急】下周园所体检通知', content: '尊敬的各位家长，下周三（6月19日）将进行全园幼儿体检，请提前做好准备...', scope: 'kindergarten', publishedAt: '2026-06-14T09:00:00Z', publisher: '王园长', readCount: 45, totalCount: 52 },
  { id: 'anc-002', title: '小太阳班下周亲子活动', content: '为增进亲子感情，小太阳班下周五下午将举办"爸爸/妈妈来听课"活动...', scope: 'class', targetClassIds: ['cls-001'], publishedAt: '2026-06-13T14:30:00Z', publisher: '李老师', readCount: 10, totalCount: 12 },
  { id: 'anc-003', title: '暑期托管班报名开始', content: '炎炎夏日，我园将开设暑期特色托管班，包含游泳、美术、科学实验等丰富课程...', scope: 'kindergarten', publishedAt: '2026-06-10T10:00:00Z', publisher: '园长办公室', readCount: 38, totalCount: 52 },
]

export const generateMockCareRecords = (classId: string, date: string) => {
  const records = []
  const types = [
    { type: 'meal', label: '早餐', icon: '🍳' },
    { type: 'meal', label: '午餐', icon: '🍱' },
    { type: 'meal', label: '上午点心', icon: '🍎' },
    { type: 'meal', label: '下午点心', icon: '🥛' },
    { type: 'nap', label: '午睡', icon: '😴' },
    { type: 'toilet', label: '如厕', icon: '🚽' },
    { type: 'water', label: '饮水', icon: '💧' },
    { type: 'emotion', label: '情绪', icon: '😊' },
    { type: 'temperature', label: '体温', icon: '🌡️' },
  ]
  const childrenOfClass = MOCK_CHILDREN.filter(c => c.classId === classId)
  for (let i = 0; i < types.length; i++) {
    for (const child of childrenOfClass.slice(0, Math.random() > 0.3 ? childrenOfClass.length : 3)) {
      records.push({
        id: `rec-${classId}-${date}-${i}-${child.id}`,
        childId: child.id,
        childName: child.name,
        recordType: types[i].type,
        label: types[i].label,
        icon: types[i].icon,
        recordedAt: `${date}T${String(8 + i * 2).padStart(2, '0')}:${String(Math.floor(Math.random() * 59)).padStart(2, '0')}:00Z`,
        payload: generatePayload(types[i].type),
        note: Math.random() > 0.7 ? '表现很好！' : '',
      })
    }
  }
  return records.sort((a, b) => a.recordedAt.localeCompare(b.recordedAt))
}

function generatePayload(type: string) {
  switch (type) {
    case 'meal':
      return { foodType: 'lunch', menu: '米饭+红烧肉+青菜+番茄蛋汤', appetite: Math.floor(Math.random() * 5) + 1 as 1 | 2 | 3 | 4 | 5, portions: 1 }
    case 'nap':
      return { startAt: '12:30', endAt: '14:45', quality: ['good', 'normal', 'poor'][Math.floor(Math.random() * 3)], snoring: Math.random() > 0.8 }
    case 'toilet':
      return { type: ['urine', 'bowel', 'both'][Math.floor(Math.random() * 3)], amount: ['small', 'medium', 'large'][Math.floor(Math.random() * 3)] }
    case 'water':
      return { amountMl: [100, 150, 200, 250][Math.floor(Math.random() * 4)], temperature: 'warm' }
    case 'emotion':
      return { mood: ['happy', 'calm', 'fussy', 'crying', 'excited'][Math.floor(Math.random() * 5)] }
    case 'temperature':
      const val = 36.2 + Math.random() * 1.2
      return { value: Number(val.toFixed(1)), site: 'axillary', abnormal: val >= 37.5 }
    default:
      return {}
  }
}

export const MOCK_DASHBOARD_KPIS = {
  totalChildren: 52,
  presentToday: 48,
  attendanceRate: 92.3,
  healthIncidents: 2,
  careCompleteness: 87,
  newMessages: 12,
  pendingLeaves: 5,
}

export const MOCK_ATTENDANCE_TREND = Array.from({ length: 30 }).map((_, i) => ({
  date: new Date(Date.now() - (29 - i) * 86400000).toISOString().slice(0, 10),
  出勤率: Math.round((90 + Math.random() * 9) * 10) / 10,
  在园人数: 45 + Math.floor(Math.random() * 8),
}))
