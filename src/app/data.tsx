// src/app/data.tsx
import { prisma } from '@/lib/db';

// 这是一个服务器组件，可以在其中安全地使用环境变量
export default async function DatabaseInfo() {
  let data;
  
  try {
    // 使用 Prisma 查询数据
    const result: any = await prisma.$queryRaw`SELECT NOW() as now`;
    data = { now: result[0].now };
  } catch (error: any) {
    console.error('数据库查询错误:', error);
    data = { message: `数据库连接失败: ${error.message || '未知错误'}` };
  }
  
  return (
    <div className="mt-8 p-4 bg-blue-50 dark:bg-blue-900 rounded-lg">
      <h2 className="text-xl font-bold mb-2">数据库信息</h2>
      <p>当前时间（来自数据库）: {data.now?.toString() || data.message}</p>
      <p className="text-sm text-gray-600 dark:text-gray-300 mt-2">
        注意：数据库连接信息存储在环境变量中，不会暴露给客户端。
      </p>
    </div>
  );
}