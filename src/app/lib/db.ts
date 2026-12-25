import mysql from 'mysql2/promise';

// Connection pool สำหรับเชื่อมต่อ MySQL (ค่าการเชื่อมต่ออยู่ใน next.config.ts)
export const mysqlPool = mysql.createPool({
  host: process.env.MYSQL_HOST,
  user: process.env.MYSQL_USER,
  password: process.env.MYSQL_PASSWORD,
  database: process.env.MYSQL_DATABASE,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  dateStrings: true, // ให้ DATE/TIMESTAMP คืนค่าเป็นข้อความ เช่น "2026-12-25"
});

// ใช้กับคำสั่ง SELECT : คืนค่าเป็นอาร์เรย์ของแถว
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function executeQuery<T>(query: string, values?: any[]): Promise<T[]> {
  const [rows] = await mysqlPool.execute(query, values);
  return rows as T[];
}

// ใช้กับคำสั่ง INSERT : คืนค่า id ของแถวที่เพิ่งเพิ่ม
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function executeInsert(query: string, values?: any[]): Promise<number> {
  const [result] = await mysqlPool.execute<mysql.ResultSetHeader>(query, values);
  return result.insertId;
}
