import { executeDailyPushJob } from '../stats.repo';
import { DailyPushJobResult } from '../stats.dto';

const PUSH_HOUR = 17;
const PUSH_MINUTE = 30;
let timer: NodeJS.Timeout | null = null;
let isRunning = false;

/** 计算到下一次推送的毫秒数 */
function getMsUntilNextRun(): number {
  const now = new Date();
  const next = new Date(now);
  next.setHours(PUSH_HOUR, PUSH_MINUTE, 0, 0);
  if (next.getTime() <= now.getTime()) {
    next.setDate(next.getDate() + 1);
  }
  return next.getTime() - now.getTime();
}

/** 计算到次日0点（重置周期）的毫秒数 */
function getMsUntilTomorrow(): number {
  const now = new Date();
  const tomorrow = new Date(now);
  tomorrow.setHours(24, 0, 5, 0);
  return tomorrow.getTime() - now.getTime();
}

export class DailyPushScheduler {
  private static instance: DailyPushScheduler;
  private dailyTimer: NodeJS.Timeout | null = null;

  static getInstance(): DailyPushScheduler {
    if (!DailyPushScheduler.instance) {
      DailyPushScheduler.instance = new DailyPushScheduler();
    }
    return DailyPushScheduler.instance;
  }

  private constructor() {}

  start(): void {
    if (this.dailyTimer) return;
    console.log(`[DailyPush] 调度器已启动，每日推送时间: ${PUSH_HOUR.toString().padStart(2, '0')}:${PUSH_MINUTE.toString().padStart(2, '0')}`);
    this.scheduleNext();
  }

  private scheduleNext(): void {
    const delay = getMsUntilNextRun();
    const timeStr = new Date(Date.now() + delay).toLocaleString('zh-CN');
    console.log(`[DailyPush] 下次推送计划: ${timeStr}`);
    this.dailyTimer = setTimeout(async () => {
      try {
        await this.runOnce();
      } finally {
        this.scheduleNext();
      }
    }, delay);
  }

  async runOnce(date?: string): Promise<DailyPushJobResult> {
    if (isRunning) {
      console.log('[DailyPush] 任务执行中，跳过重复触发');
      return {
        date: date || new Date().toISOString().split('T')[0],
        totalNotifications: 0, successCount: 0, failureCount: 0,
        notifications: [], summary: { dailyReports: 0, careAlerts: 0, healthAlerts: 0, others: 0 },
      };
    }
    isRunning = true;
    const start = Date.now();
    const today = date || new Date().toISOString().split('T')[0];
    console.log(`[DailyPush] ====== 开始执行每日推送任务 ${today} ======`);
    try {
      const result = await executeDailyPushJob(today);
      const duration = ((Date.now() - start) / 1000).toFixed(2);
      console.log(`[DailyPush] 推送完成: 成功${result.successCount}，失败${result.failureCount}，耗时${duration}秒`);
      console.log(`[DailyPush] 明细: 日报${result.summary.dailyReports}条 / 照护${result.summary.careAlerts}条 / 健康${result.summary.healthAlerts}条 / 其他${result.summary.others}条`);
      return result;
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      console.error(`[DailyPush] 推送任务执行异常: ${msg}`);
      throw err;
    } finally {
      isRunning = false;
    }
  }

  stop(): void {
    if (this.dailyTimer) {
      clearTimeout(this.dailyTimer);
      this.dailyTimer = null;
      console.log('[DailyPush] 调度器已停止');
    }
  }
}

export const dailyPushScheduler = DailyPushScheduler.getInstance();

export default dailyPushScheduler;
