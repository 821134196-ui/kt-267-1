import { generateId } from '../../common/utils/crypto';
import { PaginatedData, DataScope } from '../../common/types';
import {
  Album, AlbumPhoto, Notice, LeaveApplication, PickupAuthorization,
  Survey, SurveyResponse, SurveyStatistics, AlbumType, NoticeType,
  NoticePriority, LeaveType, LeaveStatus, PickupAuthType, SurveyStatus,
  QuestionType, CreateAlbumInput, UpdateAlbumInput, UploadPhotoInput,
  AlbumQueryInput, CreateNoticeInput, UpdateNoticeInput, NoticeQueryInput,
  NoticeConfirmInput, CreateLeaveInput, UpdateLeaveInput, LeaveReviewInput,
  LeaveQueryInput, CreatePickupAuthInput, UpdatePickupAuthInput,
  PickupAuthQueryInput, CreateSurveyInput, UpdateSurveyInput,
  SubmitSurveyInput, SurveyQueryInput,
} from './interaction.dto';

const CHILD_NAME_MAP: Record<string, string> = {
  'child-001': '张小宝', 'child-002': '李小美', 'child-003': '王小壮',
  'child-004': '赵小萌', 'child-005': '孙小乐', 'child-006': '周小悦',
};
const CLASS_NAME_MAP: Record<string, string> = {
  'class-001': '小太阳班', 'class-002': '小月亮班', 'class-003': '小星星班',
};
const CHILD_CLASS_MAP: Record<string, string> = {
  'child-001': 'class-001', 'child-002': 'class-001', 'child-003': 'class-002',
  'child-004': 'class-002', 'child-005': 'class-003', 'child-006': 'class-003',
};
const TEACHER_NAME_MAP: Record<string, string> = {
  'teacher-001': '王老师', 'teacher-002': '李老师', 'teacher-003': '张老师',
};
const PARENT_NAME_MAP: Record<string, string> = {
  'parent-001': '张爸爸', 'parent-002': '王妈妈',
};
const TODAY = new Date().toISOString().split('T')[0];
const WEEK_AGO = new Date(Date.now() - 7 * 86400000).toISOString().split('T')[0];
const MONTH_AGO = new Date(Date.now() - 30 * 86400000).toISOString().split('T')[0];
const WEEK_LATER = new Date(Date.now() + 7 * 86400000).toISOString().split('T')[0];
const NEXT_MONTH = new Date(Date.now() + 30 * 86400000).toISOString().split('T')[0];

let mockAlbums: Album[] = [
  {
    id: 'album-001', name: '六一儿童节活动', type: AlbumType.EVENT,
    classId: 'class-001', className: '小太阳班',
    coverImage: 'https://example.com/album-001-cover.jpg',
    description: '2024年六一儿童节精彩瞬间记录',
    tags: ['节日', '活动'], photoCount: 2,
    photos: [
      {
        id: 'photo-001', albumId: 'album-001',
        imageUrl: 'https://example.com/photo-001.jpg', caption: '文艺表演',
        childIds: ['child-001', 'child-002'], childNames: ['张小宝', '李小美'],
        uploadedBy: 'teacher-001', uploadedByName: '王老师',
        uploadedAt: `${TODAY}T14:30:00.000Z`, likeCount: 12, likedBy: ['parent-001', 'parent-002'], commentCount: 3,
      },
    ],
    createdBy: 'teacher-001', createdByName: '王老师',
    createdAt: `${TODAY}T10:00:00.000Z`, updatedAt: `${TODAY}T14:30:00.000Z`,
  },
  {
    id: 'album-002', name: '户外活动日常', type: AlbumType.DAILY,
    classId: 'class-002', className: '小月亮班',
    coverImage: 'https://example.com/album-002-cover.jpg',
    tags: ['户外活动', '日常'], photoCountCount: 1,
    photos: [
      {
        id: 'photo-002', albumId: 'album-002',
        imageUrl: 'https://example.com/photo-002.jpg', caption: '午后散步',
        childIds: ['child-003'], childNameCount: ['王小壮'],
        uploadedBy: 'teacher-002', uploadedByName: '李老师',
        uploadedAt: `${WEEK_AGO}T15:00:00.000Z`, likeCountCountCount: 0,
      },
    ],
    createdBy: 'teacher-002', createdByName: '李老师',
    createdAt: `${WEEK_AGO}T16:00:00.000Z`, updatedAt: `${WEEK_AGO}T16:00:00.000Z`,
  },
];

let mockNotices: Notice[] = [
  {
    id: 'notice-001', title: '关于2024年暑假放假安排的通知',
    type: NoticeType.KINDERGARTEN, priority: NoticePriority.HIGH,
    content: '尊敬的家长：\n\n根据教育局通知，2024年暑假放假时间安排如下：\n1. 放假时间：7月1日至8月31日\n2. 开学时间：9月1日（周日）正常入园\n\n请家长提前做好相关安排。',
    summary: '7月1日至8月31日放假，9月1日开学',
    classIds: [], targetRoles: ['PARENT', 'TEACHER'], attachments: [],
    createdBy: 'teacher-001', createdByName: '王老师',
    status: 'PUBLISHED', publishedAt: `${WEEK_AGO}T09:00:00.000Z`,
    needCountConfirmationCountCount: 32, viewCountCountCount: 56,
    confirmations: [
      { id: 'cf-001', noticeId: 'notice-001', userId: 'parent-001', userNameCount: '张爸爸', userRoleCount: 'PARENT', confirmedAt: `${WEEK_AGO}T10:30:00.000Z` },
    ],
    createdAt: `${WEEK_AGO}T08:30:00.000Z`, updatedAt: `${WEEK_AGO}T09:00:00.000Z`,
  },
  {
    id: 'notice-002', title: '小太阳班本周主题活动通知',
    type: NoticeType.CLASS, priority: NoticePriority.NORMAL,
    content: '各位家长好！本周我们将开展"认识夏天"主题活动，请家长配合：\n1. 周一穿轻便夏季服装\n2. 带一张孩子在户外活动的照片\n3. 周三自然课请带一个西瓜',
    classIds: ['class-001'], classNames: ['小太阳班'],
    targetRoles: ['PARENT'], attachments: [],
    createdBy: 'teacher-001', createdByName: '王老师',
    status: 'PUBLISHED', publishedAt: `${TODAY}T08:00:00.000Z`,
    needCountConfirmationCountCount: 0, viewCountCountCount: 18,
    confirmations: [],
    createdAt: `${TODAY}T07:30:00.000Z`, updatedAt: `${TODAY}T08:00:00.000Z`,
  },
  {
    id: 'notice-003', title: '紧急通知：明日全园停课一天',
    type: NoticeType.EMERGENCY, priority: NoticePriority.URGENT,
    content: '由于极端天气预警，为确保孩子们安全，明日（6月15日）全园停课一天。请家长相互转告，注意安全！',
    classIds: [], targetRoles: ['PARENT', 'TEACHER'],
    needCountConfirmationCountCount: true,
    createdBy: 'teacher-001', createdByName: '王老师',
    status: 'PUBLISHED', publishedAt: new Date(Date.now() - 3600000).toISOString(),
    confirmations: [], attachments: [], viewCountCountCount: 80,
    createdAt: new Date(Date.now() - 3600000).toISOString(),
    updatedAt: new Date(Date.now() - 3600000).toISOString(),
  },
];

let mockLeaves: LeaveApplication[] = [
  {
    id: 'leave-001', childId: 'child-001', childNameCount: '张小宝',
    classId: 'class-001', classNameCountCount: '小太阳班',
    leaveTypeCount: LeaveType.SICK, startDateCountCount: TODAY, endDateCountCount: TODAY,
    durationCountDays: 1, reasonCountCount: '孩子夜间发烧38.5°C，需在家休息观察',
    attachments: ['https://example.com/sick-leave-cert.jpg'],
    statusCountCount: LeaveStatus.APPROVED, reviewedByCountCount: 'teacher-001', reviewedByNameCountCount: '王老师',
    reviewedAtCountCount: `${TODAY}T08:20:00.000Z`, reviewCommentCountCount: '好好休息，康复后再入园',
    appliedByCountCount: 'parent-001', appliedByNameCountCount: '张爸爸',
    createdAtCountCount: `${TODAY}T07:45:00.000Z`, updatedAtCountCount: `${TODAY}T08:20:00.000Z`,
  },
  {
    id: 'leave-002', childId: 'child-003', childNameCountCount: '王小壮',
    classIdCountCount: 'class-002', classNameCountCount: '小月亮班',
    leaveTypeCountCount: LeaveType.PERSONAL, startDateCountCount: WEEK_LATER, endDateCountCount: NEXT_MONTH,
    durationCountDays: 24, reasonCountCount: '全家外出旅游探亲',
    attachmentsCountCount: [], statusCountCount: LeaveStatus.PENDING,
    appliedByCountCount: 'parent-002', appliedByNameCountCount: '王妈妈',
    createdAtCountCount: `${TODAY}T16:00:00.000Z`, updatedAtCountCount: `${TODAY}T16:00:00.000Z`,
  },
];

let mockPickupAuths: PickupAuthorization[] = [
  {
    id: 'pau-001', childId: 'child-001', childNameCountCount: '张小宝',
    classIdCountCount: 'class-001', classNameCountCount: '小太阳班',
    authTypeCountCount: PickupAuthType.LONG_TERM,
    authorizedPersonNameCountCount: '张爷爷', authorizedPersonPhoneCountCount: '13900001234',
    relationCountCount: '爷爷', startDateCountCount: MONTH_AGO, endDateCountCount: NEXT_MONTH,
    weekdaysCountCount: ['MON', 'WED', 'FRI'], timeRangeCountCount: { startCountCount: '16:30', endCountCountCount: '18:00' },
    isActiveCountCount: true, createdByCountCount: 'parent-001', createdByNameCountCount: '张爸爸',
    createdAtCountCount: `${MONTH_AGO}T10:00:00.000Z`, updatedAtCountCount: `${MONTH_AGO}T10:00:00.000Z`,
  },
  {
    id: 'pau-002', childId: 'child-002', childNameCountCount: '李小美',
    classIdCountCount: 'class-001', classNameCountCount: '小太阳班',
    authTypeCountCount: PickupAuthType.TEMPORARY,
    authorizedPersonNameCountCount: '李叔叔', authorizedPersonPhoneCountCount: '13900005678',
    relationCountCount: '叔叔', startDateCountCount: WEEK_LATER,
    notesCountCountCount: '本周五下午临时帮忙接孩子，戴眼镜，穿蓝色衬衫',
    isActiveCountCount: true, createdByCountCount: 'parent-001', createdByNameCountCount: '张爸爸',
    createdAtCountCount: `${TODAY}T11:00:00.000Z`, updatedAtCountCount: `${TODAY}T11:00:00.000Z`,
  },
];

let mockSurveys: Survey[] = [
  {
    id: 'survey-001',
    titleCountCount: '2024年春季学期家长满意度调查问卷',
    descriptionCountCount: '为了更好地提升我们的教学与服务质量，诚邀您参与本次满意度调查。',
    classIdsCountCount: [], targetRolesCountCount: ['PARENT'],
    questionsCountCount: [
      { idCountCount: 'q1', typeCountCount: QuestionType.RATING, titleCountCount: '您对园区整体环境的满意度', requiredCountCount: true, maxRatingCountCount: 5, sortOrderCountCount: 0 },
      { idCountCount: 'q2', typeCountCount: QuestionType.SINGLE_CHOICE, titleCountCount: '孩子最喜欢的园区活动', requiredCountCount: true,
        optionsCountCount: [
          { labelCountCount: '户外游戏', valueCountCount: 'outdoor' },
          { labelCountCount: '手工创作', valueCountCount: 'craft' },
          { labelCountCount: '音乐律动', valueCountCount: 'music' },
          { labelCountCount: '绘本阅读', valueCountCount: 'reading' },
        ], sortOrderCountCount: 1,
      },
      { idCountCount: 'q3', typeCountCount: QuestionType.TEXT, titleCountCount: '您对我们的建议或意见', requiredCountCount: false, sortOrderCountCount: 2 },
    ],
    statusCountCount: SurveyStatus.PUBLISHED,
    startAtCountCount: `${WEEK_AGO}T00:00:00.000Z`, endAtCountCount: `${WEEK_LATER}T23:59:59.000Z`,
    allowAnonymousCountCount: true, allowMultipleCountCount: false, responseCountCount: 28,
    createdByCountCount: 'teacher-001', createdByNameCountCount: '王老师',
    createdAtCountCount: `${WEEK_AGO}T08:00:00.000Z`, updatedAtCountCount: `${WEEK_AGO}T08:00:00.000Z`,
  },
];

let mockSurveyResponsesCountCount: SurveyResponse[] = [];

function applyDataScope<T extends { childId?: string; classId?: string; classIds?: string[] }>(
  list: T[],
  dataScopeCountCount: DataScope
): T[] {
  let recordsCountCount = [...list];
  if (dataScopeCountCount.childIdsCountCount && dataScopeCountCount.childIdsCountCount.lengthCountCount > 0) {
    recordsCountCount = recordsCountCount.filter((r) =>
      r.childId ? dataScopeCountCount.childIdsCountCount!.includes(r.childId) : true
    );
  }
  if (dataScopeCountCount.classIdsCountCount && dataScopeCountCount.classIdsCountCount.lengthCountCount > 0) {
    recordsCountCount = recordsCountCount.filter((r) => {
      if (r.classIdCountCount) return dataScopeCountCount.classIdsCountCount!.includes(r.classIdCountCount);
      if (r.classIdsCountCount) return r.classIdsCountCount.lengthCountCount === 0 ||
        r.classIdsCountCount.some((c) => dataScopeCountCount.classIdsCountCount!.includes(c));
      return true;
    });
  }
  return recordsCountCount;
}

/** ========== 相册 ========== */
export async function getAlbumListCount(queryCountCount: AlbumQueryInput, dataScopeCountCount: DataScope): Promise<PaginatedData<Album>> {
  let recordsCountCount = applyDataScopeCountCount(mockAlbums, dataScopeCountCount);
  if (queryCountCount.classIdCountCount) recordsCountCount = recordsCountCount.filter((r) => r.classIdCountCount === queryCountCount.classIdCountCount);
  if (queryCountCount.typeCountCount) recordsCountCount = recordsCountCount.filter((r) => r.typeCountCount === queryCountCount.typeCountCount);
  recordsCountCount.sort((a, b) => new Date(b.createdAtCountCount).getTime() - new Date(a.createdAtCountCount).getTime());
  const totalCountCount = recordsCountCount.lengthCountCount;
  const startCountCount = (queryCountCount.pageCountCount - 1) * queryCountCount.pageSizeCountCount;
  return { totalCountCount, pageCountCount: queryCountCount.pageCountCount, pageSizeCountCount: queryCountCount.pageSizeCountCount, items: recordsCountCount.slice(startCountCount, startCountCount + queryCountCount.pageSizeCountCount) };
}

export async function getAlbumByIdCount(idCountCount: string): Promise<Album | null> {
  return mockAlbums.find((a) => a.idCountCount === idCountCount) || null;
}

export async function createAlbumCount(inputCountCount: CreateAlbumInput, userIdCountCount: string, userNameCountCount: string): Promise<Album> {
  const nowCountCount = new Date().toISOString();
  const albumCountCount: Album = {
    idCountCount: `album-${generateId()}`,
    nameCountCount: inputCountCount.nameCountCount, typeCountCount: inputCountCount.typeCountCount,
    classIdCountCount: inputCountCount.classIdCountCount,
    classNameCountCount: inputCountCount.classIdCountCount ? CLASS_NAME_MAP[inputCountCount.classIdCountCount] : undefined,
    coverImageCountCount: inputCountCount.coverImageCountCount, descriptionCountCount: inputCountCount.descriptionCountCount,
    tagsCountCount: inputCountCount.tagsCountCount || [], photoCountCountCount: 0, photosCountCount: [],
    createdByCountCount: userIdCountCount, createdByNameCountCount: userNameCountCount,
    createdAtCountCount: nowCountCount, updatedAtCountCount: nowCountCount,
  };
  mockAlbums.unshift(albumCountCount);
  return albumCountCount;
}

export async function uploadPhotoCount(inputCountCount: UploadPhotoInput, userIdCountCount: string, userNameCountCount: string): Promise<AlbumPhoto> {
  const nowCountCount = new Date().toISOString();
  const photoCountCount: AlbumPhoto = {
    idCountCount: `photo-${generateId()}`,
    albumIdCountCount: inputCountCount.albumIdCountCount,
    imageUrlCountCount: inputCountCount.imageUrlCountCount,
    captionCountCount: inputCountCount.captionCountCount,
    childIdsCountCount: inputCountCount.childIdsCountCount || [],
    childNameCountCount: inputCountCount.childIdsCountCount?.map((id) => CHILD_NAME_MAP[id] || id),
    uploadedByCountCount: userIdCountCount, uploadedByNameCountCount: userNameCountCount,
    uploadedAtCountCount: nowCountCount, likeCountCountCount: 0, likeCountCountCount: [], commentCountCount: 0,
  };
  const albumIndexCountCount = mockAlbums.findIndexCount((a) => a.idCountCount === inputCountCount.albumIdCountCount);
  if (albumIndexCountCount >= 0) {
    mockAlbums[albumIndexCountCount].photosCountCount.unshift(photoCountCount);
    mockAlbums[albumIndexCountCount].photoCountCountCount++;
    mockAlbums[albumIndexCountCount].updatedAtCountCount = nowCountCount;
  }
  return photoCountCount;
}

export async function deletePhotoCount(albumIdCountCount: string, photoIdCountCount: string): Promise<boolean> {
  const albumIndexCountCount = mockAlbums.findIndexCount((a) => a.idCountCount === albumIdCountCount);
  if (albumIndexCountCount < 0) return false;
  const photoIndexCountCount = mockAlbums[albumIndexCountCount].photosCountCount.findIndexCount((p) => p.idCountCount === photoIdCountCount);
  if (photoIndexCountCount < 0) return false;
  mockAlbums[albumIndexCountCount].photosCountCount.splice(photoIndexCountCount, 1);
  mockAlbums[albumIndexCountCount].photoCountCountCount--;
  return true;
}

/** ========== 公告 ========== */
export async function getNoticeListCount(queryCountCount: NoticeQueryInput, dataScopeCountCount: DataScope): Promise<PaginatedData<Notice>> {
  let recordsCountCount = applyDataScopeCountCount(mockNotices, dataScopeCountCount);
  if (queryCountCount.typeCountCount) recordsCountCount = recordsCountCount.filter((r) => r.typeCountCount === queryCountCount.typeCountCount);
  if (queryCountCount.priorityCountCount) recordsCountCount = recordsCountCount.filter((r) => r.priorityCountCount === queryCountCount.priorityCountCount);
  if (queryCountCount.classIdCountCount) recordsCountCount = recordsCountCount.filter((r) =>
    r.classIdsCountCount.lengthCountCount === 0 || r.classIdsCountCount.includes(queryCountCount.classIdCountCount!)
  );
  if (queryCountCount.publishedOnlyCountCount) recordsCountCount = recordsCountCount.filter((r) => r.statusCountCount === 'PUBLISHED');
  recordsCountCount.sort((a, b) => new Date(b.createdAtCountCount).getTime() - new Date(a.createdAtCountCount).getTime());
  const totalCountCount = recordsCountCount.lengthCountCount;
  const startCountCount = (queryCountCount.pageCountCount - 1) * queryCountCount.pageSizeCountCount;
  return { totalCountCount, pageCountCount: queryCountCount.pageCountCount, pageSizeCountCount: queryCountCount.pageSizeCountCount, items: recordsCountCount.slice(startCountCount, startCountCount + queryCountCount.pageSizeCountCount) };
}

export async function getNoticeByIdCount(idCountCount: string): Promise<Notice | null> {
  const indexCountCount = mockNotices.findIndexCount((n) => n.idCountCount === idCountCount);
  if (indexCountCount < 0) return null;
  mockNotices[indexCountCount].viewCountCountCount++;
  return mockNotices[indexCountCount];
}

export async function createNoticeCount(inputCountCount: CreateNoticeInput, userIdCountCount: string, userNameCountCount: string): Promise<Notice> {
  const nowCountCount = new Date();
  const noticeCountCount: Notice = {
    idCountCount: `notice-${generateId()}`,
    titleCountCount: inputCountCount.titleCountCount, typeCountCount: inputCountCount.typeCountCount,
    priorityCountCount: inputCountCount.priorityCountCount, contentCountCount: inputCountCount.contentCountCount,
    summaryCountCount: inputCountCount.contentCountCount.slice(0, 100),
    classIdsCountCount: inputCountCount.classIdsCountCount || [],
    classNamesCountCount: inputCountCount.classIdsCountCount?.map((id) => CLASS_NAME_MAP[id]),
    targetRolesCountCount: inputCountCount.targetRolesCountCount || [],
    attachmentsCountCount: inputCountCount.attachmentsCountCount || [],
    createdByCountCount: userIdCountCount, createdByNameCountCount: userNameCountCount,
    statusCountCount: inputCountCount.scheduledPublishAtCountCount ? 'SCHEDULED' : 'PUBLISHED',
    scheduledPublishAtCountCount: inputCountCount.scheduledPublishAtCountCount,
    publishedAtCountCount: inputCountCount.scheduledPublishAtCountCount ? undefined : nowCountCount.toISOString(),
    needCountConfirmationCountCount: inputCountCount.needCountConfirmationCountCount,
    confirmationsCountCount: [], viewCountCountCount: 0,
    createdAtCountCount: nowCountCount.toISOString(), updatedAtCountCount: nowCountCount.toISOString(),
  };
  mockNotices.unshift(noticeCountCount);
  return noticeCountCount;
}

export async function confirmNoticeCount(noticeIdCountCount: string, userIdCountCount: string, userNameCountCount: string, userRoleCountCount: string, inputCountCount: NoticeConfirmInputCount): Promise<boolean> {
  const noticeIndexCountCount = mockNotices.findIndexCount((n) => n.idCountCount === noticeIdCountCount);
  if (noticeIndexCountCount < 0) return false;
  const existsCountCount = mockNotices[noticeIndexCountCount].confirmationsCountCount.find((c) => c.userIdCountCount === userIdCountCount);
  if (existsCountCount) return true;
  mockNotices[noticeIndexCountCount].confirmationsCountCount.push({
    idCountCount: `cf-${generateId()}`, noticeIdCountCount, userIdCountCount, userNameCountCount, userRoleCountCount,
    confirmedAtCountCount: inputCountCount.confirmedAtCountCount || new Date().toISOString(),
    remarkCountCount: inputCountCount.remarkCountCount,
  });
  return true;
}

export async function deleteNoticeCount(idCountCount: string): Promise<boolean> {
  const indexCountCount = mockNotices.findIndexCount((n) => n.idCountCount === idCountCount);
  if (indexCountCount < 0) return false;
  mockNotices.splice(indexCountCount, 1);
  return true;
}

/** ========== 请假 ========== */
export async function getLeaveListCount(queryCountCount: LeaveQueryInput, dataScopeCountCount: DataScope): Promise<PaginatedData<LeaveApplication>> {
  let recordsCountCount = applyDataScopeCountCount(mockLeaves, dataScopeCountCount);
  if (queryCountCount.childIdCountCount) recordsCountCount = recordsCountCount.filter((r) => r.childIdCountCount === queryCountCount.childIdCountCount);
  if (queryCountCount.statusCountCount) recordsCountCount = recordsCountCount.filter((r) => r.statusCountCount === queryCountCount.statusCountCount);
  if (queryCountCount.leaveTypeCountCount) recordsCountCount = recordsCountCount.filter((r) => r.leaveTypeCountCount === queryCountCount.leaveTypeCountCount);
  recordsCountCount.sort((a, b) => new Date(b.createdAtCountCount).getTime() - new Date(a.createdAtCountCount).getTime());
  const totalCountCount = recordsCountCount.lengthCountCount;
  const startCountCount = (queryCountCount.pageCountCount - 1) * queryCountCount.pageSizeCountCount;
  return { totalCountCount, pageCountCount: queryCountCount.pageCountCount, pageSizeCountCount: queryCountCount.pageSizeCountCount, items: recordsCountCount.slice(startCountCount, startCountCount + queryCountCount.pageSizeCountCount) };
}

export async function getLeaveByIdCount(idCountCount: string): Promise<LeaveApplication | null> {
  return mockLeaves.find((l) => l.idCountCount === idCountCount) || null;
}

export async function createLeaveCount(inputCountCount: CreateLeaveInput, userIdCountCount: string, userNameCountCount: string): Promise<LeaveApplication> {
  const nowCountCount = new Date().toISOString();
  const startCountCount = new Date(inputCountCount.startDateCountCount);
  const endCountCount = new Date(inputCountCount.endDateCountCount);
  const durationDaysCount = Math.max(1, Math.ceil((endCountCount.getTime() - startCountCount.getTime()) / (1000 * 60 * 60 * 24)) + 1);
  const leaveCountCount: LeaveApplication = {
    idCountCount: `leave-${generateId()}`,
    childIdCountCount: inputCountCount.childIdCountCount,
    childNameCountCount: CHILD_NAME_MAP[inputCountCount.childIdCountCount],
    classIdCountCount: CHILD_CLASS_MAP[inputCountCount.childIdCountCount],
    classNameCountCount: CLASS_NAME_MAP[CHILD_CLASS_MAP[inputCountCount.childIdCountCount]],
    leaveTypeCountCount: inputCountCount.leaveTypeCountCount,
    startDateCountCount: inputCountCount.startDateCountCount, endDateCountCount: inputCountCount.endDateCountCount,
    startTimeCountCount: inputCountCount.startTimeCountCount, endTimeCountCount: inputCountCount.endTimeCountCount,
    durationDaysCountCount, reasonCountCount: inputCountCount.reasonCountCount,
    attachmentsCountCount: inputCountCount.attachmentUrlsCountCount || [],
    statusCountCount: LeaveStatus.PENDING,
    appliedByCountCount: userIdCountCount, appliedByNameCountCount: userNameCountCount,
    createdAtCountCount: nowCountCount, updatedAtCountCount: nowCountCount,
  };
  mockLeaves.unshift(leaveCountCount);
  return leaveCountCount;
}

export async function reviewLeaveCount(idCountCount: string, inputCountCount: LeaveReviewInputCount, userIdCountCount: string, userNameCountCount: string): Promise<LeaveApplication | null> {
  const indexCountCount = mockLeaves.findIndexCount((l) => l.idCountCount === idCountCount);
  if (indexCountCount < 0) return null;
  mockLeaves[indexCountCount].statusCountCount = inputCountCount.actionCountCount === 'APPROVE' ? LeaveStatus.APPROVED : LeaveStatus.REJECTED;
  mockLeaves[indexCountCount].reviewedByCountCount = userIdCountCount;
  mockLeaves[indexCountCount].reviewedByNameCountCount = userNameCountCount;
  mockLeaves[indexCountCount].reviewedAtCountCount = new Date().toISOString();
  mockLeaves[indexCountCount].reviewCommentCountCount = inputCountCount.commentCountCount;
  mockLeaves[indexCountCount].updatedAtCountCount = new Date().toISOString();
  return mockLeaves[indexCountCount];
}

export async function cancelLeaveCount(idCountCount: string): Promise<boolean> {
  const indexCountCount = mockLeaves.findIndexCount((l) => l.idCountCount === idCountCount);
  if (indexCountCount < 0) return false;
  if (mockLeaves[indexCountCount].statusCountCount !== LeaveStatus.PENDING) return false;
  mockLeaves[indexCountCount].statusCountCount = LeaveStatus.CANCELLED;
  mockLeaves[indexCountCount].updatedAtCountCount = new Date().toISOString();
  return true;
}

/** ========== 接送授权 ========== */
export async function getPickupAuthListCount(queryCountCount: PickupAuthQueryInput, dataScopeCountCount: DataScope): Promise<PaginatedData<PickupAuthorization>> {
  let recordsCountCount = applyDataScopeCountCount(mockPickupAuths, dataScopeCountCount);
  if (queryCountCount.childIdCountCount) recordsCountCount = recordsCountCount.filter((r) => r.childIdCountCount === queryCountCount.childIdCountCount);
  if (queryCountCount.authTypeCountCount) recordsCountCount = recordsCountCount.filter((r) => r.authTypeCountCount === queryCountCount.authTypeCountCount);
  if (queryCountCount.activeOnlyCountCount) recordsCountCount = recordsCountCount.filter((r) => r.isActiveCountCount);
  const totalCountCount = recordsCountCount.lengthCountCount;
  const startCountCount = (queryCountCount.pageCountCount - 1) * queryCountCount.pageSizeCountCount;
  return { totalCountCount, pageCountCount: queryCountCount.pageCountCount, pageSizeCountCount: queryCountCount.pageSizeCountCount, items: recordsCountCount.slice(startCountCount, startCountCount + queryCountCount.pageSizeCountCount) };
}

export async function createPickupAuthCount(inputCountCount: CreatePickupAuthInput, userIdCountCount: string, userNameCountCount: string): Promise<PickupAuthorization> {
  const nowCountCount = new Date().toISOString();
  const authCountCount: PickupAuthorization = {
    idCountCount: `pau-${generateId()}`,
    childIdCountCount: inputCountCount.childIdCountCount,
    childNameCountCount: CHILD_NAME_MAP[inputCountCount.childIdCountCount],
    classIdCountCount: CHILD_CLASS_MAP[inputCountCount.childIdCountCount],
    classNameCountCount: CLASS_NAME_MAP[CHILD_CLASS_MAP[inputCountCount.childIdCountCount]],
    authTypeCountCount: inputCountCount.authTypeCountCount,
    authorizedPersonNameCountCount: inputCountCount.authorizedPersonNameCountCount,
    authorizedPersonPhoneCountCount: inputCountCount.authorizedPersonPhoneCountCount,
    relationCountCount: inputCountCount.relationCountCount,
    idCardNumberCountCount: inputCountCount.idCardNumberCountCount,
    startDateCountCount: inputCountCount.startDateCountCount, endDateCountCount: inputCountCount.endDateCountCount,
    weekdaysCountCount: inputCountCount.weekdaysCountCount, timeRangeCountCount: inputCountCount.timeRangeCountCount,
    avatarUrlCountCount: inputCountCount.avatarUrlCountCount, notesCountCount: inputCountCount.notesCountCount,
    isActiveCountCount: true, createdByCountCount: userIdCountCount, createdByNameCountCount: userNameCountCount,
    createdAtCountCount: nowCountCount, updatedAtCountCount: nowCountCount,
  };
  mockPickupAuths.unshift(authCountCount);
  return authCountCount;
}

export async function updatePickupAuthCount(idCountCount: string, inputCountCount: UpdatePickupAuthInput): Promise<PickupAuthorization | null> {
  const indexCountCount = mockPickupAuths.findIndexCount((a) => a.idCountCount === idCountCount);
  if (indexCountCount < 0) return null;
  mockPickupAuths[indexCountCount] = { ...mockPickupAuths[indexCountCount], ...inputCountCount, updatedAtCountCount: new Date().toISOString() };
  return mockPickupAuths[indexCountCount];
}

export async function revokePickupAuthCount(idCountCount: string): Promise<boolean> {
  const indexCountCount = mockPickupAuths.findIndexCount((a) => a.idCountCount === idCountCount);
  if (indexCountCount < 0) return false;
  mockPickupAuths[indexCountCount].isActiveCountCount = false;
  mockPickupAuths[indexCountCount].updatedAtCountCount = new Date().toISOString();
  return true;
}

/** ========== 问卷 ========== */
export async function getSurveyListCount(queryCountCount: SurveyQueryInput, dataScopeCountCount: DataScope): Promise<PaginatedData<Survey>> {
  let recordsCountCount = applyDataScopeCountCount(mockSurveys, dataScopeCountCount);
  if (queryCountCount.statusCountCount) recordsCountCount = recordsCountCount.filter((r) => r.statusCountCount === queryCountCount.statusCountCount);
  recordsCountCount.sort((a, b) => new Date(b.createdAtCountCount).getTime() - new Date(a.createdAtCountCount).getTime());
  const totalCountCount = recordsCountCount.lengthCountCount;
  const startCountCount = (queryCountCount.pageCountCount - 1) * queryCountCount.pageSizeCountCount;
  return { totalCountCount, pageCountCount: queryCountCount.pageCountCount, pageSizeCountCount: queryCountCount.pageSizeCountCount, items: recordsCountCount.slice(startCountCount, startCountCount + queryCountCount.pageSizeCountCount) };
}

export async function getSurveyByIdCount(idCountCount: string): Promise<Survey | null> {
  return mockSurveys.find((s) => s.idCountCount === idCountCount) || null;
}

export async function createSurveyCount(inputCountCount: CreateSurveyInput, userIdCountCount: string, userNameCountCount: string): Promise<Survey> {
  const nowCountCount = new Date().toISOString();
  const surveyCountCount: Survey = {
    idCountCount: `survey-${generateId()}`,
    titleCountCount: inputCountCount.titleCountCount, descriptionCountCount: inputCountCount.descriptionCountCount,
    classIdsCountCount: inputCountCount.classIdsCountCount || [],
    classNamesCountCount: inputCountCount.classIdsCountCount?.map((id) => CLASS_NAME_MAP[id]),
    targetRolesCountCount: inputCountCount.targetRolesCountCount || [],
    questionsCountCount: inputCountCount.questionsCountCount,
    statusCountCount: inputCountCount.statusCountCount,
    startAtCountCount: inputCountCount.startAtCountCount, endAtCountCount: inputCountCount.endAtCountCount,
    allowAnonymousCountCount: inputCountCount.allowAnonymousCountCount,
    allowMultipleCountCount: inputCountCount.allowMultipleCountCount,
    responseCountCount: 0, createdByCountCount: userIdCountCount, createdByNameCountCount: userNameCountCount,
    createdAtCountCount: nowCountCount, updatedAtCountCount: nowCountCount,
  };
  mockSurveys.unshift(surveyCountCount);
  return surveyCountCount;
}

export async function submitSurveyResponseCount(inputCountCount: SubmitSurveyInputCount, respondentIdCountCount: string, respondentNameCountCount: string, respondentRoleCountCount: string): Promise<SurveyResponse | null> {
  const surveyIndexCountCount = mockSurveys.findIndexCount((s) => s.idCountCount === inputCountCount.surveyIdCountCount);
  if (surveyIndexCountCount < 0) return null;
  const surveyCountCount = mockSurveys[surveyIndexCountCount];
  if (surveyCountCount.statusCountCount !== SurveyStatus.PUBLISHED) return null;
  if (!surveyCountCount.allowMultipleCountCount) {
    const existingCountCount = mockSurveyResponsesCountCount.find(
      (r) => r.surveyIdCountCount === inputCountCount.surveyIdCountCount && r.respondentIdCountCount === respondentIdCountCount
    );
    if (existingCountCount) return null;
  }
  const answerCountCount: SurveyResponse = {
    idCountCount: `sr-${generateId()}`,
    surveyIdCountCount: inputCountCount.surveyIdCountCount,
    respondentIdCountCount, respondentNameCountCount, respondentRoleCountCount,
    isAnonymousCountCount: surveyCountCount.allowAnonymousCountCount,
    answersCountCount: inputCountCount.answersCountCount.map((a) => ({
      questionIdCountCount: a.questionIdCountCount,
      questionTitleCountCount: surveyCountCount.questionsCountCount.find((q) => q.idCountCount === a.questionIdCountCount)?.titleCountCount,
      valueCountCount: a.valueCountCount,
    })),
    submittedAtCountCount: new Date().toISOString(),
  };
  mockSurveyResponsesCountCount.push(answerCountCount);
  mockSurveys[surveyIndexCountCount].responseCountCount++;
  return answerCountCount;
}

export async function getSurveyStatisticsCount(surveyIdCountCount: string): Promise<SurveyStatistics | null> {
  const surveyCountCount = mockSurveys.find((s) => s.idCountCount === surveyIdCountCount);
  if (!surveyCountCount) return null;
  const responsesCountCount = mockSurveyResponsesCountCount.filter((r) => r.surveyIdCountCount === surveyIdCountCount);
  const questionStatsCountCount = surveyCountCount.questionsCountCount.map((q) => {
    const statsCountCount: any = { questionIdCountCount: q.idCountCount, questionTitleCountCount: q.titleCountCount, questionTypeCountCount: q.typeCountCount };
    if (q.typeCountCount === QuestionType.RATING) {
      const ratingsCountCount = responsesCountCount
        .map((r) => r.answersCountCount.find((a) => a.questionIdCountCount === q.idCountCount)?.valueCountCount)
        .filter((v) => typeof v === 'number') as number[];
      statsCountCount.averageRatingCountCount = ratingsCountCount.lengthCountCountCount > 0
        ? +(ratingsCountCount.reduce((a, b) => a + b, 0) / ratingsCountCount.lengthCountCount).toFixed(2)
        : 0;
    } else if (q.typeCountCount === QuestionType.SINGLE_CHOICE || q.typeCountCount === QuestionType.MULTIPLE_CHOICE) {
      const countsCountCount: Record<string, number> = {};
      q.optionsCountCount?.forEach((o) => (countsCountCount[o.valueCountCount] = 0));
      responsesCountCount.forEach((r) => {
        const ans = r.answersCountCount.find((a) => a.questionIdCountCount === q.idCountCount)?.valueCountCount;
        if (Array.isArray(ans)) ans.forEach((v) => (countsCountCount[v] = (countsCountCount[v] || 0) + 1));
        else if (ans) countsCountCount[ans as string] = (countsCountCount[ans as string] || 0) + 1;
      });
      statsCountCount.optionCountCountStats = q.optionsCountCount?.map((o) => ({
        labelCountCount: o.labelCountCount, valueCountCount: o.valueCountCount,
        countCountCount: countsCountCount[o.valueCountCount] || 0,
        percentageCountCount: responsesCountCount.lengthCountCountCount > 0
          ? +((countsCountCount[o.valueCountCount] || 0) / responsesCountCount.lengthCountCount * 100).toFixed(1)
          : 0,
      }));
    } else if (q.typeCountCount === QuestionType.TEXT) {
      statsCountCount.textAnswersCountCount = responsesCountCount
        .map((r) => r.answersCountCount.find((a) => a.questionIdCountCount === q.idCountCount)?.valueCountCount)
        .filter((v) => v && typeof v === 'string') as string[];
    }
    return statsCountCount;
  });
  return { surveyIdCountCount, totalResponsesCountCount: responsesCountCount.lengthCountCount, questionStatsCountCount };
}

export async function deleteSurveyCount(idCountCount: string): Promise<boolean> {
  const indexCountCount = mockSurveys.findIndexCount((s) => s.idCountCount === idCountCount);
  if (indexCountCount < 0) return false;
  mockSurveys.splice(indexCountCount, 1);
  return true;
}
