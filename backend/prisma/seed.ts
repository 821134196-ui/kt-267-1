import { generateId, generateInviteCode, hashPassword } from '../src/common/utils/crypto';

const SEED_VERSION = '1.0.0';
const SEED_DATE = new Date().toISOString();

type SeedRecord = {
  id?: string;
  [key: string]: any;
};

const countBy = <T extends SeedRecord>(arr: T[]) => arr.length;
const summary: Record<string, number> = {};

function logStep(title: string, records: SeedRecord[]) {
  console.log(`  ✅ ${title.padEnd(30)} ${String(countBy(records)).padStart(6)} 条`);
  summary[title] = countBy(records);
}

async function seedKindergartens() {
  const kindergartens = [
    {
      id: 'kg-001',
      name: '阳光宝贝国际托育中心',
      shortName: '阳光宝贝',
      logo: 'https://placeholder.com/logo-kg001.png',
      address: '上海市浦东新区世纪大道100号',
      phone: '021-8888-6666',
      principalName: '李园长',
      licenseNo: 'SH-YZ-2023-0088',
      capacity: 300,
      establishedDate: '2019-03-15',
      description: '专注0-6岁托育早教，融合蒙氏与瑞吉欧教育理念',
      createdAt: SEED_DATE, updatedAt: SEED_DATE,
    },
  ];
  logStep('园所档案', kindergartens);
  return kindergartens;
}

async function seedClasses() {
  const classes = [
    { id: 'class-001', kindergartenId: 'kg-001', name: '小太阳班', section: 'infant', ageRange: '0-1岁', capacity: 20, teacherId: 'teacher-001', assistantTeacherId: 'teacher-002', classroomNo: 'A101', createdAt: SEED_DATE, updatedAt: SEED_DATE },
    { id: 'class-002', kindergartenId: 'kg-001', name: '小月亮班', section: 'toddler', ageRange: '1-3岁', capacity: 22, teacherId: 'teacher-002', assistantTeacherId: 'teacher-003', classroomNo: 'A201', createdAt: SEED_DATE, updatedAt: SEED_DATE },
    { id: 'class-003', kindergartenId: 'kg-001', name: '小星星班', section: 'preschool', ageRange: '3-6岁', capacity: 18, teacherId: 'teacher-003', assistantTeacherId: null, classroomNo: 'B101', createdAt: SEED_DATE, updatedAt: SEED_DATE },
  ];
  logStep('班级档案', classes);
  return classes;
}

async function seedTeachers() {
  const pwd = await hashPassword('123456');
  const teachers = [
    { id: 'teacher-001', userId: 'u-teacher-001', name: '王老师', gender: 'F', phone: '138****1111', position: '主班老师', qualification: '幼师资格证', education: '本科', specialty: '蒙氏教育、婴幼儿心理学', classId: 'class-001', joinDate: '2020-05-10', avatar: 'https://placeholder.com/t1.png', createdAt: SEED_DATE, updatedAt: SEED_DATE },
    { id: 'teacher-002', userId: 'u-teacher-002', name: '刘老师', gender: 'F', phone: '138****2222', position: '配班老师', qualification: '幼师资格证+育婴师证', education: '大专', specialty: '音乐启蒙、手工艺术', classId: 'class-002', joinDate: '2021-02-18', avatar: 'https://placeholder.com/t2.png', createdAt: SEED_DATE, updatedAt: SEED_DATE },
    { id: 'teacher-003', userId: 'u-teacher-003', name: '陈老师', gender: 'F', phone: '138****3333', position: '主班老师', qualification: '幼师资格证+营养师证', education: '硕士', specialty: '幼儿营养、体能发展', classId: 'class-003', joinDate: '2019-08-20', avatar: 'https://placeholder.com/t3.png', createdAt: SEED_DATE, updatedAt: SEED_DATE },
    { id: 'teacher-004', userId: 'u-teacher-004', name: '张老师', gender: 'M', phone: '138****4444', position: '助教老师', qualification: '育婴师证', education: '大专', specialty: '体育游戏、户外活动', classId: 'class-001', joinDate: '2022-09-01', avatar: 'https://placeholder.com/t4.png', createdAt: SEED_DATE, updatedAt: SEED_DATE },
  ];
  logStep('教师档案', teachers);
  return teachers;
}

async function seedChildren() {
  const children = [
    { id: 'child-001', name: '张小宝', gender: 'M', birthDate: '2022-06-15', idCardNo: '3101**********1234', nationality: '中国', ethnicity: '汉族', enrollmentDate: '2023-03-01', classId: 'class-001', guardianPrimaryId: 'parent-001', allergyInfo: '青霉素过敏', chronicDisease: '轻度哮喘（吸入剂备用）', dietaryRestriction: '海鲜忌口', bloodType: 'A型', heightCm: 85.5, weightKg: 12.3, avatar: 'https://placeholder.com/c1.png', createdAt: SEED_DATE, updatedAt: SEED_DATE },
    { id: 'child-002', name: '李小米', gender: 'F', birthDate: '2022-09-08', idCardNo: '3101**********2345', nationality: '中国', ethnicity: '汉族', enrollmentDate: '2023-05-15', classId: 'class-001', guardianPrimaryId: 'parent-003', allergyInfo: '牛奶蛋白过敏', chronicDisease: '无', dietaryRestriction: '配方奶改为深度水解', bloodType: 'B型', heightCm: 82.0, weightKg: 10.8, avatar: 'https://placeholder.com/c2.png', createdAt: SEED_DATE, updatedAt: SEED_DATE },
    { id: 'child-003', name: '王小壮', gender: 'M', birthDate: '2021-03-20', idCardNo: '3101**********3456', nationality: '中国', ethnicity: '汉族', enrollmentDate: '2022-09-01', classId: 'class-002', guardianPrimaryId: 'parent-002', allergyInfo: '芒果过敏', chronicDisease: '过敏性鼻炎', dietaryRestriction: '芒果及芒果制品', bloodType: 'O型', heightCm: 95.0, weightKg: 15.5, avatar: 'https://placeholder.com/c3.png', createdAt: SEED_DATE, updatedAt: SEED_DATE },
    { id: 'child-004', name: '赵小萌', gender: 'F', birthDate: '2021-11-12', idCardNo: '3101**********4567', nationality: '中国', ethnicity: '满族', enrollmentDate: '2023-02-20', classId: 'class-002', guardianPrimaryId: 'parent-004', allergyInfo: '鸡蛋过敏', chronicDisease: '无', dietaryRestriction: '鸡蛋及含蛋制品', bloodType: 'AB型', heightCm: 91.5, weightKg: 13.8, avatar: 'https://placeholder.com/c4.png', createdAt: SEED_DATE, updatedAt: SEED_DATE },
    { id: 'child-005', name: '孙小乐', gender: 'M', birthDate: '2019-08-03', idCardNo: '3101**********5678', nationality: '中国', ethnicity: '汉族', enrollmentDate: '2021-09-01', classId: 'class-003', guardianPrimaryId: 'parent-005', allergyInfo: '花粉过敏', chronicDisease: '无', dietaryRestriction: '无特殊忌口', bloodType: 'A型', heightCm: 110.0, weightKg: 18.5, avatar: 'https://placeholder.com/c5.png', createdAt: SEED_DATE, updatedAt: SEED_DATE },
    { id: 'child-006', name: '周小雅', gender: 'F', birthDate: '2020-01-25', idCardNo: '3101**********6789', nationality: '中国', ethnicity: '回族', enrollmentDate: '2022-03-10', classId: 'class-003', guardianPrimaryId: 'parent-006', allergyInfo: '坚果过敏', chronicDisease: '无', dietaryRestriction: '清真饮食、无坚果', bloodType: 'O型', heightCm: 105.5, weightKg: 16.8, avatar: 'https://placeholder.com/c6.png', createdAt: SEED_DATE, updatedAt: SEED_DATE },
  ];
  logStep('婴幼儿档案', children);
  return children;
}

async function seedUsers() {
  const pwd = await hashPassword('123456');
  const users = [
    { id: 'u-principal-001', username: 'principal', password: pwd, phone: '139****8888', role: 'PRINCIPAL', status: 'ACTIVE', name: '李园长', avatar: 'https://placeholder.com/p0.png', kindergartenId: 'kg-001', lastLoginAt: SEED_DATE, createdAt: SEED_DATE, updatedAt: SEED_DATE },
    { id: 'u-teacher-001', username: 'teacher1', password: pwd, phone: '138****1111', role: 'TEACHER', status: 'ACTIVE', name: '王老师', avatar: 'https://placeholder.com/t1.png', kindergartenId: 'kg-001', lastLoginAt: SEED_DATE, createdAt: SEED_DATE, updatedAt: SEED_DATE },
    { id: 'u-teacher-002', username: 'teacher2', password: pwd, phone: '138****2222', role: 'TEACHER', status: 'ACTIVE', name: '刘老师', avatar: 'https://placeholder.com/t2.png', kindergartenId: 'kg-001', lastLoginAt: SEED_DATE, createdAt: SEED_DATE, updatedAt: SEED_DATE },
    { id: 'u-teacher-003', username: 'teacher3', password: pwd, phone: '138****3333', role: 'TEACHER', status: 'ACTIVE', name: '陈老师', avatar: 'https://placeholder.com/t3.png', kindergartenId: 'kg-001', lastLoginAt: SEED_DATE, createdAt: SEED_DATE, updatedAt: SEED_DATE },
    { id: 'u-parent-001', username: 'parent1', password: pwd, phone: '139****1111', role: 'PARENT', status: 'ACTIVE', name: '张爸爸', avatar: 'https://placeholder.com/pa1.png', kindergartenId: 'kg-001', relation: 'FATHER', lastLoginAt: SEED_DATE, createdAt: SEED_DATE, updatedAt: SEED_DATE },
    { id: 'u-parent-002', username: 'parent2', password: pwd, phone: '139****2222', role: 'PARENT', status: 'ACTIVE', name: '王妈妈', avatar: 'https://placeholder.com/pa2.png', kindergartenId: 'kg-001', relation: 'MOTHER', lastLoginAt: SEED_DATE, createdAt: SEED_DATE, updatedAt: SEED_DATE },
    { id: 'u-parent-003', username: 'parent3', password: pwd, phone: '139****3333', role: 'PARENT', status: 'ACTIVE', name: '李妈妈', avatar: 'https://placeholder.com/pa3.png', kindergartenId: 'kg-001', relation: 'MOTHER', lastLoginAt: SEED_DATE, createdAt: SEED_DATE, updatedAt: SEED_DATE },
    { id: 'u-parent-004', username: 'parent4', password: pwd, phone: '139****4444', role: 'PARENT', status: 'ACTIVE', name: '赵爸爸', avatar: 'https://placeholder.com/pa4.png', kindergartenId: 'kg-001', relation: 'FATHER', lastLoginAt: SEED_DATE, createdAt: SEED_DATE, updatedAt: SEED_DATE },
    { id: 'u-parent-005', username: 'parent5', password: pwd, phone: '139****5555', role: 'PARENT', status: 'ACTIVE', name: '孙妈妈', avatar: 'https://placeholder.com/pa5.png', kindergartenId: 'kg-001', relation: 'MOTHER', lastLoginAt: SEED_DATE, createdAt: SEED_DATE, updatedAt: SEED_DATE },
    { id: 'u-parent-006', username: 'parent6', password: pwd, phone: '139****6666', role: 'PARENT', status: 'ACTIVE', name: '周爸爸', avatar: 'https://placeholder.com/pa6.png', kindergartenId: 'kg-001', relation: 'FATHER', lastLoginAt: SEED_DATE, createdAt: SEED_DATE, updatedAt: SEED_DATE },
  ];
  logStep('系统用户', users);
  return users;
}

async function seedParentChildBindings() {
  const bindings = [
    { id: 'pc-001', parentId: 'parent-001', childId: 'child-001', relation: '父亲', isPrimary: true, createdAt: SEED_DATE },
    { id: 'pc-002', parentId: 'parent-002', childId: 'child-003', relation: '母亲', isPrimary: true, createdAt: SEED_DATE },
    { id: 'pc-003', parentId: 'parent-003', childId: 'child-002', relation: '母亲', isPrimary: true, createdAt: SEED_DATE },
    { id: 'pc-004', parentId: 'parent-004', childId: 'child-004', relation: '父亲', isPrimary: true, createdAt: SEED_DATE },
    { id: 'pc-005', parentId: 'parent-005', childId: 'child-005', relation: '母亲', isPrimary: true, createdAt: SEED_DATE },
    { id: 'pc-006', parentId: 'parent-006', childId: 'child-006', relation: '父亲', isPrimary: true, createdAt: SEED_DATE },
  ];
  logStep('监护关系绑定', bindings);
  return bindings;
}

async function seedCareSchemas() {
  const schemas = [
    { id: 'schema-meal', code: 'meal', name: '进餐记录', icon: '🍚', description: '记录每一餐进食情况', fields: 'JSON_DEFINITION', isActive: true, sortOrder: 1, createdAt: SEED_DATE },
    { id: 'schema-nap', code: 'nap', name: '午睡记录', icon: '😴', description: '记录午睡起止时间与质量', fields: 'JSON_DEFINITION', isActive: true, sortOrder: 2, createdAt: SEED_DATE },
    { id: 'schema-toilet', code: 'toilet', name: '如厕记录', icon: '🚽', description: '记录大小便情况', fields: 'JSON_DEFINITION', isActive: true, sortOrder: 3, createdAt: SEED_DATE },
    { id: 'schema-water', code: 'water', name: '饮水记录', icon: '💧', description: '记录每日饮水量', fields: 'JSON_DEFINITION', isActive: true, sortOrder: 4, createdAt: SEED_DATE },
    { id: 'schema-emotion', code: 'emotion', name: '情绪记录', icon: '😊', description: '记录孩子情绪状态', fields: 'JSON_DEFINITION', isActive: true, sortOrder: 5, createdAt: SEED_DATE },
    { id: 'schema-temperature', code: 'temperature', name: '体温记录', icon: '🌡️', description: '晨午检体温监测', fields: 'JSON_DEFINITION', isActive: true, sortOrder: 6, createdAt: SEED_DATE },
  ];
  logStep('照护动态Schema', schemas);
  return schemas;
}

async function seedCareRecords() {
  const today = new Date().toISOString().split('T')[0];
  const records = [
    { id: `care-${generateId()}`, childId: 'child-001', classId: 'class-001', type: 'meal', payload: { mealType: 'breakfast', dishes: ['小米粥', '水煮蛋', '小面包'], rating: 4, note: '全部吃完，爱吃面包', photoUrls: [] }, recordedBy: 'teacher-001', recordedAt: `${today}T08:15:00.000Z`, createdAt: SEED_DATE },
    { id: `care-${generateId()}`, childId: 'child-001', classId: 'class-001', type: 'water', payload: { amountMl: 120, temperature: 'warm', note: '主动喝水' }, recordedBy: 'teacher-001', recordedAt: `${today}T09:30:00.000Z`, createdAt: SEED_DATE },
    { id: `care-${generateId()}`, childId: 'child-001', classId: 'class-001', type: 'nap', payload: { startAt: '12:30', endAt: '14:15', durationMin: 105, quality: 'good', note: '入睡快，呼吸平稳' }, recordedBy: 'teacher-001', recordedAt: `${today}T14:20:00.000Z`, createdAt: SEED_DATE },
    { id: `care-${generateId()}`, childId: 'child-003', classId: 'class-002', type: 'temperature', payload: { checkupType: 'morning', temperatureC: 36.7, method: 'forehead', status: 'normal' }, recordedBy: 'teacher-002', recordedAt: `${today}T08:05:00.000Z`, createdAt: SEED_DATE },
    { id: `care-${generateId()}`, childId: 'child-003', classId: 'class-002', type: 'emotion', payload: { emotion: 'happy', activity: '积木游戏', socialInteractions: '与王小乐合作搭建', note: '今日入园无哭闹，情绪非常好' }, recordedBy: 'teacher-002', recordedAt: `${today}T10:00:00.000Z`, createdAt: SEED_DATE },
    { id: `care-${generateId()}`, childId: 'child-003', classId: 'class-002', type: 'toilet', payload: { type: 'urine', color: 'light_yellow', consistency: null, note: '正常' }, recordedBy: 'teacher-002', recordedAt: `${today}T11:00:00.000Z`, createdAt: SEED_DATE },
    { id: `care-${generateId()}`, childId: 'child-005', classId: 'class-003', type: 'meal', payload: { mealType: 'lunch', dishes: ['番茄牛肉', '清炒时蔬', '米饭', '紫菜蛋花汤'], rating: 5, note: '用餐规范，不挑食，全部吃光光', photoUrls: ['https://placeholder.com/lunch1.jpg'] }, recordedBy: 'teacher-003', recordedAt: `${today}T12:00:00.000Z`, createdAt: SEED_DATE },
    { id: `care-${generateId()}`, childId: 'child-006', classId: 'class-003', type: 'water', payload: { amountMl: 200, temperature: 'cool', note: '户外活动后大量饮水' }, recordedBy: 'teacher-003', recordedAt: `${today}T16:30:00.000Z`, createdAt: SEED_DATE },
  ];
  logStep('今日照护记录示例', records);
  return records;
}

async function seedNotices() {
  const notices = [
    { id: 'notice-001', title: '五一放假通知', content: '各位家长：根据国家法定节假日安排，5月1日至5月5日全园放假，5月6日照常入园。请提前做好安排，假期注意出行安全。祝节日快乐！', type: 'HOLIDAY', priority: 'HIGH', targetRoles: ['PARENT'], targetClassIds: [], publishedBy: 'teacher-001', publishedAt: new Date(Date.now() - 3 * 86400000).toISOString(), createdAt: SEED_DATE },
    { id: 'notice-002', title: '春季传染病预防温馨提示', content: '春季是手足口病、流感高发期，请配合做好以下几点：1. 每日晨检前在家测量体温；2. 勤洗手，保持个人卫生；3. 出现发热/皮疹等症状及时就医并告知班级老师。感谢您的配合！', type: 'HEALTH', priority: 'MEDIUM', targetRoles: ['PARENT'], targetClassIds: [], publishedBy: 'teacher-003', publishedAt: new Date(Date.now() - 5 * 86400000).toISOString(), createdAt: SEED_DATE },
    { id: 'notice-003', title: '【紧急】明日全园停课通知', content: '接气象部门橙色预警，明日将有暴雨伴强对流天气。为保障幼儿安全，明日（X月X日）全园停课一天，返校时间另行通知。请家长务必做好居家看护。', type: 'EMERGENCY', priority: 'URGENT', targetRoles: ['PARENT', 'TEACHER'], targetClassIds: [], publishedBy: 'teacher-001', publishedAt: new Date(Date.now() - 3600000).toISOString(), createdAt: SEED_DATE },
  ];
  logStep('公告通知', notices);
  return notices;
}

async function seedSurveys() {
  const surveys = [
    {
      id: 'survey-001', title: '2024春季学期家长满意度调查问卷', description: '为持续提升托育服务质量，诚邀您填写此问卷，您的每一条建议都将帮助我们做得更好。感谢配合！',
      status: 'PUBLISHED', startDate: new Date(Date.now() - 10 * 86400000).toISOString().split('T')[0],
      endDate: new Date(Date.now() + 20 * 86400000).toISOString().split('T')[0],
      anonymous: true, targetRoles: ['PARENT'],
      questions: JSON.stringify([
        { id: 'q1', type: 'rating', title: '总体满意度', required: true, maxScore: 5 },
        { id: 'q2', type: 'single', title: '孩子最喜欢的活动', required: true, options: ['手工艺术', '户外体育', '音乐启蒙', '绘本阅读', '角色扮演'] },
        { id: 'q3', type: 'multiple', title: '您希望增加的活动（多选）', required: false, options: ['烹饪烘焙', '自然探索', '科学实验', '游泳课程', '英语启蒙'] },
        { id: 'q4', type: 'text', title: '您的宝贵建议', required: false, placeholder: '请输入您的建议...' },
      ]),
      createdBy: 'teacher-001', responseCount: 18, createdAt: SEED_DATE, updatedAt: SEED_DATE,
    },
  ];
  logStep('问卷调研', surveys);
  return surveys;
}

async function seedHealthReminders() {
  const today = new Date().toISOString().split('T')[0];
  const reminders = [
    { id: 'rem-001', childId: 'child-001', type: 'VACCINATION', title: '麻腮风疫苗第二针', content: '按照国家免疫规划程序，张小宝应于本月完成麻腮风疫苗第二针接种', scheduledDate: new Date(Date.now() + 5 * 86400000).toISOString().split('T')[0], reminderDays: [3, 1, 0], status: 'PENDING', createdBy: 'teacher-001', createdAt: SEED_DATE },
    { id: 'rem-002', childId: 'child-003', type: 'MEDICATION', title: '抗过敏药提醒', content: '过敏季节每日服用氯雷他定糖浆5ml，睡前服用', scheduledDate: today, reminderDays: [0], status: 'ACTIVE', createdBy: 'teacher-002', createdAt: SEED_DATE },
    { id: 'rem-003', childId: 'child-005', type: 'HEALTH_CHECKUP', title: '半年生长发育评估', content: '建议每6个月进行一次全面生长发育评估（身高/体重/视力/听力）', scheduledDate: new Date(Date.now() + 14 * 86400000).toISOString().split('T')[0], reminderDays: [7, 3, 1], status: 'PENDING', createdBy: 'teacher-003', createdAt: SEED_DATE },
    { id: 'rem-004', childId: 'child-002', type: 'ALLERGY_ALERT', title: '牛奶蛋白过敏持续关注', content: '李小米牛奶蛋白过敏，餐食需严格避免含奶成分，点心请使用无奶配方', scheduledDate: today, reminderDays: [0], status: 'ACTIVE', createdBy: 'teacher-001', createdAt: SEED_DATE },
  ];
  logStep('健康提醒', reminders);
  return reminders;
}

async function seedGrowthRecords() {
  const records = [
    { id: 'gr-001', childId: 'child-001', measureDate: '2024-03-01', heightCm: 82.5, weightKg: 11.5, headCircumferenceCm: 47.0, bmi: 16.9, heightPercentile: 60, weightPercentile: 55, note: '入园体检', recordedBy: 'teacher-001', createdAt: SEED_DATE },
    { id: 'gr-002', childId: 'child-001', measureDate: '2024-05-15', heightCm: 85.5, weightKg: 12.3, headCircumferenceCm: 47.5, bmi: 16.8, heightPercentile: 62, weightPercentile: 58, note: '季度评估', recordedBy: 'teacher-001', createdAt: SEED_DATE },
    { id: 'gr-003', childId: 'child-003', measureDate: '2024-03-01', heightCm: 92.0, weightKg: 14.5, headCircumferenceCm: 49.5, bmi: 17.1, heightPercentile: 70, weightPercentile: 65, note: '入园体检', recordedBy: 'teacher-002', createdAt: SEED_DATE },
    { id: 'gr-004', childId: 'child-003', measureDate: '2024-05-15', heightCm: 95.0, weightKg: 15.5, headCircumferenceCm: 49.8, bmi: 17.2, heightPercentile: 72, weightPercentile: 68, note: '季度评估', recordedBy: 'teacher-002', createdAt: SEED_DATE },
  ];
  logStep('生长发育记录', records);
  return records;
}

async function main() {
  const start = Date.now();
  const sep = '═'.repeat(72);
  console.log(`\n${sep}`);
  console.log(`  托育早教照护系统 - Mock 种子数据生成  v${SEED_VERSION}`);
  console.log(sep + '\n');
  console.log('[Seeder] 开始初始化种子数据...\n');

  await seedKindergartens();
  await seedClasses();
  await seedTeachers();
  await seedChildren();
  await seedUsers();
  await seedParentChildBindings();
  await seedCareSchemas();
  await seedCareRecords();
  await seedNotices();
  await seedSurveys();
  await seedHealthReminders();
  await seedGrowthRecords();

  const totalRecords = Object.values(summary).reduce((a, b) => a + b, 0);
  const duration = ((Date.now() - start) / 1000).toFixed(2);

  console.log(`\n${sep}`);
  console.log(`  🎉 种子数据生成完成!`);
  console.log(`  共生成 ${Object.keys(summary).length} 类数据，合计 ${totalRecords} 条记录`);
  console.log(`  耗时 ${duration} 秒`);
  console.log(`  生成时间 ${SEED_DATE}`);
  console.log(sep + '\n');

  console.log('[Tips] 默认登录账号:');
  console.log('  园长:  principal / 123456');
  console.log('  教师:  teacher1  / 123456');
  console.log('  家长:  parent1   / 123456\n');
}

main().catch((err) => {
  console.error('[Seeder] 种子数据生成失败:', err);
  process.exit(1);
});

export default main;
