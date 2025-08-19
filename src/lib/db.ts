import { PrismaClient } from '@prisma/client';
import { Pool } from 'pg';
import { MongoClient } from 'mongodb';

// 方式1: 使用 Prisma (推荐)
declare global {
  var prisma: PrismaClient | undefined;
}

export const prisma = global.prisma || new PrismaClient();

if (process.env.NODE_ENV !== 'production') global.prisma = prisma;

// 方式2: 使用 PostgreSQL 原生驱动
export const postgresPool = new Pool({
  connectionString: process.env.DATABASE_URL,
  host: process.env.DATABASE_HOST,
  port: parseInt(process.env.DATABASE_PORT || '5432'),
  database: process.env.DATABASE_NAME,
  user: process.env.DATABASE_USER,
  password: process.env.DATABASE_PASSWORD,
});

// 方式3: 使用 MongoDB
export async function connectToMongoDB() {
  if (!process.env.MONGODB_URI) {
    throw new Error('请设置 MONGODB_URI 环境变量');
  }
  
  const client = new MongoClient(process.env.MONGODB_URI!);
  await client.connect();
  return client;
}

// 方式4: 在 Server Components 中直接使用环境变量
export async function getDataFromDatabase() {
  // 使用 Prisma 查询数据
  try {
    // 执行一个简单的查询来测试连接
    const result: any = await prisma.$queryRawUnsafe(`SELECT NOW() as now`);
    return { now: result[0].now };
  } catch (error: any) {
    console.error('数据库查询错误:', error);
    return { message: `数据库查询失败: ${error.message}` };
  }
  
  // 示例：使用 PostgreSQL 查询数据
  if (process.env.DATABASE_URL) {
    const { Client } = require('pg');
    const client = new Client(process.env.DATABASE_URL);
    await client.connect();
    const result = await client.query('SELECT NOW() as now');
    await client.end();
    return result.rows[0];
  }
  
  // 示例：使用 MongoDB 查询数据
  if (process.env.MONGODB_URI) {
    const client = new MongoClient(process.env.MONGODB_URI!);
    await client.connect();
    const db = client.db();
    const result = await db.collection('test').findOne({});
    await client.close();
    return result;
  }
  
  return { message: '未配置数据库连接' };
}