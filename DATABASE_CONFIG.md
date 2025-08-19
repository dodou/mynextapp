# 数据库配置说明

## 当前问题

您看到"数据加载错误"是因为应用程序无法连接到数据库。当前的数据库配置使用的是 Prisma 默认的本地数据库 URL，但它可能没有运行或者您想要连接到自己的数据库。

## 解决方案

### 选项1：使用您自己的数据库（推荐）

1. 打开项目根目录下的 [.env](file:///f:/myweb/mynextapp/.env) 文件

2. 将 [DATABASE_URL](file:///f:/myweb/mynextapp/.env#L11-L11) 替换为您的实际数据库连接 URL，例如：

   对于 PostgreSQL：
   ```
   DATABASE_URL="postgresql://用户名:密码@主机:端口/数据库名?schema=public"
   ```

   对于 MySQL：
   ```
   DATABASE_URL="mysql://用户名:密码@主机:端口/数据库名"
   ```

   示例：
   ```
   DATABASE_URL="postgresql://myuser:mypassword@localhost:5432/mywebdb?schema=public"
   ```

3. 确保您的数据库中存在 myweb 表：

   ```sql
   CREATE TABLE myweb (
     pid BIGINT PRIMARY KEY,
     name CHARACTER VARYING(255),
     passwd CHARACTER VARYING(255),
     createdate TIMESTAMP
   );
   ```

### 选项2：使用 Prisma 内置数据库

如果您想使用 Prisma 提供的本地数据库：

1. 运行以下命令启动 Prisma 的本地数据库服务：
   ```bash
   npx prisma dev
   ```

2. 确保 [.env](file:///f:/myweb/mynextapp/.env) 文件中的 [DATABASE_URL](file:///f:/myweb/mynextapp/.env#L11-L11) 与 Prisma 提供的 URL 匹配

### 选项3：检查数据库连接

您可以使用以下方法检查数据库连接：

1. 确保数据库服务正在运行
2. 使用数据库客户端工具（如 pgAdmin、MySQL Workbench 等）测试连接
3. 检查防火墙设置是否阻止了连接

## 测试数据

如果您需要一些测试数据，可以使用以下 SQL 语句：

```sql
INSERT INTO myweb (pid, name, passwd, createdate) VALUES 
(1, '张三', 'password123', '2023-01-15 10:30:00'),
(2, '李四', 'mypassword', '2023-02-20 14:45:00'),
(3, '王五', 'secret123', '2023-03-10 09:15:00');
```

## 验证配置

修改 [.env](file:///f:/myweb/mynextapp/.env) 文件后，重新启动开发服务器：

```bash
npm run dev
```

如果配置正确，您应该能够在页面上看到 myweb 表中的数据。