// src/app/myweb-table.tsx
import { prisma } from '@/lib/db';

// 定义 Myweb 数据类型
type Myweb = {
  pid: bigint;
  name: string;
  passwd: string;
  createdate: Date;
};

export default async function MywebTable() {
  let mywebData: Myweb[] = [];
  let error: string | null = null;

  try {
    // 使用 Prisma ORM 方式查询 myweb 表中的所有数据
    // 注意：由于我们没有在 Prisma schema 中正确设置模型，这里会使用原始查询
    mywebData = await prisma.$queryRawUnsafe<Myweb[]>(
      `SELECT pid, name, passwd, createdate FROM myweb ORDER BY pid`
    );
  } catch (err: any) {
    console.error('获取 myweb 表数据时出错:', err);
    // 提供更详细的错误信息
    if (err.code === 'ECONNREFUSED') {
      error = '数据库连接被拒绝，请检查数据库服务是否正在运行';
    } else if (err.code === 'ENOTFOUND') {
      error = '无法找到数据库主机，请检查数据库地址配置';
    } else if (err.code === 'ER_ACCESS_DENIED_ERROR') {
      error = '数据库访问被拒绝，请检查用户名和密码';
    } else {
      error = `数据库查询错误: ${err.message || '未知错误'}`;
    }
  }

  if (error) {
    return (
      <div className="mt-8 p-4 bg-red-50 dark:bg-red-900 rounded-lg">
        <h2 className="text-xl font-bold mb-2">数据加载错误</h2>
        <p className="text-red-700 dark:text-red-300">{error}</p>
        <div className="mt-4 text-sm text-red-600 dark:text-red-400">
          <p>请检查以下配置：</p>
          <ul className="list-disc pl-5 mt-2 space-y-1">
            <li>确保数据库服务正在运行</li>
            <li>检查 .env 文件中的 DATABASE_URL 配置</li>
            <li>确认数据库中存在 myweb 表</li>
          </ul>
        </div>
      </div>
    );
  }

  return (
    <div className="mt-8 w-full overflow-x-auto">
      <h2 className="text-2xl font-bold mb-4">Myweb 表数据</h2>
      {mywebData.length > 0 ? (
        <table className="min-w-full bg-white dark:bg-gray-800 rounded-lg overflow-hidden">
          <thead className="bg-gray-100 dark:bg-gray-700">
            <tr>
              <th className="py-2 px-4 text-left font-semibold text-gray-700 dark:text-gray-300">PID</th>
              <th className="py-2 px-4 text-left font-semibold text-gray-700 dark:text-gray-300">Name</th>
              <th className="py-2 px-4 text-left font-semibold text-gray-700 dark:text-gray-300">Password</th>
              <th className="py-2 px-4 text-left font-semibold text-gray-700 dark:text-gray-300">Create Date</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
            {mywebData.map((row) => (
              <tr key={row.pid.toString()} className="hover:bg-gray-50 dark:hover:bg-gray-750">
                <td className="py-2 px-4 text-gray-700 dark:text-gray-300">{row.pid.toString()}</td>
                <td className="py-2 px-4 text-gray-700 dark:text-gray-300">{row.name}</td>
                <td className="py-2 px-4 text-gray-700 dark:text-gray-300">{row.passwd}</td>
                <td className="py-2 px-4 text-gray-700 dark:text-gray-300">
                  {row.createdate instanceof Date 
                    ? row.createdate.toLocaleString() 
                    : new Date(row.createdate).toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <div className="text-center py-8 bg-gray-50 dark:bg-gray-750 rounded-lg">
          <p className="text-gray-500 dark:text-gray-400">没有找到数据</p>
        </div>
      )}
    </div>
  );
}