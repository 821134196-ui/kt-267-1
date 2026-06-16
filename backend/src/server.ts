import 'dotenv/config';
import 'module-alias/register';
import { createServer } from 'http';
import { createApp, startScheduledJobs, stopScheduledJobs } from './app';
import { config } from './common/config';

const GRACEFUL_SHUTDOWN_TIMEOUT = 15000;
let httpServer: any = null;

function printBanner() {
  const banner = `
╔═══════════════════════════════════════════════════════════════════╗
║              托育早教照护管理系统 - Backend API Server             ║
║                    Kindergarten Care System                       ║
╠═══════════════════════════════════════════════════════════════════╣
║  Version : ${config.APP_VERSION.padEnd(54)}║
║  Env     : ${config.NODE_ENV.padEnd(54)}║
║  Port    : ${String(config.PORT).padEnd(54)}║
║  JWT     : ${config.JWT_SECRET ? '已配置'.padEnd(54) : '未配置'.padEnd(54)}║
║  Mock    : ${config.MOCK_ENABLED ? '启用 ✔'.padEnd(54) : '禁用 ✘'.padEnd(54)}║
║  PushJob : ${config.ENABLE_DAILY_PUSH ? '启用 ✔'.padEnd(54) : '禁用 ✘'.padEnd(54)}║
╚═══════════════════════════════════════════════════════════════════╝
  `.trim();
  console.log(banner);
}

async function bootstrap() {
  printBanner();

  console.log('\n[Bootstrap] 正在初始化应用组件...');

  const app = createApp();

  console.log('[Bootstrap] Express 应用已创建');
  console.log('[Bootstrap] 安全中间件: CORS/Helmet/RateLimit 已挂载');
  console.log('[Bootstrap] 业务模块路由: auth/archive/care/health/interaction/stats 已挂载');
  console.log('[Bootstrap] 全局错误处理中间件: 已挂载');

  startScheduledJobs();

  httpServer = createServer(app);

  httpServer.listen(config.PORT, () => {
    console.log(`\n[Server] 🟢 服务已启动成功!`);
    console.log(`[Server] Local:   http://localhost:${config.PORT}`);
    console.log(`[Server] Health:  http://localhost:${config.PORT}/health`);
    console.log(`[Server] API:     http://localhost:${config.PORT}/api/v1/health`);
    console.log(`[Server] 启动时间: ${new Date().toLocaleString('zh-CN')}`);

    if (config.MOCK_ENABLED) {
      console.log('\n[Mock] ⚠ Mock模式已启用，所有接口返回模拟数据');
      console.log('[Mock] 默认测试账号:');
      console.log('       园长   principal/123456');
      console.log('       教师   teacher/123456');
      console.log('       家长   parent/123456');
    }
  });

  httpServer.on('error', (err: any) => {
    if (err.syscall !== 'listen') throw err;
    const bind = typeof config.PORT === 'string' ? `Pipe ${config.PORT}` : `Port ${config.PORT}`;
    switch (err.code) {
      case 'EACCES':
        console.error(`[Server] ${bind} 需要更高权限，启动失败`);
        process.exit(1);
      case 'EADDRINUSE':
        console.error(`[Server] ${bind} 已被占用，请更换端口`);
        process.exit(1);
      default:
        throw err;
    }
  });

  const gracefulShutdown = (signal: string) => {
    console.log(`\n[Server] 接收到 ${signal} 信号，开始优雅关闭...`);
    stopScheduledJobs();
    httpServer.close(() => {
      console.log('[Server] HTTP连接已全部关闭');
      console.log('[Server] 正在关闭数据库连接 (Mock模式跳过)...');
      setTimeout(() => {
        console.log('[Server] 👋 服务已安全退出');
        process.exit(0);
      }, 500);
    });
    setTimeout(() => {
      console.error(`[Server] 超过 ${GRACEFUL_SHUTDOWN_TIMEOUT}ms 未完成关闭，强制退出`);
      process.exit(1);
    }, GRACEFUL_SHUTDOWN_TIMEOUT);
  };

  process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
  process.on('SIGINT', () => gracefulShutdown('SIGINT'));

  process.on('uncaughtException', (err) => {
    console.error('[Fatal] 未捕获的异常:', err.stack || err.message);
    if (!httpServer.listening) process.exit(1);
  });

  process.on('unhandledRejection', (reason, promise) => {
    console.error('[Fatal] 未处理的 Promise 拒绝:', reason, '\nPromise:', promise);
  });

  process.on('warning', (warn) => {
    console.warn('[Warn]', warn.message);
  });
}

bootstrap().catch((err) => {
  console.error('[Bootstrap] 启动失败:', err.stack || err.message);
  process.exit(1);
});
