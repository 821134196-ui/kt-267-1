/**
 * 日期工具函数
 * 基于dayjs的日期格式化、计算等常用操作
 */
import dayjs from 'dayjs';
import isoWeek from 'dayjs/plugin/isoWeek';
import weekOfYear from 'dayjs/plugin/weekOfYear';
import isBetween from 'dayjs/plugin/isBetween';
import quarterOfYear from 'dayjs/plugin/quarterOfYear';

dayjs.extend(isoWeek);
dayjs.extend(weekOfYear);
dayjs.extend(isBetween);
dayjs.extend(quarterOfYear);

export { dayjs };

export const DATE_FORMAT = {
  ISO: 'YYYY-MM-DDTHH:mm:ssZ',
  DATE: 'YYYY-MM-DD',
  DATETIME: 'YYYY-MM-DD HH:mm:ss',
  TIME: 'HH:mm:ss',
  SHORT_DATE: 'MM/DD',
  SHORT_DATETIME: 'MM/DD HH:mm',
  CHINESE_DATE: 'YYYY年MM月DD日',
  CHINESE_DATETIME: 'YYYY年MM月DD日 HH:mm',
};

/**
 * 格式化日期
 */
export function formatDate(
  date: string | Date | number = Date.now(),
  format: string = DATE_FORMAT.DATETIME
): string {
  return dayjs(date).format(format);
}

/**
 * 获取今日开始时间
 */
export function getStartOfToday(): string {
  return dayjs().startOf('day').format(DATE_FORMAT.ISO);
}

/**
 * 获取今日结束时间
 */
export function getEndOfToday(): string {
  return dayjs().endOf('day').format(DATE_FORMAT.ISO);
}

/**
 * 获取指定日期的开始和结束范围
 */
export function getDateRange(date: string | Date): { start: string; end: string } {
  const d = dayjs(date);
  return {
    start: d.startOf('day').format(DATE_FORMAT.ISO),
    end: d.endOf('day').format(DATE_FORMAT.ISO),
  };
}

/**
 * 获取最近N天的日期数组
 */
export function getRecentDays(n: number, includeToday: boolean = true): string[] {
  const days: string[] = [];
  const start = includeToday ? 0 : 1;
  for (let i = n - 1; i >= start; i--) {
    days.push(dayjs().subtract(i, 'day').format(DATE_FORMAT.DATE));
  }
  return days;
}

/**
 * 判断日期是否在范围内
 */
export function isDateInRange(
  date: string | Date,
  start: string | Date,
  end: string | Date
): boolean {
  return dayjs(date).isBetween(start, end, null, '[]');
}

/**
 * 计算两个日期之间的天数差
 */
export function diffDays(start: string | Date, end: string | Date): number {
  return dayjs(end).diff(dayjs(start), 'day');
}

/**
 * 获取本周日期范围
 */
export function getWeekRange(): { start: string; end: string } {
  return {
    start: dayjs().startOf('isoWeek').format(DATE_FORMAT.ISO),
    end: dayjs().endOf('isoWeek').format(DATE_FORMAT.ISO),
  };
}

/**
 * 获取本月日期范围
 */
export function getMonthRange(): { start: string; end: string } {
  return {
    start: dayjs().startOf('month').format(DATE_FORMAT.ISO),
    end: dayjs().endOf('month').format(DATE_FORMAT.ISO),
  };
}

/**
 * 年龄计算（根据出生日期）
 */
export function calculateAge(birthDate: string | Date): { years: number; months: number; days: number } {
  const birth = dayjs(birthDate);
  const now = dayjs();
  const years = now.diff(birth, 'year');
  const months = now.diff(birth.add(years, 'year'), 'month');
  const days = now.diff(birth.add(years, 'year').add(months, 'month'), 'day');
  return { years, months, days };
}

/**
 * 年龄格式化显示（如：2岁3个月）
 */
export function formatAge(birthDate: string | Date): string {
  const { years, months } = calculateAge(birthDate);
  if (years === 0) {
    return `${months}个月`;
  }
  if (months === 0) {
    return `${years}岁`;
  }
  return `${years}岁${months}个月`;
}
